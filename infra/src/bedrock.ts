/**
 * Bedrock model-invocation access + cost governance (CE-02-05, PRD §6.4/§9).
 *
 * Least-privilege: only `InvokeModel` / `InvokeModelWithResponseStream`, scoped to
 * the single configured foundation model ARN. Attached to the research function via
 * its `permissions`. Per-call logging + a cost/usage alarm are added in
 * `observability.ts`; the per-run token budget is enforced in app/service code.
 */

import { BEDROCK, REGION } from './config.js';

/** Permission statements granting scoped Bedrock access for the research pipeline. */
export function bedrockPermissions(): Array<{ actions: string[]; resources: string[] }> {
  // Region-scoped, account-agnostic foundation-model ARN.
  const modelArn = `arn:aws:bedrock:${REGION}::foundation-model/${BEDROCK.modelId}`;
  return [
    {
      actions: ['bedrock:InvokeModel', 'bedrock:InvokeModelWithResponseStream'],
      resources: [modelArn],
    },
  ];
}
