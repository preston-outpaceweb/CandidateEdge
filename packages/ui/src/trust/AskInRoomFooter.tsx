import { CitationChip } from './CitationChip.js';
import styles from './trust.module.css';

export interface AskQuestion {
  text: string;
  /** Optional citation number tying the question to a grounded fact. */
  citationIndex?: number;
}

/**
 * The "Ask in the room" footer — the secondary signature element. Closes a section
 * or slide with 1–2 grounded questions to ask the interviewer. Presenter-facing.
 */
export function AskInRoomFooter({ questions }: { questions: AskQuestion[] }) {
  return (
    <div className={styles.askFooter}>
      <span className={styles.eyebrow}>Ask in the room</span>
      <ul>
        {questions.map((q, i) => (
          <li key={`${i}-${q.text}`}>
            {q.text}
            {q.citationIndex !== undefined ? <CitationChip index={q.citationIndex} /> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
