/**
 * Typography tokens.
 *
 * IBM Plex Sans (UI + body) and IBM Plex Mono (labels, data, eyebrows, codes).
 * No serif. See design handoff "Typography".
 */

export const FONT_FAMILY = {
  sans: "'IBM Plex Sans', ui-sans-serif, system-ui, -apple-system, sans-serif",
  mono: "'IBM Plex Mono', ui-monospace, 'SF Mono', Menlo, monospace",
} as const;

export const FONT_WEIGHT = {
  light: 300,
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

/** Type scale in px (see handoff "Type scale"). */
export const FONT_SIZE = {
  label: '10px', // mono all-caps section labels (9.5–11)
  body: '15px', // 14–16
  cardTitle: '17px', // 16–19
  data: '22px', // mono stats/data (19–26)
  h2: '34px', // section h2 (34–38)
  hero: '56px', // hero (56–60)
} as const;

/** Letter-spacing for all-caps mono labels and tight sans headings. */
export const LETTER_SPACING = {
  label: '0.16em', // mono all-caps labels (.1em–.22em)
  heading: '-0.03em', // tight tracking on Plex Sans headings
} as const;

export const LINE_HEIGHT = {
  tight: 1.1,
  body: 1.6, // generous, ~70ch measure
  wordmark: 0.84, // stacked "Candidate" / "Edge" lockup
} as const;
