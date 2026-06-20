import { SOURCE_TYPE_COLOR, type SourceType } from '@candidate-edge/tokens';

import { tokenColor } from '../internal/color.js';
import styles from './trust.module.css';

export interface CitationSource {
  title: string;
  url: string;
  publisher?: string;
  retrievedAt?: string;
}

export interface CitationChipProps {
  /** The superscript citation number (1-based). */
  index: number;
  /** When present, the chip links to the source and shows it on hover. */
  source?: CitationSource;
  /** Colors the chip by source type; defaults to the brand accent. */
  sourceType?: SourceType;
}

/**
 * The signature trust element: a superscript citation number. Every rendered fact
 * carries one — the citation gate is a hard requirement of the data model.
 */
export function CitationChip({ index, source, sourceType }: CitationChipProps) {
  const color = sourceType ? tokenColor(SOURCE_TYPE_COLOR[sourceType]) : undefined;
  const style = color ? { color } : undefined;
  const title = source
    ? [source.title, source.publisher, source.retrievedAt].filter(Boolean).join(' · ')
    : undefined;

  if (source) {
    return (
      <a
        className={styles.citationChip}
        style={style}
        href={source.url}
        title={title}
        target="_blank"
        rel="noreferrer"
        aria-label={`Source ${index}${title ? `: ${title}` : ''}`}
      >
        {index}
      </a>
    );
  }

  return (
    <span className={styles.citationChip} style={style} title={title} aria-label={`Source ${index}`}>
      {index}
    </span>
  );
}
