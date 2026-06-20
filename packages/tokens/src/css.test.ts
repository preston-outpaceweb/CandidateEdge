import { describe, expect, it } from 'vitest';

import { COLOR_TOKENS, themes } from './colors.js';
import { cssVar, cssVarName, generateThemeCss, themeCss } from './css.js';

describe('css var helpers', () => {
  it('builds custom-property names', () => {
    expect(cssVarName('bg')).toBe('--bg');
    expect(cssVarName('accent-line')).toBe('--accent-line');
  });

  it('builds var() references with optional fallback', () => {
    expect(cssVar('accent')).toBe('var(--accent)');
    expect(cssVar('bg', '#000')).toBe('var(--bg, #000)');
  });
});

describe('generateThemeCss', () => {
  const css = generateThemeCss();

  it('is exported as a precomputed constant', () => {
    expect(themeCss).toBe(css);
  });

  it('puts dark defaults on :root and light under [data-theme="light"]', () => {
    expect(css).toMatch(/:root\s*\{/);
    expect(css).toContain("[data-theme='light']");
    expect(css).toContain("[data-theme='dark']");
  });

  it('emits every color token for both themes with the correct value', () => {
    for (const token of COLOR_TOKENS) {
      expect(css).toContain(`--${token}: ${themes.dark[token]};`);
      expect(css).toContain(`--${token}: ${themes.light[token]};`);
    }
  });

  it('emits the signature theme transition and layout primitives', () => {
    expect(css).toContain('--transition-theme: background .35s ease');
    expect(css).toContain('--rail-width: 266px');
    // Brief builder center floor must survive (PRD §6.7).
    expect(css).toContain('--font-sans:');
  });

  it('covers all 20 color tokens', () => {
    expect(COLOR_TOKENS).toHaveLength(20);
  });
});
