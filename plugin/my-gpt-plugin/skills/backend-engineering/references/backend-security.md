# Backend Security

Threat-model assets, actors, trust boundaries, entry points, and abuse cases. Prioritize authentication bypass, authorization flaws, injection, data exposure, SSRF, replay, resource exhaustion, and supply-chain risks.

Apply least privilege at every layer. Enforce authorization server-side and, where supported, at the database layer. Deny by default and check ownership/tenant scope on every object access. Review grants, RLS, policies, RPC/function privileges, and privileged credentials together. Frontend checks, CORS, obscurity, and client-provided role claims are not sufficient security controls.

Never commit secrets or include them in client bundles, logs, URLs, errors, or support artifacts. Use managed secrets, rotation plans, and separate environments. Minimize collection, retention, and exposure of personal data.

Validate inputs, encode outputs, use parameterized SQL, safe file handling, rate limits, request size limits, and timeouts. Validate webhook signatures using the provider's current documented mechanism.

Record finding, exploit path, impact, severity, evidence, remediation, and regression test.

## References
- https://owasp.org/www-project-api-security/
- https://cheatsheetseries.owasp.org/
