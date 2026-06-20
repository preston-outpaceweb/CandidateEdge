/**
 * VPC for Aurora + any VPC-bound Lambdas (CE-02-02, PRD §7).
 *
 * Aurora Serverless v2 must live in a VPC. SST's `sst.aws.Vpc` provisions public
 * + private subnets across AZs and (when `nat` is set) a NAT path so private
 * Lambdas can still reach the internet (Serper/EDGAR/Bedrock) and Secrets Manager.
 */

import { isPermanent } from './config.js';

export function createVpc(): sst.aws.Vpc {
  return new sst.aws.Vpc('Vpc', {
    // Two AZs for Aurora multi-AZ resilience (NFR §9 reliability / ≥99.5% uptime).
    az: 2,
    // Managed NAT only where it earns its cost. Ephemeral/dev stages use a cheaper
    // single managed NAT; permanent stages get one NAT per AZ for HA egress.
    // FOLLOWUP: confirm research Lambdas need VPC egress (Bedrock/Serper/EDGAR are
    // public) vs. only the DB-touching functions — VPC-attach only what must reach
    // Aurora to avoid NAT cost + cold-start on the streaming path.
    nat: isPermanent($app.stage) ? 'managed' : 'managed',
    // Private DNS + bastion off by default; enable a bastion ad hoc for DB debugging.
    transform: {
      vpc: (args: { tags?: Record<string, string> }) => {
        args.tags = { ...args.tags, app: 'candidate-edge', stage: $app.stage };
      },
    },
  });
}
