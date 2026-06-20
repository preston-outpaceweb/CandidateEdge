# infra — Candidate Edge infrastructure (SST v3 / ion)

All AWS infrastructure as code (ADR-0003). **Authored and review-ready, but not
deployed** this sprint — a live deploy needs AWS credentials and incurs cost.

## What's here

| File | Resource(s) | Story |
|---|---|---|
| `sst.config.ts` | App config + `run()` wiring | CE-02-01 |
| `src/network.ts` | VPC (Aurora + VPC Lambdas) | CE-02-02 |
| `src/database.ts` | Aurora Serverless v2 (Postgres) + PITR | CE-02-02 |
| `src/storage.ts` | Private S3 (résumés/exports/source cache) | CE-02-03 |
| `src/identity.ts` | Cognito user pool + role groups + web client | EP-04 |
| `src/events.ts` | EventBridge domain-event bus | CE-05-05 |
| `src/compute.ts` | Research Lambda, REST + WebSocket API, Step Functions | CE-02-04 / OD-2 |
| `src/bedrock.ts` | Scoped Bedrock invoke IAM | CE-02-05 |
| `src/web.ts` | Next.js on CloudFront + WAF | CE-02-03 / CE-01-03 |
| `src/observability.ts` | CloudWatch alarms (incl. citation-gate) + X-Ray | CE-02-06 |
| `src/config.ts` | Stage-aware naming, tags, tunables | CE-02-01 |
| `src/sst-globals.d.ts` | Offline ambient shim — **delete at first deploy** | — |

## Stages

`dev`, `staging`, `prod` + ephemeral per-PR previews. Permanent stages
(prod/staging) get tighter retention, deletion protection, and alarms; ephemeral
stages scale to zero and skip alarms.

## Deploying (the gated step)

```bash
# 1. Configure AWS credentials (admin-ish for the first bootstrap).
aws sso login              # or export AWS_PROFILE / keys

# 2. Install SST types (this also removes the need for the offline shim).
pnpm install
rm infra/src/sst-globals.d.ts   # SST now generates real global types

# 3. Set secrets per stage.
cd infra
pnpm sst secret set SerperApiKey <value> --stage dev
pnpm sst secret set StripeSecretKey <value> --stage dev

# 4. Deploy.
pnpm sst deploy --stage dev      # or staging / prod
pnpm sst dev                     # personal live-Lambda dev loop
```

## Before the first real deploy (FOLLOWUPs)

- Enable the chosen Bedrock Claude model in the account/region (`src/config.ts BEDROCK.modelId`).
- Confirm SST v3 component prop shapes against the pinned version (Aurora backup
  retention, WAF↔CloudFront association, Step Functions component vs. raw ASL).
- Tune Aurora ACU sizing + NAT strategy against real load.
- Replace the placeholder Step Functions ASL with the real pipeline (EP-06).
- Add a migration runner (Prisma/Alembic) + seed (CE-02-02).
