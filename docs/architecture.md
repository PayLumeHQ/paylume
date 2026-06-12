# Architecture

Paylume uses a Next.js frontend, Fastify backend, PostgreSQL persistence, Redis-ready background delivery, and Soroban contracts.

The backend owns metadata, auth sessions, API keys, webhook delivery, analytics, and transaction indexing. Contracts own durable records for merchant profiles, payment intent status, subscription state, and refund metadata. Funds should move directly between customer and merchant wallets unless a future escrow contract is explicitly introduced and audited.
