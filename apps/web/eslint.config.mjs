import { next } from '@candidate-edge/eslint-config/next';

/**
 * Web lint config. Uses the shared React/Next flat base. (FOLLOWUP: compose
 * `eslint-config-next` via FlatCompat for Next-specific rules like no-img-element.)
 */
export default [...next, { ignores: ['.next/**', 'next-env.d.ts'] }];
