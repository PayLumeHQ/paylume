# Webhooks

Events:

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

Consumers should verify the `paylume-signature` header and reject stale timestamps. Delivery retries should use exponential backoff and persist every attempt.
