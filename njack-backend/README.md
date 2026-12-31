# NJACK backend

This Node.js API serves coordinator and event lists, public Notion pages, cheating reports, and Hackmatrix submissions to the NJACK website.

## Run locally

Use Node.js 22.15 or later. To change settings, copy `.env.example` to `.env` and fill in the values you need.

```sh
npm ci
npm start
```

The API listens on port 4000 by default. Check it with `curl http://localhost:4000/api/health`. Run `npm test` to exercise the API with local storage. The frontend's dev server and Docker image forward `/api/*` to this service, so neither needs browser-side service credentials.

## Configuration

| Setting | Purpose |
| --- | --- |
| `PORT` | HTTP port, default `4000` |
| `SQLITE_PATH` | Local SQLite file, default `var/njack.sqlite`. Persist its parent directory in Docker. |
| `FIRESTORE_PROJECT_ID` | Use the specified Firestore project instead of SQLite. Use the existing project to keep access to prior data in `reports` and `hackmatrix_submissions`. |
| `GOOGLE_APPLICATION_CREDENTIALS` | Path to credentials for Firestore when Application Default Credentials are unavailable. Mount the credential file when running in Docker. |
| `NOTION_TOKEN` and `NOTION_*_DATABASE` | Optional live Notion databases for coordinators, sub-coordinators, and events. Each list falls back to its JSON snapshot in `data/` when its database is unavailable or unconfigured. Public Notion page routes work independently of these credentials. |
| `ADMIN_TOKEN` | A long random token for the existing report review screen at `/report/` and Hackmatrix review screen at `/hackmatrixsub/view/`. Reviewer API requests use an `Authorization: Bearer <token>` header. |
| `FRONTEND_ORIGIN` | Optional exact browser origin for direct cross-origin requests. The standard frontend proxy works without it. |

The coordinator and sub-coordinator JSON files in `data/` match the supplied Notion roster views. For live roster updates, copy the database settings from `.env.example`, grant a Notion integration read access to both databases, and set its token as `NOTION_TOKEN` on the backend. Reports and submissions are persisted in the chosen database. A new SQLite database starts empty.

See the [deployment guide](../DOCKER.md) for running both containers together and configuring production storage.
