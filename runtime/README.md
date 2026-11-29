# Custom Plugin Runtime — Foundation

Runtime Foundation V1.0 is the embedded TypeScript + Deno runtime foundation for `my-gpt-plugin`.

## Runtime pin

The repository pins Deno **2.9.8** in the root `.tool-versions`. This is the stable release selected for this implementation baseline. Update the pin only through a reviewed runtime-upgrade change.

## Scope

This foundation provides:

- Runtime lifecycle and guarded state transitions.
- Secure application-level configuration defaults.
- In-memory, task-isolated execution contexts with cancellation signals.
- Standardized runtime errors.
- Structured logging with sensitive-key redaction.
- Unit tests without external dependencies or external side effects.

Manifest validation, skill discovery, matching, resource loading, policy authorization, model/tool adapters, and agent orchestration are implemented in later phases.

## Security boundary

Application configuration is a **declaration of intended capability requirements**, not an operating-system permission grant. It cannot elevate Deno permissions.

Run the runtime with least-privilege Deno permissions. The default runtime profile disables network, environment access, subprocesses, FFI, persistence, and filesystem writes. Any future permission grant must be explicitly configured and separately authorized by the policy/approval layer.

The runtime foundation does not execute plugin-provided code, invoke tools, access the network, spawn subprocesses, or persist task state.

## Commands

Run from this directory:

```sh
deno task fmt
deno task fmt:check
deno task lint
deno task check
deno task test
```

No third-party dependencies are required.

## Current limitations

- Runtime state and task contexts are in-memory only; process restart loses them.
- Task contexts expose cancellation signals, but task scheduling and draining are owned by the later execution-engine phase.
- Logger redaction is key-based. Callers must not place secrets in arbitrary message strings.
- Deno permission flags and OS-level isolation remain the responsibility of the eventual runtime launcher and isolation host.
