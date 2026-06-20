import { z } from 'zod';

import { sourceId, workspaceId } from './ids.js';
import { SOURCE_TYPES } from './enums.js';

/**
 * A retrieved source. Every {@link Fact} binds to exactly one of these — the
 * other half of the citation gate. `retrievedAt` powers freshness stamps.
 */
export const sourceSchema = z.object({
  id: sourceId,
  workspaceId,
  type: z.enum(SOURCE_TYPES),
  url: z.string().url(),
  title: z.string().min(1),
  publisher: z.string().min(1).optional(),
  /** ISO-8601 timestamp the source was fetched. */
  retrievedAt: z.string().datetime(),
  /** Optional trust score 0..1 surfaced in the Sources audit table. */
  trust: z.number().min(0).max(1).optional(),
});

export type Source = z.infer<typeof sourceSchema>;
