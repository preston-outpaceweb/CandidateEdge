'use client';

import { useTheme } from './ThemeProvider.js';
import styles from './ThemeToggle.module.css';

/**
 * Theme toggle button — a half-filled circle swatch + the *target* theme label
 * ("Light" while dark, "Dark" while light), matching the handoff rail control.
 */
export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const nextLabel = theme === 'dark' ? 'Light' : 'Dark';

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggle}
      aria-label={`Switch to ${nextLabel.toLowerCase()} theme`}
    >
      <span className={styles.swatch} aria-hidden="true" />
      <span>{nextLabel}</span>
    </button>
  );
}
