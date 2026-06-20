/**
 * @candidate-edge/types
 *
 * The shared domain contract: zod schemas (runtime validation) + inferred TS types
 * (compile-time safety), one source of truth across web, API, and infra. Python
 * services consume the JSON Schema emitted by `pnpm --filter @candidate-edge/types gen:schema`.
 *
 * Home of the CITATION GATE — see `fact.ts` (type half) and `citation-gate.ts`
 * (runtime half).
 */

export * from './ids.js';
export * from './enums.js';
export * from './company.js';
export * from './source.js';
export * from './fact.js';
export * from './workspace.js';
export * from './research-run.js';
export * from './citation-gate.js';
export * from './rbac.js';
