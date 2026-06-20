import { z } from 'zod';

/**
 * Deployment stages. `local` is the developer machine; the rest map to AWS
 * environments provisioned by `infra/` (see ADR-0003).
 */
export const STAGES = ['local', 'dev', 'staging', 'prod'] as const;
export type Stage = (typeof STAGES)[number];

/**
 * The runtime configuration schema.
 *
 * Principles:
 * - One schema, validated at the edge of the process. Nothing reads `process.env`
 *   directly elsewhere.
 * - Secrets are referenced by name (`*_KEY`, `DATABASE_URL`, ...). In `local` they
 *   come from `.env`; in deployed stages they are injected from AWS Secrets Manager.
 * - Optional in `local`, so a fresh checkout boots without every secret present.
 */
export const envSchema = z.object({
  CE_STAGE: z.enum(STAGES).default('local'),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  AWS_REGION: z.string().min(1).default('us-east-1'),

  // Data layer
  DATABASE_URL: z.string().min(1).optional(),

  // Identity
  COGNITO_USER_POOL_ID: z.string().min(1).optional(),
  COGNITO_CLIENT_ID: z.string().min(1).optional(),

  // Research / grounding
  SERPER_API_KEY: z.string().min(1).optional(),
  SEC_USER_AGENT: z.string().min(1).default('CandidateEdge Research support@candidateedge.example'),
  BEDROCK_MODEL_ID: z.string().min(1).default('anthropic.claude-3-5-sonnet-20241022-v2:0'),
  // Hard cost guardrail: max model tokens budgeted per research run (PRD §6.4, §9).
  BEDROCK_MAX_TOKENS_PER_RUN: z.coerce.number().int().positive().default(200_000),
  SERPER_MAX_QUERIES_PER_RUN: z.coerce.number().int().positive().default(40),

  // Service wiring (populated post-deploy)
  API_URL: z.string().url().optional(),
  WS_ENDPOINT: z.string().url().optional(),
});

export type Config = z.infer<typeof envSchema>;

/** Keys whose values must never be logged or serialized in plaintext. */
export const SECRET_KEYS = ['DATABASE_URL', 'SERPER_API_KEY'] as const satisfies ReadonlyArray<
  keyof Config
>;

/** Thrown when the environment fails validation. Messages never include secret values. */
export class ConfigError extends Error {
  constructor(public readonly issues: string[]) {
    super(`Invalid Candidate Edge configuration:\n${issues.map((i) => `  - ${i}`).join('\n')}`);
    this.name = 'ConfigError';
  }
}

/**
 * Parse and validate configuration from a source (defaults to `process.env`).
 * Throws {@link ConfigError} aggregating all problems — fail fast at boot.
 */
export function loadConfig(source: Record<string, string | undefined> = process.env): Config {
  const result = envSchema.safeParse(source);
  if (!result.success) {
    const issues = result.error.issues.map((issue) => {
      const path = issue.path.join('.') || '(root)';
      return `${path}: ${issue.message}`;
    });
    throw new ConfigError(issues);
  }
  return result.data;
}

/**
 * A copy of the config safe to log: secret values are masked. Use everywhere a
 * config object might reach logs, telemetry, or error reports.
 */
export function redact(config: Config): Config {
  const masked: Config = { ...config };
  for (const key of SECRET_KEYS) {
    if (masked[key] !== undefined) {
      (masked as Record<string, unknown>)[key] = '***redacted***';
    }
  }
  return masked;
}

/** True for deployed (non-local) stages. */
export function isDeployed(config: Config): boolean {
  return config.CE_STAGE !== 'local';
}
