# PayLume

PayLume is an open-source, non-custodial Stellar payments platform for modern merchants. It provides a premium payment surface for payment links, checkout sessions, invoices, subscriptions, refunds, webhooks, developer API keys, and Soroban-backed payment records.

PayLume is designed around a simple rule: customers and merchants keep control of their own wallets. The application coordinates merchant metadata, checkout UX, API workflows, webhook delivery, and payment state, while Stellar wallets sign transactions and Soroban contracts provide durable on-chain records where they are useful.

## What PayLume Does

- Create Stellar payment links for fixed or open amounts.
- Accept XLM and issued Stellar assets such as USDC.
- Connect Stellar wallets through a guided wallet picker.
- Route connected merchants into a premium dashboard experience.
- Manage payment links, invoices, subscriptions, refunds, developer settings, and webhooks.
- Store operational data in PostgreSQL through Prisma.
- Expose a Fastify API for auth, payment links, checkout data, and supported assets.
- Provide Soroban contracts for merchant profiles, payment intents, subscription plans, and refunds.

## Current Stack

| Area                 | Technology                                                                 |
| -------------------- | -------------------------------------------------------------------------- |
| Frontend             | Next.js 14, React 18, TypeScript, Tailwind CSS                             |
| Wallets              | `@creit.tech/stellar-wallets-kit`, Freighter, LOBSTR, xBull, Rabet, Albedo |
| Backend              | Fastify, TypeScript, Prisma                                                |
| Database             | PostgreSQL                                                                 |
| Queue-ready services | Redis, BullMQ                                                              |
| Blockchain           | Stellar Horizon, Stellar RPC, Soroban                                      |
| Contracts            | Rust, `soroban-sdk = "23.0.3"`                                             |
| Package manager      | pnpm 10                                                                    |

The JavaScript Stellar SDK is pinned to `@stellar/stellar-sdk@15.1.0`, which is the installable package version used by this project.

## Monorepo Structure

```text
.
|-- backend/                 # Fastify API, Prisma schema, auth, payment links, webhooks
|-- contracts/               # Soroban Rust workspace
|   |-- merchant-registry/
|   |-- payment-intent/
|   |-- refund-registry/
|   `-- subscription-manager/
|-- docs/                    # API, architecture, deployment, contracts, webhooks, roadmap
|-- frontend/                # Next.js app, landing page, dashboard, checkout, wallet UI
|-- docker-compose.yml       # Local PostgreSQL and Redis
|-- pnpm-workspace.yaml      # Workspace packages
`-- README.md
```

## Applications

### Frontend

The frontend lives in `frontend/` and serves:

- Landing page
- Wallet connection page
- Merchant dashboard
- Checkout page
- Payment links
- Invoices
- Subscriptions
- Refunds
- Developer settings
- General settings

The UI uses PayLume's dark premium visual system:

- Background: `#0A0A0B`
- Surface: `#111214`
- Card: `#17191D`
- Primary accent: `#14B6FF`
- Secondary accent: `#7C3AED`
- Text: `#FFFFFF`
- Muted text: `#A1A7B3`
- Hero action gradient: `linear-gradient(135deg, #14B6FF 0%, #7C3AED 100%)`

### Backend

The backend lives in `backend/` and currently exposes:

- `GET /health`
- `GET /assets`
- `POST /v1/auth/challenge`
- `POST /v1/auth/verify`
- `GET /v1/payment-links`
- `POST /v1/payment-links`
- `GET /v1/checkout/:slug`

The backend owns metadata, auth sessions, merchant records, API keys, payment links, invoice data, subscription data, refund data, webhook endpoints, webhook deliveries, and audit logs.

### Contracts

The contracts live in `contracts/` as a Rust workspace:

| Contract               | Responsibility                                                                                  |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| `merchant-registry`    | Register merchant wallet addresses, metadata URIs, and active status.                           |
| `payment-intent`       | Record payment intent amount, asset, expiration, metadata hash, paid amount, payer, and status. |
| `subscription-manager` | Store merchant plans and customer subscription state.                                           |
| `refund-registry`      | Record signed refund metadata and totals by payment.                                            |

The contracts are intentionally non-custodial. Payment transfers should move directly between customer and merchant wallets unless a future escrow contract is explicitly introduced and audited.

## Prerequisites

Install:

- Node.js 20 or newer
- pnpm 10 or newer
- Docker and Docker Compose
- Rust stable
- `wasm32-unknown-unknown` target for contract builds
- Stellar CLI for Soroban deployment

Useful setup commands:

```bash
corepack enable
rustup target add wasm32-unknown-unknown
```

## Environment Setup

Create a local environment file:

```bash
cp .env.example .env
```

Key variables:

