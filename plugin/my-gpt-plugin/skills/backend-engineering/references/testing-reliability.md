# Testing and Reliability

## Test layers
- Unit: domain logic, validators, mappers, retry classification.
- Integration: database constraints, RLS, RPCs, external adapters.
- Contract: request/response schemas and provider payloads.
- End-to-end: critical flows and authorization boundaries.
- Operational: health checks, timeouts, retry exhaustion, recovery.

Test valid/invalid input, unauthenticated/unauthorized callers, cross-tenant access, duplicate requests/events, out-of-order webhooks, provider timeouts, rate limits, transient/permanent errors, missing secrets, and partial failures.

Define availability/latency objectives, timeouts, retry budgets, idempotency, concurrency limits, backpressure, and recovery. Avoid retry storms and unbounded queues.

Use structured logs, metrics, traces, correlation IDs, and actionable alerts. Redact secrets and personal data. Run format/lint/type/tests, inspect final diffs, validate configuration, and verify the target environment. Report skipped checks explicitly.

## References
- https://sre.google/sre-book/table-of-contents/
- https://owasp.org/www-project-web-security-testing-guide/
