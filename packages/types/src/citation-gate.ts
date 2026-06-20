import { type Fact, factSchema } from './fact.js';
import type { Source } from './source.js';
import type { FactStatus } from './enums.js';

/**
 * THE CITATION GATE (runtime half).
 *
 * The global rule from the PRD/backlog: "no fact displays without a bound source —
 * enforced server-side, asserted in tests." The type layer guarantees every
 * `Fact` *has* a `sourceId`; this layer guarantees that id actually resolves to a
 * real {@link Source}. Run it before any fact is persisted or rendered.
 */

export class CitationGateError extends Error {
  constructor(
    message: string,
    /** Ids (or index labels) of the facts that failed the gate. */
    public readonly offending: string[],
  ) {
    super(message);
    this.name = 'CitationGateError';
  }
}

export interface GateResult {
  /** Facts that passed: well-formed and bound to an existing source. */
  readonly kept: Fact[];
  /** Facts that failed, with the reason. Never silently lost. */
  readonly dropped: Array<{ label: string; reason: string }>;
}

function buildSourceIndex(sources: readonly Source[]): Set<string> {
  return new Set(sources.map((s) => s.id));
}

/**
 * Partition facts into kept/dropped. Use in the research pipeline, which prefers
 * degrading to thin data over failing the whole run (OD-2). Dropped facts are
 * returned (for telemetry/audit), never discarded silently.
 */
export function applyCitationGate(facts: readonly unknown[], sources: readonly Source[]): GateResult {
  const sourceIds = buildSourceIndex(sources);
  const kept: Fact[] = [];
  const dropped: GateResult['dropped'] = [];

  facts.forEach((raw, i) => {
    const parsed = factSchema.safeParse(raw);
    if (!parsed.success) {
      const label =
        raw && typeof raw === 'object' && 'id' in raw ? String((raw as { id: unknown }).id) : `#${i}`;
      dropped.push({ label, reason: `invalid fact: ${parsed.error.issues[0]?.message ?? 'unknown'}` });
      return;
    }
    if (!sourceIds.has(parsed.data.sourceId)) {
      dropped.push({ label: parsed.data.id, reason: `unbound source: ${parsed.data.sourceId}` });
      return;
    }
    kept.push(parsed.data);
  });

  return { kept, dropped };
}

/**
 * Strict variant for render/persist boundaries: throws {@link CitationGateError}
 * if any fact is unbound. This is the assertion the API enforces before a fact
 * can reach the client.
 */
export function enforceCitationGate(facts: readonly unknown[], sources: readonly Source[]): Fact[] {
  const { kept, dropped } = applyCitationGate(facts, sources);
  if (dropped.length > 0) {
    throw new CitationGateError(
      `Citation gate rejected ${dropped.length} fact(s): every rendered fact must bind to a known source.`,
      dropped.map((d) => d.label),
    );
  }
  return kept;
}

/**
 * The visual treatment a renderer must apply for a fact's grounding status.
 * `unverified` must never render silently — it always gets the flagged treatment
 * (dotted underline + "confirm before you rely on this").
 */
export function renderTreatment(fact: Fact): FactStatus {
  return fact.status;
}
