# --- Stage 1: Install dependencies ---
FROM node:24-alpine AS build

WORKDIR /app

COPY --chown=node:node package*.json ./

RUN npm ci

# --- Stage 2: Build the application ---

COPY --chown=node:node tsconfig.json ./
COPY --chown=node:node src ./src
RUN npm run build

# --- Stage 3: Production image ---
FROM node:24-alpine AS production

ENV NODE_ENV=production
ENV PORT=3000

WORKDIR /app

COPY --chown=node:node package*.json ./
RUN npm ci --omit=dev
COPY --chown=node:node --from=build /app/dist ./dist

USER node

EXPOSE 3000

CMD ["node", "dist/server.js"]
