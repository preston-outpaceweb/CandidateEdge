import { z } from 'zod';

import { agencyId, companyId, userId, workspaceId } from './ids.js';
import { WORKSPACE_MODES } from './enums.js';

/**
 * A Workspace = one target company + role, holding a single grounded research
 * base from which both artifacts (Prep, Opportunity Brief) are emitted (design §4).
 * Tenant isolation is enforced by `agencyId` at the data layer (PRD §6.2).
 */
export const workspaceSchema = z.object({
  id: workspaceId,
  agencyId,
  companyId,
  /** Free-text role/title for this workspace, e.g. "Senior Account Executive". */
  role: z.string().min(1),
  ownerUserId: userId,
  mode: z.enum(WORKSPACE_MODES).default('prepare'),
  createdAt: z.string().datetime(),
});

export type Workspace = z.infer<typeof workspaceSchema>;
