# Backend: Webhook retry worker

Labels: `backend`, `high-priority`

Use Redis/BullMQ to retry failed webhook deliveries with exponential backoff and persisted attempts.

Acceptance criteria: delivery attempts are stored, HMAC headers are attached, and retries stop after a configured maximum.
