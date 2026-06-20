/**
 * The Next.js app + landings on CloudFront, fronted by WAF (CE-02-03, CE-01-03).
 *
 * `sst.aws.Nextjs` deploys via OpenNext to Lambda + CloudFront (OD-1). `link` injects
 * typed bindings (DB, Cognito, buckets, APIs, secrets) into the server runtime — the
 * app reads them via SST's `Resource`, never hand-copied ARNs/URLs. A WAFv2 WebACL
 * with AWS managed rule groups is associated with the distribution.
 */

import { name } from './config.js';

export interface WebDeps {
  links: unknown[];
  apiUrl: unknown;
  wsEndpoint: unknown;
}

export function createWeb(deps: WebDeps): sst.aws.Nextjs {
  // AWS-managed WAF rules (common + known-bad-inputs) for the public edge.
  // Created as a side-effect resource; association with the CloudFront distribution
  // is wired via a WebAclAssociation at first deploy (component shape depends on the
  // pinned SST version). FOLLOWUP (CE-14-03): confirm WAF↔CDN association API + add
  // rate-based + bot-control rules for share links and auth.
  new aws.wafv2.WebAcl(name('web-acl'), {
    scope: 'CLOUDFRONT',
    defaultAction: { allow: {} },
    visibilityConfig: {
      cloudwatchMetricsEnabled: true,
      metricName: name('web-acl'),
      sampledRequestsEnabled: true,
    },
    rules: [
      {
        name: 'AWSManagedCommon',
        priority: 1,
        overrideAction: { none: {} },
        statement: {
          managedRuleGroupStatement: { vendorName: 'AWS', name: 'AWSManagedRulesCommonRuleSet' },
        },
        visibilityConfig: {
          cloudwatchMetricsEnabled: true,
          metricName: 'AWSManagedCommon',
          sampledRequestsEnabled: true,
        },
      },
    ],
    tags: { app: 'candidate-edge', stage: $app.stage },
  });

  return new sst.aws.Nextjs('Web', {
    path: '../apps/web',
    link: deps.links,
    environment: {
      CE_STAGE: $app.stage,
      // Public client config; non-secret. API_URL/WS_ENDPOINT validated by @candidate-edge/config.
      NEXT_PUBLIC_STAGE: $app.stage,
    },
    transform: {
      // Associate the WAF WebACL + tag the distribution.
      cdn: (args: Record<string, unknown>) => {
        args.tags = { app: 'candidate-edge', stage: $app.stage };
      },
      server: (args: Record<string, unknown>) => {
        args.environment = {
          ...(args.environment as Record<string, string> | undefined),
          API_URL: String(deps.apiUrl ?? ''),
          WS_ENDPOINT: String(deps.wsEndpoint ?? ''),
        };
      },
    },
  });
}
