# My GPT Plugin

Modular plugin scaffold for the `gantulu/tools` repository.

## Structure
- `manifest.json` — plugin metadata and instruction/skill entrypoints.
- `instructions/` — global behavior and policy guidance.
- `skills/` — modular task-specific Agent Skills.
- `knowledge/` — shared documentation, references, and examples.
- `tools/` — tool specifications and integration assets.
- `workflows/` — shared repeatable operational workflows.
- `tests/` — plugin-wide and skill-specific evaluations.

## Skills

### Backend Engineering
- Directory: `skills/backend-engineering/`
- Version: `1.0.0`
- Scope: general backend engineering, specializing in Supabase, PostgreSQL, Deno TypeScript Edge Functions, and Meta WhatsApp Cloud API.
- Entry point: `skills/backend-engineering/SKILL.md`
- Uses progressive disclosure through focused references, workflows, and templates.

Existing `skill-01`, `skill-02`, and `skill-03` are preserved.

## Operating and safety model
Global instructions remain authoritative. Backend Engineering defaults to read-only inspection and requires explicit, scoped approval before repository, database, Supabase, deployment, branch, PR, or other consequential changes.

See `tests/backend-engineering-test-cases.md` for the Backend Engineering V1.0 evaluation matrix. Test execution status must be reported separately; the presence of test cases does not imply they have passed.
