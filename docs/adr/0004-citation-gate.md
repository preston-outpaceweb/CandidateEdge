# ADR-0004: The citation gate is a data-model invariant, not a UI feature

- Status: Accepted
- Date: 2026-06-20
- Story: global rule (all fact-rendering stories); core risk CE-06-04

## Context

The product's entire defensibility is trust: "every fact is sourced, and the
product declines to state what it can't verify" (PRD §1, §8; design §8). The
backlog's global rule: *"no fact displays without a bound source — enforced
server-side, asserted in tests."* If this can be bypassed, the moat is gone.

## Decision

The citation gate is enforced in two layers in `@candidate-edge/types`, the shared
contract every surface depends on:

1. **Type layer** (`fact.ts`): a `Fact`'s `sourceId` is required and
   non-nullable. There is no representable fact without a citation. Estimates and
   unverified claims still carry the source they derive from; the difference is
   `status`, never the absence of a source.
2. **Runtime layer** (`citation-gate.ts`): `enforceCitationGate(facts, sources)`
   throws if any fact's source does not resolve; `applyCitationGate` returns a
   kept/dropped partition for the pipeline's thin-data path (dropped facts are
   surfaced for audit, never silently lost). This runs at every persist/render
   boundary, server-side.

Because the gate lives in the contract (not in a screen), web, API, and the
research pipeline cannot diverge from it. Tests assert the gate directly.

## Consequences

- Rendering a fact requires its bound source — by construction.
- `status === 'unverified'` always receives the flagged visual treatment; it is
  never rendered as if grounded.
- The Python research service validates extracted claims against the JSON Schema
  emitted from these zod schemas, so the gate holds across the language boundary.
