import { SOURCE_TYPE_COLOR, type SourceType } from '@candidate-edge/tokens';

import { tokenColor } from '../internal/color.js';
import styles from './trust.module.css';

/** A 5px dot keyed to source type — used in source lists and the audit table. */
export function SourceDot({ type }: { type: SourceType }) {
  return (
    <span
      className={styles.sourceDot}
      style={{ backgroundColor: tokenColor(SOURCE_TYPE_COLOR[type]) }}
      aria-hidden="true"
    />
  );
}
