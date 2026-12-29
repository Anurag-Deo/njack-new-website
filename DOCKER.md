# Deploy NJACK on the college server

Docker Compose builds two images from source. Nginx serves the static frontend on one host port and sends `/api/*` requests to the Node.js backend on the internal Docker network.

Place the two project directories beside each other on the server:

```text
njack-old-website/
njack-backend/
```

From `njack-old-website`, using Docker Compose 2.24 or later, run:

```sh
docker compose up -d --build --wait
curl --fail http://127.0.0.1:3000/api/health
```

The default bind address is `127.0.0.1:3000`. Point the college server's HTTPS reverse proxy for `njack.iitp.ac.in` at that address. Set `NJACK_PORT` if the host port is already used. If the reverse proxy runs on another host, set `NJACK_BIND_ADDRESS` to the interface address it can reach. These two settings can go in a `.env` file next to `compose.yaml`.

## Backend settings

`njack-backend/.env` is optional. Copy `njack-backend/.env.example` to that path to configure the backend, or set `NJACK_BACKEND_ENV_FILE` to an existing server-side env file.

Set `NOTION_TOKEN` in that backend env file for live Notion content. The example provides the three database IDs. Use a regenerated token with read access to those databases. The JSON snapshots serve club content when live Notion is unavailable. Keep the backend env file in the server's private configuration. Set `ADMIN_TOKEN` there to enable reviewer access.

By default, reports and Hackmatrix submissions use SQLite in the `njack-data` Docker volume. To connect to existing Firestore records, set `FIRESTORE_PROJECT_ID` and an absolute `FIRESTORE_CREDENTIALS_FILE` path in your shell or in the frontend's Compose `.env` file. Keep the credential outside both repositories and grant the backend container's user, UID 1000, read access. Launch with the Firestore override:

```sh
docker compose -f compose.yaml -f compose.firestore.yaml up -d --build --wait
```

Check the roster and events pages after startup. When using Firestore, also verify the deployment can load the existing records.

## Updates and logs

After updating both source directories, rerun the same Compose startup command. Use `docker compose ps` for status, `docker compose logs --tail=100` for startup logs, or `docker compose down` to stop the stack while retaining its named volume. Include the same `-f` flags for these commands if you deployed with the Firestore override.
