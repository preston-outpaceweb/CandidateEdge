/**
 * @candidate-edge/ui
 *
 * The Candidate Edge React design system: theme provider, brand wordmark, the
 * signature trust components, and the persistent left rail. All theming flows
 * through `@candidate-edge/tokens` (CSS variables) — components never hard-code color.
 */

// Theme
export { ThemeProvider, useTheme } from './theme/ThemeProvider.js';
export { ThemeStyle } from './theme/ThemeStyle.js';
export { ThemeInitScript } from './theme/ThemeInitScript.js';
export { ThemeToggle } from './theme/ThemeToggle.js';

// Brand
export { Wordmark, type WordmarkSize } from './brand/Wordmark.js';

// Trust components (the visible moat)
export { CitationChip, type CitationChipProps, type CitationSource } from './trust/CitationChip.js';
export { SourceDot } from './trust/SourceDot.js';
export { StatusPill } from './trust/StatusPill.js';
export { EstimateTag } from './trust/EstimateTag.js';
export { UnverifiedText } from './trust/UnverifiedText.js';
export { WontGuessCallout } from './trust/WontGuessCallout.js';
export { AskInRoomFooter, type AskQuestion } from './trust/AskInRoomFooter.js';

// Navigation shell
export {
  LeftRail,
  type LeftRailProps,
  type RailGroup,
  type RailNavItem,
} from './rail/LeftRail.js';
