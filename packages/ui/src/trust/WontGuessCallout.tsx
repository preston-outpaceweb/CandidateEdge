import { type ReactNode } from 'react';

import styles from './trust.module.css';

/** Accent-tinted callout — surfaces "we won't guess" as a feature, not an apology. */
export function WontGuessCallout({ children }: { children: ReactNode }) {
  return (
    <aside className={styles.wontGuess}>
      <span className={styles.eyebrow}>Candidate Edge won&rsquo;t guess</span>
      {children}
    </aside>
  );
}
