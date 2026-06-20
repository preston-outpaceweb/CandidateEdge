/**
 * CSS generation — turns the typed tokens into the runtime CSS custom-property
 * system. The web app injects `themeCss` once in the document head (SSR-safe, no
 * FOUC), then everything themes via `var(--token)` and a `data-theme` attribute.
 */

import { COLOR_TOKENS, type ColorToken, type ThemeName, themes } from './colors.js';
import { FONT_FAMILY } from './typography.js';
import { LAYOUT, MOTION, RADIUS, SHADOW } from './primitives.js';

/** CSS custom-property name for a color token, e.g. `--bg`. */
export function cssVarName(token: ColorToken): `--${ColorToken}` {
  return `--${token}`;
}

/** A `var(--token)` reference, with an optional fallback. */
export function cssVar(token: ColorToken, fallback?: string): string {
  return fallback ? `var(--${token}, ${fallback})` : `var(--${token})`;
}

function colorBlock(theme: ThemeName): string {
  return COLOR_TOKENS.map((t) => `  --${t}: ${themes[theme][t]};`).join('\n');
}

/** Theme-independent primitives emitted once under `:root`. */
function staticBlock(): string {
  const lines = [
    `  --font-sans: ${FONT_FAMILY.sans};`,
    `  --font-mono: ${FONT_FAMILY.mono};`,
    `  --radius-card: ${RADIUS.card};`,
    `  --radius-tile: ${RADIUS.tile};`,
    `  --radius-chip: ${RADIUS.chip};`,
    `  --radius-pill: ${RADIUS.pill};`,
    `  --shadow-raised: ${SHADOW.raised};`,
    `  --shadow-modal: ${SHADOW.modal};`,
    `  --rail-width: ${LAYOUT.railWidth};`,
    `  --content-max: ${LAYOUT.contentMaxWidth};`,
    `  --reading-measure: ${LAYOUT.readingMeasure};`,
    `  --transition-theme: ${MOTION.themeTransition};`,
  ];
  return lines.join('\n');
}

/**
 * The full theme stylesheet. Dark is the default (on `:root`), with `light`
 * overriding via `[data-theme='light']`. An explicit `[data-theme='dark']` block
 * lets the attribute be set unconditionally without losing the defaults.
 */
export function generateThemeCss(): string {
  return [
    `:root {`,
    colorBlock('dark'),
    ``,
    staticBlock(),
    `}`,
    ``,
    `[data-theme='dark'] {`,
    colorBlock('dark'),
    `}`,
    ``,
    `[data-theme='light'] {`,
    colorBlock('light'),
    `}`,
    ``,
  ].join('\n');
}

/** Precomputed stylesheet — import and inject directly. */
export const themeCss: string = generateThemeCss();
