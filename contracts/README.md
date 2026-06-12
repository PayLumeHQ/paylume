# Paylume Soroban Contracts

Paylume separates merchant profiles, payment intent accounting, subscription plan state, and refund records into focused contracts.

These contracts are intentionally non-custodial. Payment flows should transfer assets directly to the merchant where possible, with contracts recording authorization, status, metadata hashes, and events.

## Commands

```bash
cargo test --workspace --manifest-path contracts/Cargo.toml
cargo build --workspace --manifest-path contracts/Cargo.toml --target wasm32-unknown-unknown --release
bash contracts/scripts/deploy-testnet.sh
```

## Threat Model

- Merchants must authorize profile updates, subscription plan changes, and refund records.
- Payment amounts and asset identifiers must be validated off-chain and on-chain.
- Expired intents should not be accepted as paid.
- Recurring billing requires fresh user authorization or a deliberately scoped signed authorization pattern.
