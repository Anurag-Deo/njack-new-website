# NJACK website

The frontend is a Next.js static export. The sibling `njack-backend` Git repository serves the site's API.

## Local development

Start the backend with `npm start` from its repository, then run the following from this repository.

```sh
yarn install
yarn dev
```

Open [localhost:3000](http://localhost:3000). The dev server forwards `/api/*` to port 4000. Set `API_UPSTREAM` before starting the dev server to use a different backend origin.

## Static Docker image

See [DOCKER.md](DOCKER.md) for GitHub publishing and server deployment.

Build the frontend image from this repository and start both containers on the same Docker network. The named volume persists local backend data.

```sh
docker network create njack
docker build -t njack-backend ../njack-backend
docker run -d --name njack-backend --network njack -v njack-data:/app/var njack-backend
docker build -t njack-frontend .
docker run --rm --name njack-frontend --network njack -p 8080:80 njack-frontend
```

Open [localhost:8080](http://localhost:8080). Nginx serves the exported HTML and assets and forwards `/api/*` to `http://njack-backend:4000`. Set `API_UPSTREAM` at container startup to point to another backend origin. The backend is needed at runtime for live content and submissions. `yarn build` exports the site to `out/` without contacting the backend.

Existing report links under `/report/<id>`, Notion links under `/<page-id>`, and the `/nsoc/games` redirect work in the development server and Nginx. For reviewer access and existing Firestore data, use the backend's configuration.
