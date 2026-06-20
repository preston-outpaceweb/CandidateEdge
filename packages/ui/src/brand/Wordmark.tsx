import styles from './Wordmark.module.css';

export type WordmarkSize = 'nav' | 'footer' | 'hero';

/**
 * The stacked text wordmark — "Candidate" (Plex Sans 500, `--fg`) over "Edge"
 * (Plex Sans 700, `--accent`), tight leading. No symbol.
 */
export function Wordmark({ size = 'nav' }: { size?: WordmarkSize }) {
  return (
    <span className={`${styles.wordmark} ${styles[size]}`} aria-label="Candidate Edge">
      <span className={styles.top} aria-hidden="true">
        Candidate
      </span>
      <span className={styles.bottom} aria-hidden="true">
        Edge
      </span>
    </span>
  );
}
