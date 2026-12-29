# NJACK website

The frontend is a Next.js static export. The sibling `njack-backend` Git repository serves the site's API.

## Local development

Start the backend with `npm start` from its repository, then run the following from this repository.

```sh
yarn install
yarn dev
```

Open [localhost:3000](http://localhost:3000). The dev server forwards `/api/*` to port 4000. Set `API_UPSTREAM` before starting the dev server to use a different backend origin.

## Docker Compose

From this repository, with `njack-backend` beside it, build and start both services.

```sh
docker compose up -d --build --wait
```

Open [localhost:3000](http://localhost:3000). Use `NJACK_PORT=8080 docker compose up -d --build --wait` in a POSIX shell if the development server already uses port 3000. Nginx serves the static frontend and forwards `/api/*` to the internal backend. The named volume persists local backend data.

See [DOCKER.md](DOCKER.md) for campus server setup, Notion configuration, and connecting the existing Firestore project.
