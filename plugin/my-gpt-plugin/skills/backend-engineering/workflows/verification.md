# Backend Verification Workflow

1. Map each acceptance criterion to a concrete check.
2. Run formatting, linting, type checks, unit/integration/contract tests as available.
3. Verify database/security behavior, including negative authorization cases, where in scope.
4. Verify provider contracts and webhook idempotency using safe fixtures/test environments.
5. Inspect final diff and repository state.
6. Verify deployment/runtime only when explicitly approved and available.
7. Report PASS/FAIL/NOT RUN with command or evidence and limitations.

Never report a check as passed if it was not executed or output was inconclusive.
