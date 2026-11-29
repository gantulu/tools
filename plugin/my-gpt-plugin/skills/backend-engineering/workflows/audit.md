# Backend Audit Workflow

1. Confirm target repository/project, environment, and scope.
2. Establish read-only boundaries; do not mutate state.
3. Inspect structure, runtime, dependencies, config contracts, migrations, schema, grants, RLS, functions, integrations, and tests as relevant.
4. Trace data flows and trust boundaries.
5. Compare implementation with official docs and current versions.
6. Record findings with evidence, severity, impact, and affected paths/resources.
7. Separate verified findings, assumptions, and open questions.
8. Recommend prioritized minimal corrections and acceptance criteria.

Output: scope, evidence, findings, risk ranking, recommendations, next step.
