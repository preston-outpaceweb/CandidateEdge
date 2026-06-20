/**
 * Emit JSON Schema for the core domain entities. This is the language-neutral
 * contract the Python research service (`services/research`) validates against,
 * so the TS zod schemas remain the single source of truth (CE-01-04 AC).
 *
 * Run: `pnpm --filter @candidate-edge/types gen:schema`
 * CI re-runs this and fails if the committed output drifts.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { zodToJsonSchema } from 'zod-to-json-schema';

import {
  companySchema,
  factSchema,
  researchRunSchema,
  sourceSchema,
  workspaceSchema,
} from '../src/index.js';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, '..', 'schema');

const schemas = {
  Source: sourceSchema,
  Fact: factSchema,
  Company: companySchema,
  Workspace: workspaceSchema,
  ResearchRun: researchRunSchema,
} as const;

mkdirSync(outDir, { recursive: true });
for (const [name, schema] of Object.entries(schemas)) {
  const json = zodToJsonSchema(schema, { name, target: 'jsonSchema7' });
  writeFileSync(join(outDir, `${name}.json`), `${JSON.stringify(json, null, 2)}\n`);
}

process.stdout.write(`Wrote ${Object.keys(schemas).length} JSON schemas to ${outDir}\n`);
