# Supabase Backend

Understand the security boundaries and responsibilities of Database, Auth, Storage, Realtime, and Edge Functions. Select only the products required by the approved architecture.

For Data API exposure, review exposed schemas, grants, RLS, policies, views, functions, and default privileges together. Enable and correctly configure RLS for exposed tables. Prefer least-privilege access. Service-role and secret keys are privileged credentials that bypass ordinary RLS protections; keep them server-side.

Verify JWT authentication and authorization independently. A valid session does not imply permission to access every resource.

For Storage, review bucket visibility, object policies, upload constraints, path ownership, signed URL lifetime, and deletion. Realtime subscriptions must not become an alternate path around authorization.

## Official documentation
- https://supabase.com/docs
- https://supabase.com/docs/guides/database
- https://supabase.com/docs/guides/auth
- https://supabase.com/docs/guides/storage
- https://supabase.com/docs/guides/realtime
- https://supabase.com/docs/guides/functions
