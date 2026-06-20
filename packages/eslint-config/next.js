// @ts-check
import globals from 'globals';
import { base } from './index.js';

/**
 * ESLint flat config for browser/React (Next.js) packages.
 *
 * Adds browser globals and relaxes `no-console` slightly for client code.
 * The web app composes this with `eslint-config-next` (via FlatCompat) for
 * Next-specific rules — kept out of this package to avoid a hard dependency
 * on the Next toolchain in non-web packages that still render React.
 *
 * @type {import("typescript-eslint").ConfigArray}
 */
export const next = [
  ...base,
  {
    name: 'candidate-edge/browser',
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      globals: { ...globals.browser },
    },
  },
];

export default next;
