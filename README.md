# NJACK website

The frontend is a Next.js static export. The Node.js API lives in [njack-backend/](njack-backend/).

## Local development

From the repository root, install and start the backend.

```sh
npm ci --prefix njack-backend
npm --prefix njack-backend start
```

In a second terminal, start the frontend from the same directory.

```sh
yarn install
yarn dev
```

Open [localhost:3000](http://localhost:3000). The dev server forwards `/api/*` to port 4000. Set `API_UPSTREAM` before starting the dev server to use a different backend origin.

## Docker Compose

Build and start both services from the repository root.

```sh
docker compose up -d --build --wait
```

Open [localhost:3000](http://localhost:3000). Use `NJACK_PORT=8080 docker compose up -d --build --wait` in a POSIX shell if the development server already uses port 3000. Nginx serves the static frontend and forwards `/api/*` to the internal backend. The named volume persists local backend data.

See [DOCKER.md](DOCKER.md) for campus server setup, Notion configuration, and connecting the existing Firestore project.
