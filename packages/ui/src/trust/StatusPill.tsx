import { STATUS_PILL, type StatusPillKind } from '@candidate-edge/tokens';

import { tokenColor } from '../internal/color.js';
import styles from './trust.module.css';

/** Status pill (mono): READY/GROUNDED/BRIEF READY (emerald), RESEARCHING (accent), EXPORTED (violet). */
export function StatusPill({ kind }: { kind: StatusPillKind }) {
  const spec = STATUS_PILL[kind];
  return (
    <span className={styles.statusPill} style={{ color: tokenColor(spec.color) }}>
      <span className={styles.glyph} aria-hidden="true">
        {spec.glyph}
      </span>
      {spec.label}
    </span>
  );
}
