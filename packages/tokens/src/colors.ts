/**
 * Color tokens — the two-theme system (dark is the default).
 *
 * Values are lifted verbatim from the design handoff (`design_handoff_candidate_edge/README.md`).
 * These are the *only* place raw color values live; everything downstream consumes
 * the generated CSS custom properties (see `css.ts`).
 */

export const THEME_NAMES = ['dark', 'light'] as const;
export type ThemeName = (typeof THEME_NAMES)[number];

/** The default theme when no preference is stored. */
export const DEFAULT_THEME: ThemeName = 'dark';

/** localStorage key for the persisted theme preference (unified per PRD §6.1). */
export const THEME_STORAGE_KEY = 'ce-theme';

/**
 * Neutral surface + text tokens. Order matters: it is the canonical render order
 * for the generated CSS and for documentation.
 */
export const NEUTRAL_TOKENS = [
  'bg',
  'surface',
  'raised',
  'line',
  'line-2',
  'fg',
  'fg-strong',
  'muted',
  'faint',
] as const;

/**
 * Semantic accent tokens — meaning-bearing. Do not recolor arbitrarily; each maps
 * to a product meaning (see `semantics.ts`).
 */
export const ACCENT_TOKENS = [
  'accent',
  'accent-dim',
  'accent-line',
  'emerald',
  'emerald-dim',
  'sky',
  'sky-dim',
  'violet',
  'violet-dim',
  'rose',
  'rose-dim',
] as const;

export const COLOR_TOKENS = [...NEUTRAL_TOKENS, ...ACCENT_TOKENS] as const;
export type ColorToken = (typeof COLOR_TOKENS)[number];

/** Color value per token, for both themes. */
export const themes: Readonly<Record<ThemeName, Readonly<Record<ColorToken, string>>>> = {
  dark: {
    bg: '#14130e',
    surface: '#1b1a13',
    raised: '#211f17',
    line: 'rgba(255,255,255,.08)',
    'line-2': 'rgba(255,255,255,.13)',
    fg: '#ece8da',
    'fg-strong': '#f7f4e8',
    muted: '#9d9b88',
    faint: '#73715e',
    accent: '#e0a85c',
    'accent-dim': 'rgba(224,168,92,.15)',
    'accent-line': 'rgba(224,168,92,.42)',
    emerald: '#7ec48d',
    'emerald-dim': 'rgba(126,196,141,.14)',
    sky: '#74b6da',
    'sky-dim': 'rgba(116,182,218,.14)',
    violet: '#ad96e4',
    'violet-dim': 'rgba(173,150,228,.16)',
    rose: '#e28a7e',
    'rose-dim': 'rgba(226,138,126,.15)',
  },
  light: {
    bg: '#f7f4ec',
    surface: '#f1ede2',
    raised: '#ffffff',
    line: '#e7e0d1',
    'line-2': '#d9d0bc',
    fg: '#2c281f',
    'fg-strong': '#16130c',
    muted: '#7c7666',
    faint: '#a59e8b',
    accent: '#b06f2a',
    'accent-dim': 'rgba(176,111,42,.12)',
    'accent-line': 'rgba(176,111,42,.38)',
    emerald: '#3f8b56',
    'emerald-dim': 'rgba(63,139,86,.12)',
    sky: '#2f7da6',
    'sky-dim': 'rgba(47,125,166,.12)',
    violet: '#6d54b0',
    'violet-dim': 'rgba(109,84,176,.12)',
    rose: '#b6503f',
    'rose-dim': 'rgba(182,80,63,.12)',
  },
} as const;
