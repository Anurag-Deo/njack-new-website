import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { mkdtemp, rm, rmdir } from 'node:fs/promises';
import { request as httpRequest } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { createApi } from './server.js';

const token = 'local-test-reviewer-token';

async function listen(env, content) {
  const server = await createApi(env, content);
  const name = `njack-${randomUUID()}`;
  const socketPath = process.platform === 'win32'
    ? `\\\\.\\pipe\\${name}`
    : join(tmpdir(), `${name}.sock`);
  server.listen(socketPath);
  await once(server, 'listening');
  return {
    close: () => new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    }),
    request(path, { body, authorize, headers, method = 'GET' } = {}) {
      return new Promise((resolve, reject) => {
        const input = body && JSON.stringify(body);
        const request = httpRequest({
          socketPath,
          path: `/api/${path}`,
          method,
          headers: {
            ...(input && {
              'Content-Type': 'application/json',
              'Content-Length': Buffer.byteLength(input)
            }),
            ...(authorize && { Authorization: `Bearer ${token}` }),
            ...headers
          }
        }, async (response) => {
          try {
            const chunks = [];
            for await (const chunk of response) chunks.push(chunk);
            resolve({
              status: response.statusCode,
              headers: response.headers,
              data: JSON.parse(Buffer.concat(chunks).toString('utf8'))
            });
          } catch (error) {
            reject(error);
          }
        });
        request.on('error', reject);
        request.end(input);
      });
    }
  };
}

test('reports persist across a restart and only reviewers can change status', async (t) => {
  const directory = await mkdtemp(join(tmpdir(), 'njack-api-'));
  const path = join(directory, 'njack.sqlite');
  const env = { SQLITE_PATH: path, ADMIN_TOKEN: token };
  let api = await listen(env);
  t.after(async () => {
    await api.close();
    await rm(path);
    await rmdir(directory);
  });

  const created = await api.request('setCheatingReport', {
    method: 'POST',
    body: { report: { cfId: 'test-handle', submissionLink: 'https://example.com/1', status: 'Cheater' } }
  });
  assert.equal(created.status, 200);
  const { id } = created.data;
  await api.close();
  api = await listen(env);

  const lookup = () => api.request('getCheatingReport', { method: 'POST', body: { id } });
  assert.deepEqual((await lookup()).data, [{ cfId: 'test-handle', status: 'Pending' }]);
  const request = { method: 'PATCH', body: { id, status: 'Innocent' } };
  assert.equal((await api.request('admin/reports', request)).status, 401);
  assert.equal((await api.request('admin/reports', { ...request, authorize: true })).status, 200);
  assert.deepEqual((await lookup()).data, [{ cfId: 'test-handle', status: 'Innocent' }]);
});

test('Hackmatrix publishes the listing fields and keeps project links in reviewer access', async (t) => {
  const api = await listen({ SQLITE_PATH: ':memory:', ADMIN_TOKEN: token });
  t.after(api.close);
  const report = {
    teamName: 'Example team',
    track: 'open',
    description: 'Example project',
    githubRepo: 'https://example.com/repo',
    demoVideo: 'https://example.com/demo',
    pptLink: 'https://example.com/slides'
  };
  const created = await api.request('hackmatrix', { method: 'POST', body: { report } });
  assert.equal(created.status, 200);
  assert.equal((await api.request('admin/hackmatrix')).status, 401);
  const [publicSubmission] = (await api.request('hackmatrix')).data;
  assert.equal(publicSubmission.id, created.data.id);
  assert.equal(publicSubmission.pptLink, report.pptLink);
  assert.equal(publicSubmission.githubRepo, undefined);
  const [reviewSubmission] = (await api.request('admin/hackmatrix', { authorize: true })).data;
  assert.equal(reviewSubmission.githubRepo, report.githubRepo);
});

test('public content and Notion pages are available through the API', async (t) => {
  const localApi = await listen({ SQLITE_PATH: ':memory:', FRONTEND_ORIGIN: 'http://localhost:3000' });
  t.after(localApi.close);
  for (const endpoint of ['getCoords', 'getSubcoords', 'getEvents']) {
    const result = await localApi.request(endpoint, { headers: { Origin: 'http://localhost:3000' } });
    assert.equal(result.status, 200);
    assert.equal(result.headers['access-control-allow-origin'], 'http://localhost:3000');
    assert.ok(result.data.length > 0);
    if (endpoint === 'getEvents') {
      assert.ok(result.data.every(({ old }) => ['TRUE', 'FALSE'].includes(old)));
    }
  }

  const api = await listen({ SQLITE_PATH: ':memory:' }, {
    page: (id) => ({ block: { [id]: { value: { id } } } })
  });
  t.after(api.close);
  const id = '59ca205b36174d0aa7c9e2d86a6680f8';
  const result = await api.request(`notion?id=${id}`);
  assert.equal(result.status, 200);
  assert.equal(result.data.block[id].value.id, id);
  assert.equal((await api.request('notion?id=invalid')).status, 400);
});
