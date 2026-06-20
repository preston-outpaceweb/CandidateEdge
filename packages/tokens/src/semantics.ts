/**
 * Semantic vocabulary that binds product meaning to color tokens.
 *
 * `tokens` is a leaf package (depends on nothing), so these small unions live here
 * because their primary purpose is *visual treatment*. The domain layer
 * (`@candidate-edge/types`) imports `SourceType` / `FactStatus` from here, keeping a
 * single source of truth and a one-way dependency (types → tokens).
 */

import type { ColorToken } from './colors.js';

/** Where a cited fact came from. Drives the citation dot color in lists. */
export const SOURCE_TYPES = ['filing', 'news', 'company', 'web', 'estimate'] as const;
export type SourceType = (typeof SOURCE_TYPES)[number];

/** Source-type → dot color (handoff: sky=news, accent=company, violet=web, rose=estimate). */
export const SOURCE_TYPE_COLOR: Readonly<Record<SourceType, ColorToken>> = {
  filing: 'emerald', // SEC filings — authoritative / grounded
  news: 'sky',
  company: 'accent', // company-site / brand
  web: 'violet',
  estimate: 'rose',
} as const;

/** Grounding status of a fact. The citation gate forbids rendering anything ungrounded silently. */
export const FACT_STATUSES = ['grounded', 'estimate', 'unverified'] as const;
export type FactStatus = (typeof FACT_STATUSES)[number];

export const FACT_STATUS_COLOR: Readonly<Record<FactStatus, ColorToken>> = {
  grounded: 'emerald',
  estimate: 'accent',
  unverified: 'rose',
} as const;

/** Status pills (mono, pill radius). See handoff "Signature treatments". */
export const STATUS_PILLS = ['ready', 'grounded', 'briefReady', 'researching', 'exported'] as const;
export type StatusPillKind = (typeof STATUS_PILLS)[number];

export interface StatusPillSpec {
  readonly label: string;
  readonly glyph: string;
  readonly color: ColorToken;
}

export const STATUS_PILL: Readonly<Record<StatusPillKind, StatusPillSpec>> = {
  ready: { label: 'READY', glyph: '●', color: 'emerald' },
  grounded: { label: 'GROUNDED', glyph: '●', color: 'emerald' },
  briefReady: { label: 'BRIEF READY', glyph: '●', color: 'emerald' },
  researching: { label: 'RESEARCHING', glyph: '◐', color: 'accent' },
  exported: { label: 'EXPORTED', glyph: '↑', color: 'violet' },
} as const;
