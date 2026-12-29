FROM node:22-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && mkdir var && chown node:node var
COPY src ./src
COPY data ./data
USER node
EXPOSE 4000
CMD ["node", "src/server.js"]
