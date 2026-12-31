import { timingSafeEqual } from 'node:crypto';
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import { createContent } from './content.js';
import { openStore } from './store.js';

const reports = 'reports';
const submissions = 'hackmatrix_submissions';
const recordId = /^[a-zA-Z0-9_-]{1,128}$/;
const notionId = /^(?:[a-f0-9]{32}|[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12})$/i;

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function readBody(request) {
  const limit = 64 * 1024;
  if (Number(request.headers['content-length']) > limit) {
    throw new HttpError(413, 'Request body is too large');
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > limit) throw new HttpError(413, 'Request body is too large');
    chunks.push(chunk);
  }
  try {
    const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (data && typeof data === 'object' && !Array.isArray(data)) return data;
  } catch {
    // Use the same response for invalid JSON and invalid body shapes.
  }
  throw new HttpError(400, 'Expected a JSON object');
}

function fields(input, required, optional) {
  const data = {};
  for (const key of [...required, ...optional]) {
    const value = input?.[key] ?? '';
    if (
      typeof value !== 'string' ||
      (required.includes(key) && !value.trim()) ||
      value.length > 20000
    ) {
      throw new HttpError(400, `Invalid field: ${key}`);
    }
    data[key] = value.trim();
  }
  return data;
}

function webLink(value) {
  if (!value) return '';
  try {
    const url = new URL(value);
    if (url.protocol === 'http:' || url.protocol === 'https:') return value;
  } catch {
    // A malformed URL cannot be used as a link.
  }
  return '';
}

function requireAdmin(request, token) {
  if (!token) throw new HttpError(503, 'Reviewer access is unavailable');
  const supplied = Buffer.from(request.headers.authorization ?? '');
  const expected = Buffer.from(`Bearer ${token}`);
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    throw new HttpError(401, 'Invalid reviewer token');
  }
}

function sortedSubmissions(records, isAdmin) {
  return records
    .sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp))
    .map(({ id, teamName, track, description, timestamp, pptLink, githubRepo, demoVideo, extraFiles }) => {
      const listing = {
        id,
        teamName: teamName || '',
        track,
        description: description || '',
        timestamp,
        pptLink: webLink(pptLink)
      };
      if (!isAdmin) return listing;
      return {
        ...listing,
        githubRepo: webLink(githubRepo),
        demoVideo: webLink(demoVideo),
        extraFiles
      };
    });
}

export async function createApi(env = process.env, content = createContent(env)) {
  const store = await openStore(env);

  async function route(request, response) {
    const { method } = request;
    const url = new URL(request.url, 'http://localhost');
    const path = url.pathname.replace(/\/$/, '');
    const routes = {
      '/api/health': { GET: () => ({ status: 'ok' }) },
      '/api/getCoords': { GET: () => content.list('getCoords') },
      '/api/getSubcoords': { GET: () => content.list('getSubcoords') },
      '/api/getEvents': { GET: () => content.list('getEvents') },
      '/api/notion': {
        async GET() {
          const id = url.searchParams.get('id') || '';
          if (!notionId.test(id)) throw new HttpError(400, 'Invalid Notion page ID');
          try {
            const page = await content.page(id.replaceAll('-', ''));
            if (!Object.keys(page?.block ?? {}).length) {
              throw new HttpError(404, 'Notion page not found');
            }
            return page;
          } catch (error) {
            if (error.status === 404 || error.statusCode === 404) {
              throw new HttpError(404, 'Notion page not found');
            }
            console.error('Could not load public Notion page:', error.message);
            throw new HttpError(502, 'Could not load this Notion page');
          }
        }
      },
      '/api/setCheatingReport': {
        async POST() {
          const { report } = await readBody(request);
          const data = fields(report, ['cfId', 'submissionLink'], ['reference', 'otherProofs', 'comments']);
          const id = await store.create(reports, {
            ...data,
            status: 'Pending',
            timestamp: new Date().toISOString()
          });
          return { id };
        }
      },
      '/api/getCheatingReport': {
        async POST() {
          const { id } = await readBody(request);
          if (typeof id !== 'string' || !recordId.test(id)) throw new HttpError(400, 'Invalid report ID');
          const report = await store.get(reports, id);
          if (!report) throw new HttpError(404, 'Report not found');
          return [{ cfId: report.cfId, status: report.status }];
        }
      },
      '/api/hackmatrix': {
        async GET() {
          return sortedSubmissions(await store.list(submissions), false);
        },
        async POST() {
          const { report } = await readBody(request);
          const data = fields(
            report,
            ['teamName', 'track', 'description', 'githubRepo', 'demoVideo'],
            ['pptLink', 'extraFiles']
          );
          if (data.description.split(/\s+/).length > 1000) {
            throw new HttpError(400, 'Description must be at most 1000 words');
          }
          for (const key of ['githubRepo', 'demoVideo', 'pptLink']) {
            if (data[key] && !webLink(data[key])) throw new HttpError(400, `Invalid link: ${key}`);
          }
          const id = await store.create(submissions, {
            ...data,
            timestamp: new Date().toISOString(),
            status: 'submitted'
          });
          return { id, success: true, message: 'Submission received successfully' };
        }
      },
      '/api/admin/hackmatrix': {
        async GET() {
          requireAdmin(request, env.ADMIN_TOKEN);
          return sortedSubmissions(await store.list(submissions), true);
        }
      },
      '/api/admin/reports': {
        async GET() {
          requireAdmin(request, env.ADMIN_TOKEN);
          return store.list(reports);
        },
        async PATCH() {
          requireAdmin(request, env.ADMIN_TOKEN);
          const { id, status } = await readBody(request);
          if (typeof id !== 'string' || !recordId.test(id) || !['Cheater', 'Innocent'].includes(status)) {
            throw new HttpError(400, 'Invalid report ID or status');
          }
          if (!(await store.setStatus(reports, id, status))) {
            throw new HttpError(404, 'Report not found');
          }
          return { id, status };
        }
      }
    };
    if (!Object.hasOwn(routes, path)) throw new HttpError(404, 'Endpoint not found');
    const endpoint = routes[path];
    if (!Object.hasOwn(endpoint, method)) {
      response.setHeader('Allow', Object.keys(endpoint).join(', '));
      throw new HttpError(405, 'Method not allowed');
    }
    return endpoint[method]();
  }

  const server = createServer(async (request, response) => {
    const origin = request.headers.origin;
    response.setHeader('Vary', 'Origin');
    response.setHeader('Cache-Control', 'no-store');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    if (origin && origin === env.FRONTEND_ORIGIN) {
      response.setHeader('Access-Control-Allow-Origin', origin);
      response.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, OPTIONS');
      response.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    }
    if (request.method === 'OPTIONS') {
      response.writeHead(204).end();
      return;
    }

    let body;
    let status = 200;
    try {
      body = await route(request, response);
    } catch (error) {
      if (!(error instanceof HttpError)) console.error('API request failed:', error);
      status = error instanceof HttpError ? error.status : 500;
      body = { error: status === 500 ? 'An error occurred' : error.message };
    }
    response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify(body));
    request.resume();
  });
  server.once('close', () => store.close());
  return server;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT || 4000);
  const server = await createApi();
  server.listen(port, '0.0.0.0', () => console.log(`NJACK API listening on port ${port}`));
}
