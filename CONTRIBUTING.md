# Contributing to Paylume

Thanks for helping build open Stellar payment infrastructure.

## Local Setup

1. Install Node 20+, pnpm 10+, Rust, and the Soroban CLI.
2. Copy `.env.example` to `.env`.
3. Run `pnpm install`.
4. Start PostgreSQL and Redis with `docker compose up postgres redis`.
5. Run `pnpm --filter @paylume/backend db:migrate`.
6. Run `pnpm dev`.

## Branches and Commits

Use branches like `frontend/payment-link-empty-state`, `backend/webhook-retries`, or `contracts/payment-intent-tests`. Prefer concise conventional commits such as `feat: add webhook delivery retries`.

## Pull Requests

Link an issue, explain the behavior change, include screenshots for UI work, list tests run, and call out security considerations. GrantFox contributors should claim an issue before starting and keep PRs small enough for focused review.

## Review Process

Maintainers review for correctness, security, tests, accessibility, and alignment with Paylume's non-custodial architecture. PRs touching auth, contracts, webhooks, or transaction signing require extra scrutiny.
