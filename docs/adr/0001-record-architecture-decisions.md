# ADR-0001: Record architecture decisions

- Status: Accepted
- Date: 2026-06-20

## Context

Candidate Edge has substantial product/architecture decisions captured in the PRD
(`03-PRD.md` §7, §11) and backlog. We want a lightweight, durable record of the
*engineering* decisions made as we build, so future contributors understand the
"why" without archaeology.

## Decision

We use Architecture Decision Records (ADRs) — one short Markdown file per
significant, hard-to-reverse decision, numbered sequentially in `docs/adr/`. Each
records context, the decision, and consequences. Superseded ADRs are kept and
marked, not deleted.

## Consequences

- Decisions are discoverable and reviewable in PRs.
- ADRs complement (do not replace) the product docs (PRD/backlog/design).
