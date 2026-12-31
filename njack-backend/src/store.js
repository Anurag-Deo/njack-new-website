import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

export async function openStore(env) {
  if (env.FIRESTORE_PROJECT_ID) {
    const { applicationDefault, initializeApp } = await import('firebase-admin/app');
    const { getFirestore } = await import('firebase-admin/firestore');
    const db = getFirestore(
      initializeApp({
        credential: applicationDefault(),
        projectId: env.FIRESTORE_PROJECT_ID
      })
    );

    return {
      async create(collection, data) {
        const doc = await db.collection(collection).add(data);
        return doc.id;
      },
      async get(collection, id) {
        const doc = await db.collection(collection).doc(id).get();
        return doc.data();
      },
      async list(collection) {
        const snapshot = await db.collection(collection).get();
        return snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
      },
      async setStatus(collection, id, status) {
        try {
          await db.collection(collection).doc(id).update({ status });
          return true;
        } catch (error) {
          if (error.code === 5) return false;
          throw error;
        }
      },
      close: () => db.terminate()
    };
  }

  const { DatabaseSync } = await import('node:sqlite');
  const path = env.SQLITE_PATH || 'var/njack.sqlite';
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS documents (
      collection TEXT NOT NULL,
      id TEXT NOT NULL,
      body TEXT NOT NULL,
      PRIMARY KEY (collection, id)
    ) STRICT;
  `);

  const insert = db.prepare('INSERT INTO documents VALUES (?, ?, ?)');
  const find = db.prepare('SELECT body FROM documents WHERE collection = ? AND id = ?');
  const list = db.prepare('SELECT id, body FROM documents WHERE collection = ?');
  const setStatus = db.prepare(`
    UPDATE documents SET body = json_set(body, '$.status', ?)
    WHERE collection = ? AND id = ?
  `);

  return {
    create(collection, data) {
      const id = randomUUID();
      insert.run(collection, id, JSON.stringify(data));
      return id;
    },
    get(collection, id) {
      const row = find.get(collection, id);
      return row && JSON.parse(row.body);
    },
    list(collection) {
      return list.all(collection).map(({ id, body }) => ({ ...JSON.parse(body), id }));
    },
    setStatus(collection, id, status) {
      return setStatus.run(status, collection, id).changes === 1;
    },
    close: () => db.close()
  };
}
