import { cssVar, type ColorToken } from '@candidate-edge/tokens';

/** Convenience: a `var(--token)` string for a color token, used in inline styles. */
export function tokenColor(token: ColorToken): string {
  return cssVar(token);
}
