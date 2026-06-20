import { type ReactNode } from 'react';

import styles from './trust.module.css';

/** Wraps prose that could not be grounded — dotted rose underline + confirm-before-relying note. */
export function UnverifiedText({ children }: { children: ReactNode }) {
  return (
    <span className={styles.unverified} title="unverified — confirm before you rely on this">
      {children}
    </span>
  );
}
