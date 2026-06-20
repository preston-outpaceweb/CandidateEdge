import { base } from '@candidate-edge/eslint-config';

/**
 * Root ESLint config. Member packages each ship their own flat config that
 * imports the shared base; this root config covers ad-hoc root-level linting.
 */
export default base;
