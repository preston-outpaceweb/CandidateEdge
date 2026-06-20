/**
 * Non-color primitive tokens: radius, spacing, shadow, layout, motion.
 * Theme-independent — emitted once under `:root` by `css.ts`.
 */

export const RADIUS = {
  card: '14px', // cards 12–16
  tile: '9px', // tiles/inputs 8–10
  chip: '6px', // small chips 5–7
  pill: '999px',
} as const;

export const SHADOW = {
  raised: '0 20px 50px rgba(0,0,0,.3)',
  modal: '0 40px 90px rgba(0,0,0,.5)',
} as const;

/** Layout constants from the handoff "Shell" + landing spec. */
export const LAYOUT = {
  railWidth: '266px',
  contentMaxWidth: '1200px', // landing
  readingMeasure: '70ch',
  /** Below this width the rail collapses to a drawer (PRD §6.1). */
  railDrawerBreakpoint: '1100px',
  /** Opportunity Brief builder grid — center keeps a hard 340px floor (PRD §6.7). */
  briefGridTemplate: 'minmax(0,212px) minmax(340px,1fr) minmax(0,300px)',
} as const;

export const MOTION = {
  /** The signature theme cross-fade (handoff: `.35s ease`). */
  themeTransition: 'background .35s ease, border-color .35s ease, color .35s ease',
} as const;
