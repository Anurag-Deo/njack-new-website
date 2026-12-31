FROM node:22-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --non-interactive
COPY next.config.js jsconfig.json ./
COPY public ./public
COPY src ./src
RUN yarn build

FROM nginx:stable-alpine
ENV API_UPSTREAM=http://njack-backend:4000
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/out/ /usr/share/nginx/html/
EXPOSE 80
