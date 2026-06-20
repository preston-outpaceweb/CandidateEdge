import { z } from 'zod';

/**
 * Branded entity identifiers. Branding is compile-time only (zod `.brand()`),
 * so a `UserId` can never be passed where an `AgencyId` is expected, even though
 * both are UUID strings at runtime.
 */

export const agencyId = z.string().uuid().brand<'AgencyId'>();
export type AgencyId = z.infer<typeof agencyId>;

export const userId = z.string().uuid().brand<'UserId'>();
export type UserId = z.infer<typeof userId>;

export const workspaceId = z.string().uuid().brand<'WorkspaceId'>();
export type WorkspaceId = z.infer<typeof workspaceId>;

export const companyId = z.string().uuid().brand<'CompanyId'>();
export type CompanyId = z.infer<typeof companyId>;

export const researchRunId = z.string().uuid().brand<'ResearchRunId'>();
export type ResearchRunId = z.infer<typeof researchRunId>;

export const sourceId = z.string().uuid().brand<'SourceId'>();
export type SourceId = z.infer<typeof sourceId>;

export const factId = z.string().uuid().brand<'FactId'>();
export type FactId = z.infer<typeof factId>;
