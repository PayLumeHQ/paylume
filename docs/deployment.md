# Deployment

## Local

Run PostgreSQL and Redis with Docker Compose, migrate Prisma, seed the demo merchant, then start `pnpm dev`.

## Frontend

Deploy `frontend` to Vercel using `vercel.json`. Set `NEXT_PUBLIC_BACKEND_URL`.

## Backend

Deploy the Fastify service with PostgreSQL and Redis. Configure all secrets from `.env.example`.

## Contracts

Run `pnpm contracts:build`, deploy with `contracts/scripts/deploy-testnet.sh`, and copy contract IDs to backend environment variables.
