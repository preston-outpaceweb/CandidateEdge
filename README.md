# Candidate Edge

> One grounded, cited research engine; two artifacts a recruiter uses across the
> hiring funnel — **Prepare** (interview briefing) and **Attract** (opportunity brief).
> The wedge: **every fact is sourced, and the product declines to state what it can't verify.**

Product docs live at the repo root: [`03-PRD.md`](03-PRD.md),
[`02-application-design.md`](02-application-design.md),
[`04-backlog.md`](04-backlog.md), [`01-feasibility-and-market.md`](01-feasibility-and-market.md).
Engineering decisions are in [`docs/adr/`](docs/adr/).

## Monorepo layout

```
.
├─ apps/
│  └─ web/                 Next.js (App Router) — app shell + both landing pages
├─ services/
│  └─ research/            Python / FastAPI — Bedrock grounding pipeline (Lambda)
├─ packages/
│  ├─ tokens/              Typed design tokens → the two-theme CSS variable system
│  ├─ types/               Shared domain contract (zod) — home of the CITATION GATE
│  ├─ config/              Typed, secret-aware runtime config loader
│  ├─ ui/                  React design system (trust components, app shell)
│  └─ eslint-config/       Shared ESLint flat config
├─ infra/                  SST v3 (ion) — all AWS infrastructure as code
└─ docs/adr/               Architecture decision records
```

## Prerequisites

- **Node 24** (`.nvmrc`) with **corepack** enabled (`corepack enable`) → pnpm 9.
- **Python 3.12** + [`uv`](https://docs.astral.sh/uv/) for the research service.
- For deploys only: AWS credentials with permission to run SST.

## Quickstart

```bash
corepack enable           # provides pnpm from packageManager
pnpm install
cp .env.example .env      # fill in secrets as needed (never commit .env)

pnpm verify               # lint + typecheck + test + build, all packages
pnpm dev                  # run dev servers (Turborepo)
```

## Common scripts (root)

| Command | What it does |
|---|---|
| `pnpm verify` | `lint` + `typecheck` + `test` + `build` across the workspace |
| `pnpm lint` / `pnpm typecheck` / `pnpm test` / `pnpm build` | individual gates |
| `pnpm format` / `pnpm format:check` | Prettier write / check |
| `pnpm dev` | start dev servers via Turborepo |

## The trust invariant (read this)

No fact renders without a bound source — enforced in the **data contract**, not the
UI. See [`docs/adr/0004-citation-gate.md`](docs/adr/0004-citation-gate.md) and
`packages/types/src/citation-gate.ts`. Every fact-rendering change must keep the
gate green (it is asserted in tests and checked in PR review).

## Status

Sprint 0 (Foundations & infra) — see [`docs/sprint-0.md`](docs/sprint-0.md).