| Variable                           | Purpose                                                                |
| ---------------------------------- | ---------------------------------------------------------------------- |
| `DATABASE_URL`                     | PostgreSQL connection string.                                          |
| `REDIS_URL`                        | Redis connection string for queue-ready services.                      |
| `JWT_SECRET`                       | Secret used by Fastify JWT. Use a long random value outside local dev. |
| `API_KEY_SECRET`                   | Secret used for API key hashing/signing flows.                         |
| `WEBHOOK_SECRET`                   | Secret used to sign webhook payloads.                                  |
| `STELLAR_NETWORK`                  | `testnet` or `mainnet`.                                                |
| `STELLAR_NETWORK_PASSPHRASE`       | Stellar network passphrase.                                            |
| `STELLAR_HORIZON_URL`              | Horizon URL for account and transaction data.                          |
| `STELLAR_RPC_URL`                  | Soroban RPC URL.                                                       |
| `USDC_ASSET_CODE`                  | Asset code for Stellar USDC, usually `USDC`.                           |
| `USDC_ASSET_ISSUER`                | Issuer address for the configured USDC asset.                          |
| `FRONTEND_URL`                     | Public frontend URL.                                                   |
| `BACKEND_URL`                      | Public backend URL.                                                    |
| `MERCHANT_REGISTRY_CONTRACT_ID`    | Deployed Soroban contract ID.                                          |
| `PAYMENT_INTENT_CONTRACT_ID`       | Deployed Soroban contract ID.                                          |
| `SUBSCRIPTION_MANAGER_CONTRACT_ID` | Deployed Soroban contract ID.                                          |
| `REFUND_REGISTRY_CONTRACT_ID`      | Deployed Soroban contract ID.                                          |

## Local Development

Install dependencies:

```bash
pnpm install
```

Start PostgreSQL and Redis:

```bash
docker compose up postgres redis
```

Run Prisma migrations and seed data:

```bash
pnpm --filter @paylume/backend db:migrate
pnpm --filter @paylume/backend db:seed
```

Start the frontend and backend together:

```bash
pnpm dev
```

Default local URLs:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:4000`
- Health check: `http://localhost:4000/health`

You can also run apps separately:

```bash
pnpm --filter @paylume/frontend dev
pnpm --filter @paylume/backend dev
```

## Wallet Connection

PayLume uses Stellar Wallets Kit for wallet availability checks and address connection. The connect flow supports:

- Freighter
- LOBSTR
- xBull
- Rabet
- Albedo

The wallet modal separates available wallets from wallets that need to be installed, unlocked, or opened. For browser extension wallets, the extension must be installed and unlocked in the same browser profile. For LOBSTR, the LOBSTR signer extension must be detectable by the browser integration; the mobile app alone is not enough for extension-style browser detection.

After a successful wallet connection, PayLume stores the connected public key in local browser storage and routes non-checkout users to the dashboard.

## API Overview

Base URL:

```text
http://localhost:4000
```

### Auth Challenge

```http
POST /v1/auth/challenge
Content-Type: application/json

{
  "publicKey": "G..."
}
```

Response:

```json
{
  "challengeId": "clx...",
  "message": "Paylume login challenge: challenge_..."
}
```

### Auth Verify

```http
POST /v1/auth/verify
Content-Type: application/json

{
  "publicKey": "G...",
  "challengeId": "clx...",
  "signature": "signed-message"
}
```

Response includes a JWT token and user record.

Current note: production wallet adapters should verify SEP-10 or signed payload bytes. The current backend route has a placeholder verification path while the wallet-specific signing layer is being completed.

### Create Payment Link

```http
POST /v1/payment-links
Content-Type: application/json

{
  "merchantId": "merchant_id",
  "amount": "25.00",
  "assetCode": "USDC",
  "assetIssuer": "G...",
  "description": "Design retainer",
  "allowPartial": false,
  "openAmount": false,
  "successUrl": "https://example.com/success",
  "cancelUrl": "https://example.com/cancel"
}
```

Response includes the payment link and a generated checkout URL.

### List Payment Links

```http
GET /v1/payment-links?merchantId=merchant_id
```

### Checkout Data

```http
GET /v1/checkout/:slug
```

Returns the payment link and merchant data needed by the hosted checkout screen.

## Database Model

Prisma models include:

- `User`
- `Wallet`
- `Merchant`
- `AuthChallenge`
- `ApiKey`
- `PaymentLink`
- `PaymentIntent`
- `Payment`
- `PaymentAttempt`
- `Invoice`
- `Customer`
- `SubscriptionPlan`
- `Subscription`
- `Refund`
- `WebhookEndpoint`
- `WebhookEvent`
- `WebhookDelivery`
- `AuditLog`

Run Prisma commands from the workspace root:

