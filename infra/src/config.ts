/**
 * Stage-aware naming, tagging, and tunables shared by every infra module.
 *
 * Implements CE-02-01 (reproducible dev/staging/prod stacks, tagged resources).
 * SST already namespaces logical resource names by app+stage, but we keep an
 * explicit prefix helper for the few raw `aws.*` provider resources (Step
 * Functions, alarms) that SST does not name for us, and a single `tags()` source
 * of truth for cost attribution.
 */

export const APP_NAME = 'candidate-edge';
export const REGION = 'us-east-1';

export type Stage = 'dev' | 'staging' | 'prod';

/**
 * Cognito groups, one per app role. Keep in sync with `ROLES` in
 * `@candidate-edge/types` (not imported here to keep infra decoupled from the
 * app's runtime contract). Asserted aligned by review.
 */
export const ROLE_GROUPS = ['platform_admin', 'agency_admin', 'recruiter', 'candidate'] as const;

/** Production-like stages get tighter retention/protection than ephemeral ones. */
export function isProd(stage: string): boolean {
  return stage === 'prod';
}

/** Production + staging are "permanent"; everything else is ephemeral (PR previews, personal). */
export function isPermanent(stage: string): boolean {
  return stage === 'prod' || stage === 'staging';
}

/** Prefix for raw provider resources so names are unique + greppable per stage. */
export function name(resource: string): string {
  return `${APP_NAME}-${$app.stage}-${resource}`;
}

/** Single source of truth for resource tags (cost attribution + ownership). */
export function tags(extra?: Record<string, string>): Record<string, string> {
  return {
    app: APP_NAME,
    stage: $app.stage,
    managedBy: 'sst',
    ...extra,
  };
}

/**
 * CloudWatch log retention (days) by stage. Prod keeps a long trail for incident
 * forensics + SOC2 posture (NFR §9); ephemeral stages keep just enough to debug.
 * (CE-02-06)
 */
export function logRetention(): '1 month' | '3 months' | '1 year' {
  if (isProd($app.stage)) return '1 year';
  if (isPermanent($app.stage)) return '3 months';
  return '1 month';
}

/**
 * Aurora Serverless v2 ACU sizing by stage (CE-02-02). Min can scale to a low
 * floor off-peak; prod floor is kept off zero to avoid cold-resume latency on the
 * p95 dossier path (NFR §9). FOLLOWUP: tune against real load before first deploy.
 */
export function auroraScaling(): { min: number; max: number } {
  if (isProd($app.stage)) return { min: 0.5, max: 8 };
  if (isPermanent($app.stage)) return { min: 0.5, max: 4 };
  return { min: 0, max: 2 };
}

/**
 * Bedrock model id + per-run cost guardrails (CE-02-05). Mirrors .env.example.
 * FOLLOWUP: the model must be explicitly enabled in the account/region before a
 * real invocation succeeds; bump to the newest available Claude on provisioning.
 */
export const BEDROCK = {
  modelId: 'anthropic.claude-3-5-sonnet-20241022-v2:0',
  /** Hard token budget per research run (PRD §9 cost; mirrors BEDROCK_MAX_TOKENS_PER_RUN). */
  maxTokensPerRun: 200_000,
} as const;

/** Serper.dev per-run query budget (OD-3 cost guard; mirrors SERPER_MAX_QUERIES_PER_RUN). */
export const SERPER_MAX_QUERIES_PER_RUN = 40;
