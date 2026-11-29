# API Engineering

Define methods, paths, schemas, status codes, authentication, authorization, pagination, filtering, idempotency, rate limits, and versioning. Keep public contracts stable and document breaking changes.

Validate types, ranges, formats, enums, and cross-field invariants. Explicitly map writable fields to prevent mass assignment. Return predictable errors without stack traces, credentials, or internal details.

For integrations, verify official API docs, supported versions, scopes, permissions, headers, payloads, and response/error formats. Set connect/read timeouts and bounded retries. Retry only transient errors and respect documented Retry-After behavior. Make idempotency semantics explicit for side effects.

Use correlation IDs, structured logs, latency/error metrics, and redaction. Never log authorization headers or secrets.

## References
- https://spec.openapis.org/oas/latest.html
- https://owasp.org/www-project-api-security/
