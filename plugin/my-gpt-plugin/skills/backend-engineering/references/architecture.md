# Backend Architecture

## Design process
1. Establish business capabilities, actors, data sensitivity, traffic, latency, availability, and operational constraints.
2. Map system boundaries, trust boundaries, external dependencies, and data ownership.
3. Define contracts: schemas, errors, authentication, authorization, idempotency, pagination, and versioning.
4. Choose the simplest architecture that meets requirements; avoid premature microservices.
5. Document failure modes, retries, timeouts, consistency, and observability.

## Review
Identify public entry points and privileged components. Trace authorization from caller to data. Check single points of failure, cascading failures, unbounded work, unsafe retries, and data ownership. Separate transport handlers from domain logic where useful.

## Deliverables
Architecture decision, component/data-flow view, contracts, trade-offs, risks, deployment assumptions, and acceptance criteria.

## References
- https://12factor.net/
- https://owasp.org/www-project-application-security-verification-standard/
