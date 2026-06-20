/**
 * @candidate-edge/config
 *
 * The one place runtime configuration is read and validated. Import `loadConfig`
 * at process boot; never touch `process.env` directly elsewhere.
 */
export * from './env.js';
