FROM node:20-alpine AS deps
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
COPY frontend/package.json frontend/package.json
RUN pnpm install --frozen-lockfile

FROM deps AS build
COPY frontend frontend
RUN pnpm --filter @paylume/frontend build

FROM node:20-alpine
WORKDIR /app
RUN corepack enable
COPY --from=build /app/node_modules node_modules
COPY --from=build /app/frontend frontend
CMD ["pnpm", "--filter", "@paylume/frontend", "start"]
