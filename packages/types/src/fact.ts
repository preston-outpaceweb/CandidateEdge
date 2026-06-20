import { z } from 'zod';

import { factId, sourceId, workspaceId } from './ids.js';
import { FACT_STATUSES, RESEARCH_SECTIONS } from './enums.js';

/**
 * A grounded claim.
 *
 * THE CITATION GATE (data-model half): `sourceId` is required and non-nullable.
 * There is no representable `Fact` without a bound source. Estimates and
 * unverified claims still carry the source they were derived from — the
 * difference is `status`, not the absence of a citation. The runtime half (a
 * fact's source must actually exist) lives in `citation-gate.ts`.
 */
export const factSchema = z.object({
  id: factId,
  workspaceId,
  section: z.enum(RESEARCH_SECTIONS),
  text: z.string().min(1),
  status: z.enum(FACT_STATUSES),
  /** Required. The citation gate — a fact cannot exist without a source. */
  sourceId,
  /** Model/extraction confidence 0..1. */
  confidence: z.number().min(0).max(1).optional(),
  /** ISO-8601 "as of" date for freshness stamping. */
  asOf: z.string().datetime().optional(),
});

export type Fact = z.infer<typeof factSchema>;