```bash
pnpm --filter @paylume/backend db:generate
pnpm --filter @paylume/backend db:migrate
pnpm --filter @paylume/backend db:seed
```

## Soroban Contracts

Run contract tests:

```bash
pnpm contracts:test
```

Build contracts:

```bash
pnpm contracts:build
```

Build optimized WASM for deployment:

```bash
cargo build --workspace --manifest-path contracts/Cargo.toml --target wasm32-unknown-unknown --release
```

Deploy to Stellar testnet:

```bash
STELLAR_NETWORK=testnet SOROBAN_SOURCE=paylume-deployer bash contracts/scripts/deploy-testnet.sh
```

The deployment script prints each deployed contract ID. Copy those IDs into `.env`.

### Contract Capabilities

`merchant-registry`:

- `register`
- `set_active`
- `get`
- `is_active`

`payment-intent`:

- `create`
- `record_payment`
- `mark_expired`
- `refund`
- `get`

`subscription-manager`:

- `create_plan`
- `subscribe`
- `mark_paid`
- `cancel`
- `set_plan_active`
- `get_plan`

`refund-registry`:

- `record`
- `get`
- `total_refunded_for_payment`

## Testing And Quality

Run all workspace checks:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm contracts:test
```

Frontend-only:

```bash
pnpm --filter @paylume/frontend lint
pnpm --filter @paylume/frontend typecheck
pnpm --filter @paylume/frontend test
pnpm --filter @paylume/frontend build
```

Backend-only:

```bash
pnpm --filter @paylume/backend lint
pnpm --filter @paylume/backend typecheck
pnpm --filter @paylume/backend test
pnpm --filter @paylume/backend build
```

Contracts-only:

```bash
cargo test --workspace --manifest-path contracts/Cargo.toml
cargo build --workspace --manifest-path contracts/Cargo.toml --target wasm32-unknown-unknown --release
```

## Webhooks

Webhook events are documented in `docs/webhooks.md`.

Planned and supported event names include:

- `payment.created`
- `payment.pending`
- `payment.partially_paid`
- `payment.succeeded`
- `payment.expired`
- `refund.recorded`
- `subscription.created`
- `subscription.renewal_due`
- `subscription.renewal_paid`
- `subscription.canceled`

Webhook payloads should be signed with `paylume-signature` using HMAC-SHA256 over:

```text
timestamp.payload
```

Consumers should reject stale timestamps and verify signatures before trusting any webhook body.

## Docker

Run local infrastructure:

```bash
docker compose up postgres redis
```

The compose file also includes frontend and backend service definitions for containerized runs. For normal local development, running Postgres and Redis through Docker while running the apps with pnpm is the fastest loop.

## Deployment

### Frontend

Deploy the `frontend/` app to Vercel or another Next.js host.

Required frontend environment:

```bash
NEXT_PUBLIC_BACKEND_URL=https://your-api.example.com
```

### Backend

Deploy the `backend/` service with:

- PostgreSQL
- Redis
- All secrets from `.env.example`
- Stellar Horizon and RPC URLs for the selected network
- Deployed contract IDs after Soroban deployment

Build and start:

```bash
pnpm --filter @paylume/backend build
pnpm --filter @paylume/backend start
```

### Contracts

Deploy the WASM artifacts to testnet first, then mainnet only after review and audit.

```bash
pnpm contracts:build
bash contracts/scripts/deploy-testnet.sh
```

## Documentation

Additional docs live in `docs/`:

- `docs/api.md`
- `docs/architecture.md`
- `docs/contracts.md`
- `docs/deployment.md`
- `docs/roadmap.md`
- `docs/threat-model.md`
- `docs/webhooks.md`
- `docs/issues/`

## Security Notes

- PayLume does not custody merchant or customer private keys.
- Browser wallet connections must be initiated by the user.
- Production auth should verify SEP-10 or wallet-signed payload bytes.
- Webhook consumers should verify HMAC signatures and reject stale timestamps.
- Contract upgrades and mainnet deployments should go through review and audit.
- Secrets in `.env.example` are development placeholders only.

## Roadmap

Near-term areas:

- Complete production-grade wallet signature verification.
- Add transaction watcher and payment reconciliation.
- Add webhook retry worker with persisted delivery attempts.
- Expand invoice APIs and dashboard workflows.
- Generate contract bindings for frontend and backend callers.
- Add USDC configuration docs for testnet and mainnet.
- Add integration tests around Prisma, webhooks, and payment lifecycle transitions.

See `docs/roadmap.md` and `docs/issues/` for more implementation notes.

## License

This project is licensed under the MIT License. See `LICENSE`.

## Contributing

Contributions are welcome. Read `CONTRIBUTING.md`, check `docs/issues/`, and keep changes focused. For security issues, follow `SECURITY.md`.
