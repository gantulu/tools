# Approved Backend Implementation Workflow

## Entry gate
Proceed only with explicit approval. Confirm repository/project, branch/environment, files/resources, allowed operations, and exclusions.

## Execution
1. Re-fetch current target state and verify it has not materially changed.
2. Use the approved working branch; avoid default-branch changes unless explicitly requested.
3. Implement the smallest coherent change in dependency order.
4. Keep secrets out of source and use approved configuration mechanisms.
5. Run focused tests after each logical unit.
6. Inspect diffs for scope creep, security regressions, and accidental deletions.
7. Report commits, changed paths, checks, failures, and remaining risks.

Stop before unapproved destructive actions, production migrations, deployment, secret rotation, merge, or unrelated changes.
