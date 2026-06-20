# ADR-0002: Monorepo with pnpm + Turborepo and just-in-time internal packages

- Status: Accepted
- Date: 2026-06-20
- Story: CE-01-01

## Context

The product is one TypeScript codebase spanning a Next.js app, two landing pages,
a Python research service, SST infrastructure, and shared design/domain code (PRD
§7, §11). We need consistent tooling, fast incremental builds, and a single source
of truth for design tokens and domain types shared across surfaces.

## Decision

- **Package manager:** pnpm workspaces. Versions are centralized with pnpm
  **catalogs** (`catalog:` protocol) so every package pins one set of versions.
  `node-linker=isolated` keeps imports honest (a package can only import what it
  declares).
- **Task runner:** Turborepo for cached, dependency-ordered `lint/typecheck/test/build`.
- **Internal packages are "just-in-time":** they export TypeScript source directly
  (`exports: "./src/index.ts"`) rather than a built `dist`. Consumers compile them
  (Next via `transpilePackages`, Vitest/tsx natively). This removes a build step
  and a class of stale-`dist` bugs. Tradeoff: pure-Node consumers must run through
  a transpiler (tsx/esbuild) — true for every consumer we have.
- **Strictness:** one strict `tsconfig.base.json`; ESLint flat config shared via
  `@candidate-edge/eslint-config`; Prettier for formatting (ESLint stylistic rules
  disabled to avoid conflict). Type safety is enforced by `tsc`, not type-aware
  lint, keeping lint fast and configuration-free per package.

## Consequences

- New packages are cheap: a `package.json` + `tsconfig.json` + a 1-line eslint config.
- The contract packages (`tokens`, `config`, `types`) are imported everywhere with
  zero build orchestration.
- If we later publish a package externally, we add a `tsup` build for that one
  package without changing the others.
