# Contracts

## MerchantRegistry

Registers merchant wallet addresses, metadata URIs, and active status. Merchant authorization is required for updates.

## PaymentIntent

Records merchant, asset, amount, expiration, metadata hash, payer list, amount paid, and status. Direct asset transfer should happen in the signed payment transaction; the contract records proof and status.

## SubscriptionManager

Stores merchant plans and subscriber state. Renewals are modeled as user-approved payment intents or fresh signed renewal transactions.

## RefundRegistry

Records full or partial refund metadata after merchants sign refund transactions.
