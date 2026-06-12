#!/usr/bin/env bash
set -euo pipefail

NETWORK="${STELLAR_NETWORK:-testnet}"
SOURCE="${SOROBAN_SOURCE:-paylume-deployer}"

cargo build --workspace --manifest-path contracts/Cargo.toml --target wasm32-unknown-unknown --release

for contract in merchant_registry payment_intent subscription_manager refund_registry; do
  wasm="target/wasm32-unknown-unknown/release/${contract}.wasm"
  echo "Deploying ${wasm} to ${NETWORK}"
  stellar contract deploy --wasm "${wasm}" --source "${SOURCE}" --network "${NETWORK}"
done
