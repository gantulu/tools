# Supabase Edge Functions (Deno / TypeScript)

Validate HTTP method, content type, body size, fields, and caller authorization before business processing. Parse untrusted input defensively and return consistent non-sensitive errors. Use explicit CORS allowlists for browser callers; CORS is not authentication. Bound upstream timeouts and handle aborts.

Keep handlers small and domain logic testable. Store privileged keys and third-party credentials in Supabase secrets or an approved secret manager. Never expose service-role keys or Meta tokens in browser bundles, logs, or responses. Separate user-scoped and privileged clients. Validate required environment configuration and fail safely when missing.

Bound concurrency and payload size. Implement idempotency for retried side effects. Use durable queues/persisted work state when runtime guarantees do not cover background work. Log correlation IDs and safe operational metadata only.

Deployment requires explicit approval and verification of target project, function, environment, secrets, migration compatibility, deployment status, and safe health checks.

## Official documentation
- https://supabase.com/docs/guides/functions
- https://docs.deno.com/runtime/
