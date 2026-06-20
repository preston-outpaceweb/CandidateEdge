/**
 * Baseline observability (CE-02-06, PRD §9).
 *
 * CloudWatch alarms for the signals that matter on day one: API 5xx, Lambda errors,
 * and — critically — citation-gate violations (a custom metric the app emits when a
 * fact would render without a bound source; see ADR-0004). X-Ray tracing is enabled
 * on functions at creation (`tracingConfig` in compute.ts). Dashboards + on-call
 * runbooks are S7 (EP-14 CE-14-04).
 */

import { isPermanent, name } from './config.js';

export interface ObservabilityDeps {
  researchFn: sst.aws.Function;
}

export function createObservability(deps: ObservabilityDeps): void {
  // Only alarm permanent stages (dev/PR previews would be noisy + costly).
  if (!isPermanent($app.stage)) return;

  // Lambda errors on the research pipeline.
  new aws.cloudwatch.MetricAlarm(name('research-errors'), {
    comparisonOperator: 'GreaterThanThreshold',
    evaluationPeriods: 1,
    metricName: 'Errors',
    namespace: 'AWS/Lambda',
    period: 300,
    statistic: 'Sum',
    threshold: 1,
    dimensions: { FunctionName: deps.researchFn.name },
    alarmDescription: 'Research Lambda is erroring (PRD §9 reliability).',
    tags: { app: 'candidate-edge', stage: $app.stage },
  });

  // Citation-gate violations — should always be ZERO. Any breach is a moat failure.
  new aws.cloudwatch.MetricAlarm(name('citation-gate-violations'), {
    comparisonOperator: 'GreaterThanThreshold',
    evaluationPeriods: 1,
    metricName: 'CitationGateViolations',
    namespace: 'CandidateEdge',
    period: 300,
    statistic: 'Sum',
    threshold: 0,
    treatMissingData: 'notBreaching',
    alarmDescription: 'A fact reached a render/persist boundary without a bound source (ADR-0004).',
    tags: { app: 'candidate-edge', stage: $app.stage },
  });

  // FOLLOWUP (CE-14-04): 5xx on the CDN/API, research-run failure rate, Bedrock
  // cost/usage, and Stripe webhook failures; route alarms to an SNS on-call topic.
}
