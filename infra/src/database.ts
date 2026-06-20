/**
 * Aurora Serverless v2 (PostgreSQL) — the system of record (CE-02-02, PRD §7/§8).
 *
 * Multi-tenant via row-level `agency_id` (enforced in app code, not here). PITR +
 * automated backups noted below. `sst.aws.Aurora` exposes a typed link whose
 * properties (host, port, database, user, password) the app/research functions
 * consume to assemble `DATABASE_URL` — no hand-copied connection strings.
 */

import { auroraScaling, isProd, isPermanent } from './config.js';

export function createDatabase(vpc: sst.aws.Vpc): sst.aws.Aurora {
  const scaling = auroraScaling();

  return new sst.aws.Aurora('Database', {
    engine: 'postgres',
    // 15.x is the current Serverless v2 baseline; pgvector is available if OD-4
    // (semantic retrieval) is later enabled — add the extension via migration.
    version: '15.5',
    vpc,
    // ACU floor/ceiling per stage (see config.auroraScaling). min 0 = scale-to-zero
    // on idle stages for cost (PRD §9); prod floor stays off zero for p95 latency.
    scaling,
    // Multi-tenant single logical database; tenancy is row-level (PRD §6.2/§8).
    database: 'candidate_edge',
    // Point-in-time recovery + retained automated backups (go-live checklist §12,
    // NFR reliability §9). Longer window on prod for forensics/compliance.
    // FOLLOWUP: confirm exact backup-retention prop name/shape against the pinned
    // sst version; intent = PITR on, retention 14d prod / 7d staging / 1d dev.
    transform: {
      cluster: (args: Record<string, unknown>) => {
        args.backupRetentionPeriod = isProd($app.stage) ? 14 : isPermanent($app.stage) ? 7 : 1;
        args.deletionProtection = isProd($app.stage);
        args.storageEncrypted = true; // KMS at rest (NFR security §9).
        args.tags = { app: 'candidate-edge', stage: $app.stage };
      },
    },
  });
}

/**
 * Migrations + seed (CE-02-02 AC). The PRD allows Prisma or Alembic; the research
 * service is Python/FastAPI, so the schema home is a decision for the data agent.
 *
 * FOLLOWUP — not yet wired:
 *  - Add a migration runner. Two viable shapes once the tool is chosen:
 *      a) `sst.aws.Function` "Migrator" linked to `Database`, invoked post-deploy
 *         (e.g. via `dev`/CI step) running `prisma migrate deploy` or `alembic upgrade head`.
 *      b) An SST `Script`-style component that runs the migration on each deploy.
 *  - Add a `seed` invocation for non-prod stages only (idempotent fixtures).
 * Until the migration tool lands, schema changes are applied manually against the
 * `DATABASE_URL` link — documented in infra/README.md.
 */
