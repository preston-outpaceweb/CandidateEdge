import { z } from 'zod';

import { companyId } from './ids.js';

/** Canonical company resolved from the New Prep / New Role front door (PRD §6.4). */
export const companySchema = z.object({
  id: companyId,
  name: z.string().min(1),
  /** Stock ticker, when public — drives EDGAR financial grounding. */
  ticker: z.string().min(1).optional(),
  /** Primary domain, used for site crawl + disambiguation. */
  domain: z.string().min(1).optional(),
  /** True when no public filings exist (estimates path). */
  isPrivate: z.boolean().default(false),
});

export type Company = z.infer<typeof companySchema>;
