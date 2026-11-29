# Database Engineering

## Modeling
Model entities, ownership, cardinality, lifecycle, and retention before DDL. Use stable primary keys, foreign keys, NOT NULL, CHECK, UNIQUE, and other appropriate constraints. Normalize transactional data by default; use JSONB for genuinely variable/document-shaped attributes. Define deletion semantics deliberately. Use timestamptz for instants and define display timezone rules.

## Migrations
Treat migrations as ordered, reviewed, version-controlled changes. Consider lock duration, table size, backfills, concurrent index creation, old/new application compatibility, and rollback/recovery. Never run destructive DDL or production migrations without explicit approval.

## Integrity and performance
Use transactions for multi-step invariants. Index real query predicates, joins, ordering, and uniqueness needs; account for write overhead. Inspect plans with EXPLAIN. Avoid N+1 queries, unbounded results, and unstable pagination.

## Review checklist
- Are ownership and tenant boundaries enforceable in the database?
- Do constraints protect invariants if application code fails?
- Are indexes justified by observed query patterns?
- Are concurrent updates and duplicate requests safe?
- Are retention, archival, and deletion rules explicit?
