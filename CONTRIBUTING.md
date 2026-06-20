# Contributing to Candidate Edge

## Setup

```bash
corepack enable
pnpm install
```

## Workflow

1. Branch from `main`: `git checkout -b ce-<epic>-<story>-<slug>` (e.g. `ce-03-02-left-rail`).
2. Make the change with tests. Keep packages' public APIs small and documented.
3. `pnpm verify` must pass locally before opening a PR.
4. Open a PR; fill in the template (links the backlog story, asserts the DoD).

## Conventions

- **Commits:** Conventional Commits — `feat(web): …`, `fix(types): …`,
  `chore(infra): …`, `docs(adr): …`, `test(config): …`.
- **TypeScript:** strict everywhere (`tsconfig.base.json`). Prefer `type` imports
  (`import type`), explicit return types on exported functions, no `any`.
- **Domain types:** add/extend schemas in `@candidate-edge/types`; never duplicate a
  shape locally. Regenerate the JSON Schema (`pnpm --filter @candidate-edge/types
  gen:schema`) and commit it — CI fails on drift.
- **Config:** read environment only through `@candidate-edge/config`. Never reference
  `process.env` elsewhere; never log a secret (use `redact()`).
- **Design:** consume `@candidate-edge/tokens`; no hard-coded colors/spacing. Support
  both themes; respect `prefers-reduced-motion`.
- **Python (research service):** ruff for lint+format, pytest for tests, type hints
  required; validate extracted claims against the shared JSON Schema.

## Definition of Done

A story is done when it meets its acceptance criteria **and**: has tests; keeps the
**citation gate** green where facts render; passes a11y in both themes; emits any
relevant telemetry; updates docs/ADRs when architecture or behavior changes; and is
green in CI.
