# Threat Model

Paylume avoids custodial risk by never storing private keys. Key risks remain:

- replayed auth challenges
- forged webhook payloads
- compromised API keys
- incorrect asset issuer configuration
- stale or spoofed transaction watcher data
- contract authorization bugs
- refund records that do not match signed transfers

Mitigations include short-lived challenges, HMAC webhooks, hashed API keys, explicit asset issuer settings, Horizon/RPC confirmation checks, contract tests, audit logs, and clear merchant-signed refund flows.
