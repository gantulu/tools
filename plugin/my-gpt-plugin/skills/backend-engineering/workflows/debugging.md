# Backend Debugging Workflow

1. Capture symptom, expected behavior, environment, timestamp, and reproducible input.
2. Inspect logs, traces, request/response metadata, relevant code, and recent changes without exposing secrets.
3. Reproduce safely and isolate the failing boundary.
4. Form and test hypotheses; distinguish root cause from downstream symptoms.
5. Verify expected behavior against official docs/contracts.
6. Recommend the smallest fix and regression tests.
7. Implement only after approval; verify the fix and adjacent failure modes.

Output: symptom, evidence, root cause, impact, fix, regression tests, uncertainty.
