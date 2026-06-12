# API

Base URL: `BACKEND_URL`.

## Authentication

- `POST /v1/auth/challenge` with `{ "publicKey": "G..." }`
- `POST /v1/auth/verify` with `{ "publicKey": "G...", "challengeId": "...", "signature": "..." }`

## Payment Links

- `GET /v1/payment-links?merchantId=...`
- `POST /v1/payment-links`
- `GET /v1/checkout/:slug`

Payment link creation supports fixed amount, open amount, Stellar asset code/issuer, partial payment rules, expiration, metadata, and redirect URLs.

## Webhooks

Webhook payloads are signed with `paylume-signature` using HMAC-SHA256 over `timestamp.payload`.
