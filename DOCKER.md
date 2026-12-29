# Deploying NJACK

The frontend image serves static Next.js output with Nginx. Nginx forwards `/api/*` to the separate `njack-backend` service. Deploy both containers to serve the full site.

## Publish the frontend image

Commit `yarn.lock` with any frontend dependency change. The Docker build installs from the lockfile. Every push to `master` runs the publishing workflow in GitHub Actions and pushes these tags:

- `ghcr.io/iamkartik0704/njack-old-website:latest`
- `ghcr.io/iamkartik0704/njack-old-website:<commit-sha>`

Open the repository's **Actions** tab and confirm that **Publish frontend Docker image** passed. To allow anonymous pulls, open the published package's settings and change its visibility to **Public**. A public GitHub package cannot be made private again.

## Configure the backend

Regenerate the exposed integration secret in [Notion integrations](https://www.notion.so/my-integrations). Set the replacement as `NOTION_TOKEN` in the backend's server-side environment. Keep it out of Git, Docker image layers, and GitHub Actions logs. Use the hosting team's secret-sharing channel when handing it over.

Use the backend's `.env.example` as a guide for `NOTION_COORDINATORS_DATABASE`, `NOTION_SUBCOORDINATORS_DATABASE`, and `NOTION_EVENTS_DATABASE`. Verify that the Notion integration has read access to each database. For existing reports and Hackmatrix records, configure the backend to use the existing Firestore project and its application credentials.

## Run on the server

Place the frontend and backend repositories side by side. From the frontend repository, run the following after creating the backend environment file in the hosting team's configured secrets location:

```sh
docker network create njack
docker build -t njack-backend ../njack-backend
docker run -d --name njack-backend --network njack --restart unless-stopped \
  --env-file /path/to/njack-backend.env -v njack-data:/app/var njack-backend
docker pull ghcr.io/iamkartik0704/njack-old-website:latest
docker run -d --name njack-frontend --network njack --restart unless-stopped \
  -p 8080:80 ghcr.io/iamkartik0704/njack-old-website:latest
```

The frontend defaults to `http://njack-backend:4000` for the API. Set `API_UPSTREAM` on the frontend container if the backend runs at another address. The `njack-data` volume persists data when the backend uses SQLite. For a private package, authenticate the hosting server to GHCR before pulling.

Open [localhost:8080](http://localhost:8080) and check `/api/health`. Check the coordinator, sub-coordinator, and event lists before pointing `njack.iitp.ac.in` at the deployment. For a local build, see [README.md](README.md).
