import styles from './trust.module.css';

/** Labels a value as an estimate (accent "EST") or unverified (rose "⚑ UNVERIFIED"). */
export function EstimateTag({ variant }: { variant: 'estimate' | 'unverified' }) {
  const isEstimate = variant === 'estimate';
  const className = `${styles.estimateTag} ${isEstimate ? styles.estimateEstimate : styles.estimateUnverified}`;
  return <span className={className}>{isEstimate ? 'EST' : '⚑ UNVERIFIED'}</span>;
}
