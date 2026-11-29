# Webhook Engineering

Implement the provider's documented verification handshake exactly. Validate request signatures using the official algorithm and raw request bytes where required. Compare signatures safely and reject invalid requests. A public URL or verification token alone does not prove event authenticity.

## Processing model
1. Receive and validate the request.
2. Persist the event or durable processing record.
3. Enforce deduplication/idempotency using stable provider identifiers and unique constraints.
4. Acknowledge promptly according to provider requirements.
5. Process with bounded, observable work.
6. Record outcomes and retry only retryable failures.

Assume at-least-once delivery unless the provider documents otherwise. Do not assume event order. Make status transitions monotonic or define explicit reconciliation for late events. Distinguish provider event identity from application request identity. Prevent duplicate business effects.

Use bounded retries with backoff/jitter for transient errors. Persist retry state and surface exhausted events. Define retention, access controls, payload minimization, redaction, and correlation IDs.

## Meta references
- https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/
- https://developers.facebook.com/documentation/business-messaging/whatsapp/webhooks/overview/
