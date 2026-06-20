# Sprint 0 — Foundations & infra

Exit criteria (backlog): _Monorepo + CI/CD; dev/staging envs; Aurora + Cognito +
CloudFront + Bedrock access provisioned via IaC; themed app shell renders._

## Status

| Story | Scope | State |
|---|---|---|
| CE-01-01 | pnpm/turbo workspaces; shared `tokens`; lint/format/typecheck wired | ✅ Done |
| CE-01-02 | GitHub Actions: typecheck/lint/test/build on PR | ✅ Workflow authored (`.github/workflows/ci.yml`); per-PR preview env follows infra deploy |
| CE-01-03 | Next.js App Router scaffold: `/app/*` + `/agencies` + `/candidates` | ✅ Scaffolded |
| CE-01-04 | Python/FastAPI research service; Lambda-packaged; health check; shared types contract | ✅ Scaffolded (contract test vs generated JSON Schema) |
| CE-01-05 | Secrets/config per environment; typed loader; `.env` local-only | ✅ `@candidate-edge/config` |
| CE-02-01…06 | All AWS infra as code (SST v3): Aurora, Cognito, CloudFront+WAF, API GW REST+WS, Bedrock IAM+budget, observability | ✅ **Authored, not deployed** (gated on AWS creds) |
| CE-03-01 | Two-theme token system; `data-theme`; persisted `ce-theme`; `.35s` transitions | ✅ `@candidate-edge/tokens` + web provider |
| CE-03-02 | Persistent 266px left rail; nav groups/counts/dots; theme toggle; credits | ✅ Initial in `@candidate-edge/ui` |
| CE-03-03 | Trust components (citation chip, source dots, unverified flag, won't-guess, status pills) | ✅ Initial primitives |
| CE-03-04 | "Ask in the room" footer component | ✅ Initial |
| CE-03-05 | Client routing maps each `data-screen` → route | ✅ Routes scaffolded |

## Not in this sprint's session (next steps)

- **Live infra deploy** — run `sst deploy --stage dev` with AWS creds (separate gate).
- **Storybook** for the design system (CE-03-03 AC) — components exist; stories follow.
- **Full screen fidelity** — the 13 app screens are routed but only partially built;
  finished across S1–S5 per the backlog. Pixel-accurate recreation of the design
  handoff continues against `design_handoff_candidate_edge/`.
- **Aurora migrations + seed** (CE-02-02) — tool wired in infra; schema follows in S1.

## How the pieces fit

```
@candidate-edge/tokens ─┐
                        ├─► @candidate-edge/ui ─► apps/web ─► (SST) CloudFront/Lambda
@candidate-edge/types ──┤                          │
@candidate-edge/config ─┘                          └─► API routes ─► Aurora / Cognito / SFN
                         └─(JSON Schema)─► services/research (FastAPI) ─► Bedrock / EDGAR / Serper
```

The citation gate (`@candidate-edge/types`) is the contract both `apps/web` and
`services/research` honor — see ADR-0004.
