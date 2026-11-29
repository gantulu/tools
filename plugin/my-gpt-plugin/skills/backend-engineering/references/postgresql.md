# PostgreSQL Engineering

Prefer declarative constraints and standard SQL. Use explicit schema qualification in security-sensitive SQL and parameterized queries for all untrusted input. Understand transaction isolation, row locks, deadlocks, and retryable serialization failures.

Use SECURITY DEFINER only when necessary, with a fixed safe search_path, restricted EXECUTE grants, and careful ownership. Revoke unnecessary privileges and grant only required operations.

Use EXPLAIN/EXPLAIN ANALYZE to validate query plans; ANALYZE executes the statement. Choose B-tree, GIN, GiST, BRIN, partial, or expression indexes based on operators and data distribution. Enforce uniqueness in the database. Use ON CONFLICT only when its upsert semantics are intended. Keep transactions short and acquire locks consistently.

## References
- https://www.postgresql.org/docs/current/
- https://www.postgresql.org/docs/current/ddl-constraints.html
- https://www.postgresql.org/docs/current/explicit-locking.html
- https://www.postgresql.org/docs/current/sql-explain.html
