# Deploy NJACK on the college server

Docker Compose builds two images from source. Nginx serves the static frontend on one host port and sends `/api/*` requests to the Node.js backend on the internal Docker network.

Clone this repository on the college server. From the repository root, using Docker Compose 2.24 or later, run:

```sh
docker compose up -d --build --wait
curl --fail http://127.0.0.1:3000/api/health
```

The default bind address is `127.0.0.1:3000`. Point the college server's HTTPS reverse proxy for `njack.iitp.ac.in` at that address. Set `NJACK_PORT` if the host port is already used. If the reverse proxy runs on another host, set `NJACK_BIND_ADDRESS` to the interface address it can reach. These two settings can go in a `.env` file next to `compose.yaml`.

## Publish and deploy through Docker Hub

Both images use the private repository `thekartik747/njack`. Release `v1.0.0` uses the tags `frontend-v1.0.0` and `backend-v1.0.0`.

Create `njack` as a private repository in the `thekartik747` Docker Hub namespace. Add a Docker Hub access token with Read and Write access as the GitHub Actions secret `DOCKERHUB_TOKEN`. In GitHub Actions, run **Publish NJACK to Docker Hub** on `master` with the desired release tag. Wait for both image checks to pass before deploying that release. The workflow builds for Linux x86-64 and ARM64.

Grant the server team's Docker Hub accounts access to the private repository. In the matching checkout on the college server, sign in with an authorized account and set the release to deploy.

```sh
docker login
export NJACK_RELEASE=v1.0.0
docker compose -f compose.yaml -f compose.dockerhub.yaml pull
docker compose -f compose.yaml -f compose.dockerhub.yaml up -d --no-build --pull never --wait
curl --fail http://127.0.0.1:3000/api/health
```

Use a new release tag for each update. If the deployment uses Firestore, include `-f compose.firestore.yaml` after `-f compose.dockerhub.yaml` in both Compose commands.

## Share prebuilt images

On a machine that builds Linux images for the college server's CPU architecture, run these commands from the repository root.

```sh
docker compose build
docker image save -o ../njack-images.tar njack-frontend:local njack-backend:local
```

Transfer `njack-images.tar` to the college server and use the matching repository checkout there. From the repository root, with the archive in its parent directory, run:

```sh
docker image load -i ../njack-images.tar
docker compose up -d --no-build --pull never --wait
curl --fail http://127.0.0.1:3000/api/health
```

Keep backend credentials in the server's private environment file. The archive contains the images and their tags. The matching Compose files configure the services and the data volume.

## Backend settings

`njack-backend/.env` is optional. Copy `njack-backend/.env.example` to that path to configure the backend, or set `NJACK_BACKEND_ENV_FILE` to an existing server-side env file.

Set `NOTION_TOKEN` in that backend env file for live Notion content. The example provides the three database IDs. Use a regenerated token with read access to those databases. The JSON snapshots serve club content when live Notion is unavailable. Keep the backend env file in the server's private configuration. Set `ADMIN_TOKEN` there to enable reviewer access.

By default, reports and Hackmatrix submissions use SQLite in the `njack-data` Docker volume. To connect to existing Firestore records, set `FIRESTORE_PROJECT_ID` and an absolute `FIRESTORE_CREDENTIALS_FILE` path in your shell or in the root Compose `.env` file. Keep the credential outside the repository and grant the backend container's user, UID 1000, read access. Launch with the Firestore override:

```sh
docker compose -f compose.yaml -f compose.firestore.yaml up -d --build --wait
```

Check the roster and events pages after startup. When using Firestore, also verify the deployment can load the existing records.

## Updates and logs

After updating the checkout, rerun the same Compose startup command. Use `docker compose ps` for status, `docker compose logs --tail=100` for startup logs, or `docker compose down` to stop the stack while retaining its named volume. Include the same `-f` flags for these commands if you deployed with the Firestore override.
