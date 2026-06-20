# ADR-0003: Infrastructure as code with SST v3 (single tool for the whole stack)

- Status: Accepted (implements PRD OD-1, OD-2)
- Date: 2026-06-20
- Story: CE-02-01 … CE-02-06

## Context

The frontend (Next.js via OpenNext on Lambda + CloudFront) couples tightly to the
backend (Lambda + Step Functions, Aurora in a VPC, Cognito, WebSocket API,
EventBridge, Bedrock). The PRD resolved OD-1 in favor of SST v3 to collapse this
wiring into one codebase, and OD-2 in favor of Lambda + Step Functions (Standard)
for the research pipeline.

## Decision

- **One IaC tool: SST v3 (ion)**, TypeScript, in `infra/`. `sst.config.ts` is the
  single control plane; `link()` wires resources to the app without hand-managed
  IAM/endpoint seams.
- **Stages:** `dev`, `staging`, `prod` (plus ephemeral per-PR preview envs). All
  resources tagged with stage + app for cost attribution.
- **Research compute:** Step Functions Standard orchestrating Lambdas; large
  payloads passed by S3 reference (256 KB state limit); `Catch` → thin-data
  fallback. Fargate is a documented escape hatch, not a default.
- **Secrets:** AWS Secrets Manager; `.env` is local-only. Bedrock calls are
  governed by a per-run token budget + cost alarm.

## Scope this sprint

The IaC is **authored and review-ready but not deployed** — a live deploy needs
AWS credentials and incurs cost, so it is a separate, explicitly-gated step.

## Consequences

- Devs run `sst dev` for a personal stage once AWS creds are configured.
- The Next app receives typed resource bindings instead of hand-copied ARNs/URLs.
