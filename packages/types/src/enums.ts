/**
 * Domain enumerations.
 *
 * The visual-trust vocabulary (`SourceType`, `FactStatus`) is owned by
 * `@candidate-edge/tokens` (it primarily drives citation-dot / pill treatment) and
 * re-exported here so domain consumers import everything from one place.
 */

export {
  SOURCE_TYPES,
  FACT_STATUSES,
  STATUS_PILLS,
  type SourceType,
  type FactStatus,
  type StatusPillKind,
} from '@candidate-edge/tokens';

/** Application roles (PRD §4 RBAC). */
export const ROLES = ['platform_admin', 'agency_admin', 'recruiter', 'candidate'] as const;
export type Role = (typeof ROLES)[number];

/**
 * Agency types. Gates the conflict rule: in-house TA may use Attract but not
 * Prepare (PRD §4.1, EP-05). See {@link canUsePrepare}.
 */
export const AGENCY_TYPES = [
  'exec_search',
  'outplacement',
  'contingency',
  'in_house_ta',
] as const;
export type AgencyType = (typeof AGENCY_TYPES)[number];

/** Which artifacts a workspace's research base has been used for. */
export const WORKSPACE_MODES = ['prepare', 'attract', 'both'] as const;
export type WorkspaceMode = (typeof WORKSPACE_MODES)[number];

/** Research run lifecycle. `partial` = thin-data fallback, not a crash (OD-2). */
export const RESEARCH_RUN_STATUSES = [
  'queued',
  'running',
  'grounded',
  'partial',
  'failed',
] as const;
export type ResearchRunStatus = (typeof RESEARCH_RUN_STATUSES)[number];

/** The sections a research base is assembled into (PRD §6.4). */
export const RESEARCH_SECTIONS = [
  'snapshot',
  'financials',
  'products',
  'leadership',
  'news',
  'culture',
  'competitors',
] as const;
export type ResearchSection = (typeof RESEARCH_SECTIONS)[number];
