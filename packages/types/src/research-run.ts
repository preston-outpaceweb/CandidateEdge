import { z } from 'zod';

import { researchRunId, workspaceId } from './ids.js';
import { RESEARCH_RUN_STATUSES, RESEARCH_SECTIONS } from './enums.js';

/** Per-section progress emitted over the streaming run screen (PRD §6.3). */
export const sectionProgressSchema = z.object({
  section: z.enum(RESEARCH_SECTIONS),
  status: z.enum(['pending', 'reading', 'done', 'thin']),
  sourceCount: z.number().int().nonnegative().default(0),
});
export type SectionProgress = z.infer<typeof sectionProgressSchema>;

/** A grounded research run orchestrated by Step Functions (OD-2). */
export const researchRunSchema = z.object({
  id: researchRunId,
  workspaceId,
  status: z.enum(RESEARCH_RUN_STATUSES),
  sections: z.array(sectionProgressSchema).default([]),
  sourceCount: z.number().int().nonnegative().default(0),
  startedAt: z.string().datetime().optional(),
  finishedAt: z.string().datetime().optional(),
});

export type ResearchRun = z.infer<typeof researchRunSchema>;
