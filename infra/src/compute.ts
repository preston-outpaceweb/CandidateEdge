/**
 * Compute + API surface (CE-02-04, OD-2, PRD §7).
 *
 * - The Python research service runs as a Lambda (Mangum-wrapped FastAPI).
 * - A REST API (API Gateway v2) fronts CRUD/health.
 * - A WebSocket API streams the research run (live "reading…" log) to the client.
 * - A Step Functions Standard state machine orchestrates the long research pipeline
 *   (resolve → discover → fetch(Map) → extract → assemble) with Catch → thin-data
 *   fallback. Large payloads pass by S3 reference, not inline (256 KB state limit).
 */

import { BEDROCK, logRetention, SERPER_MAX_QUERIES_PER_RUN } from './config.js';
import { bedrockPermissions } from './bedrock.js';

export interface ComputeDeps {
  database: sst.aws.Aurora;
  documents: sst.aws.Bucket;
  eventBus: sst.aws.Bus;
  links: unknown[];
}

export interface Compute {
  researchFn: sst.aws.Function;
  api: sst.aws.ApiGatewayV2;
  ws: sst.aws.ApiGatewayWebSocket;
}

export function createCompute(deps: ComputeDeps): Compute {
  // --- Python research Lambda (the Bedrock grounding pipeline entrypoint) ---
  const researchFn = new sst.aws.Function('Research', {
    runtime: 'python3.12',
    // Mangum adapter exported as `handler` (services/research handler.py).
    handler: '../services/research/src/candidate_edge_research/handler.handler',
    timeout: '5 minutes', // individual steps stay well under the 15-min Lambda cap (OD-2).
    memory: '1024 MB',
    link: [deps.database, deps.documents, deps.eventBus, ...deps.links],
    permissions: bedrockPermissions(),
    environment: {
      CE_STAGE: $app.stage,
      BEDROCK_MODEL_ID: BEDROCK.modelId,
      BEDROCK_MAX_TOKENS_PER_RUN: String(BEDROCK.maxTokensPerRun),
      SERPER_MAX_QUERIES_PER_RUN: String(SERPER_MAX_QUERIES_PER_RUN),
    },
    transform: {
      function: (args: Record<string, unknown>) => {
        args.tracingConfig = { mode: 'Active' }; // X-Ray (CE-02-06).
        args.tags = { app: 'candidate-edge', stage: $app.stage };
      },
      logGroup: (args: Record<string, unknown>) => {
        args.retentionInDays = retentionDays();
      },
    },
  });

  // --- REST API ---
  const api = new sst.aws.ApiGatewayV2('Api', {
    transform: {
      route: {
        handler: (args: Record<string, unknown>) => {
          args.tags = { app: 'candidate-edge', stage: $app.stage };
        },
      },
    },
  });
  api.route('GET /health', researchFn.arn);
  // FOLLOWUP: app CRUD routes are served by the Next.js Route Handlers (web.ts);
  // this API hosts the Python service surface + the research stream control plane.

  // --- WebSocket API (research run streaming) ---
  const ws = new sst.aws.ApiGatewayWebSocket('Ws');
  ws.route('$connect', researchFn.arn);
  ws.route('$disconnect', researchFn.arn);
  ws.route('stream', researchFn.arn);

  // --- Step Functions: the research pipeline (Standard workflow) ---
  // Authored as a raw provider resource — the intent is documented; precise ASL is
  // finalized in S2 (EP-06) when the per-step Lambdas exist.
  new aws.sfn.StateMachine('ResearchPipeline', {
    // FOLLOWUP (EP-06 / OD-2): replace with the real ASL —
    //   ResolveCompany → DiscoverSources → FetchSources(Map, maxConcurrency) →
    //   ExtractClaims(citation gate) → Assemble. Each state Catch → ThinData.
    definition: $util.jsonStringify({
      Comment: 'Candidate Edge research pipeline (scaffold — see EP-06).',
      StartAt: 'Placeholder',
      States: {
        Placeholder: { Type: 'Pass', End: true },
      },
    }),
    roleArn: pipelineRoleArn(),
    tags: { app: 'candidate-edge', stage: $app.stage },
  });

  return { researchFn, api, ws };
}

/** Numeric retention days derived from the stage policy (CloudWatch wants a number). */
function retentionDays(): number {
  switch (logRetention()) {
    case '1 year':
      return 365;
    case '3 months':
      return 90;
    default:
      return 30;
  }
}

/**
 * IAM role for the state machine. FOLLOWUP: scope to lambda:InvokeFunction on the
 * pipeline's step functions only; created here as a placeholder so the resource graph
 * is complete.
 */
function pipelineRoleArn(): unknown {
  const role = new aws.iam.Role('ResearchPipelineRole', {
    assumeRolePolicy: JSON.stringify({
      Version: '2012-10-17',
      Statement: [
        {
          Effect: 'Allow',
          Principal: { Service: 'states.amazonaws.com' },
          Action: 'sts:AssumeRole',
        },
      ],
    }),
    tags: { app: 'candidate-edge', stage: $app.stage },
  });
  return role.arn;
}
