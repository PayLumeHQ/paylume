FROM node:20-alpine AS deps
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY backend/package.json backend/package.json
RUN pnpm install --frozen-lockfile

FROM deps AS build
COPY backend backend
RUN pnpm --filter @paylume/backend build

FROM node:20-alpine
WORKDIR /app
RUN corepack enable
COPY --from=build /app/node_modules node_modules
COPY --from=build /app/backend backend
CMD ["pnpm", "--filter", "@paylume/backend", "start"]
