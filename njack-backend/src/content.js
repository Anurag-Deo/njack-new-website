import { readFile } from 'node:fs/promises';

const text = (property) =>
  (property?.title ?? property?.rich_text ?? []).map((value) => value.plain_text).join('');

function coordinator(properties) {
  return {
    name: text(properties.Name),
    committee: text(properties.Committee),
    image: text(properties.Image),
    linkedin: text(properties.LinkedIn),
    github: text(properties.Github),
    cfhandle: text(properties.CFHandle)
  };
}

function event(properties) {
  return {
    eventName: text(properties.EventName),
    dept: text(properties.Department),
    old: text(properties.Old),
    desc: text(properties.Description) || 'No description available',
    image: text(properties.Image),
    registerLink: text(properties.NotionPage)
  };
}

export function createContent(env) {
  const sources = {
    getCoords: ['coordinators', env.NOTION_COORDINATORS_DATABASE, coordinator],
    getSubcoords: ['sub-coordinators', env.NOTION_SUBCOORDINATORS_DATABASE, coordinator],
    getEvents: ['events', env.NOTION_EVENTS_DATABASE, event]
  };
  let publicNotion;

  return {
    async list(name) {
      const [file, database, format] = sources[name];
      if (env.NOTION_TOKEN && database) {
        try {
          const records = [];
          let cursor;
          do {
            const response = await fetch(`https://api.notion.com/v1/databases/${database}/query`, {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${env.NOTION_TOKEN}`,
                'Notion-Version': '2022-06-28',
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({ start_cursor: cursor }),
              signal: AbortSignal.timeout(8000)
            });
            if (!response.ok) throw new Error(`Notion returned HTTP ${response.status}`);
            const page = await response.json();
            records.push(...page.results.map(({ properties }) => format(properties)));
            cursor = page.has_more ? page.next_cursor : undefined;
          } while (cursor);
          return records;
        } catch (error) {
          console.error(`Could not load ${file} from Notion:`, error.message);
        }
      }
      const snapshot = JSON.parse(await readFile(new URL(`../data/${file}.json`, import.meta.url), 'utf8'));
      if (name === 'getEvents') {
        return snapshot.map((record) => ({ ...record, old: String(record.old).toUpperCase() }));
      }
      return snapshot;
    },
    async page(id) {
      if (!publicNotion) {
        const { NotionAPI } = await import('notion-client');
        publicNotion = new NotionAPI();
      }
      return publicNotion.getPage(id);
    }
  };
}
