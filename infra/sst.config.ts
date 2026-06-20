/**
 * Candidate Edge — SST v3 (ion) infrastructure entrypoint (ADR-0003, PRD §7).
 *
 * AUTHORED, NOT DEPLOYED this sprint. A live deploy needs AWS credentials and
 * incurs cost — it is a separate, explicitly-gated step (see infra/README.md).
 */

import { REGION } from './src/config.js';
import { createSecrets } from './src/secrets.js';
import { createVpc } from './src/network.js';
import { createDatabase } from './src/database.js';
import { createBuckets } from './src/storage.js';
import { createIdentity } from './src/identity.js';
import { createEventBus } from './src/events.js';
import { createCompute } from './src/compute.js';
import { createWeb } from './src/web.js';
import { createObservability } from './src/observability.js';

export default $config({
  app(input) {
    const isProd = input.stage === 'prod';
    return {
      name: 'candidate-edge',
      // Permanent stages retain resources on `sst remove`; ephemeral ones tear down.
      removal: isProd ? 'retain' : 'remove',
      protect: isProd,
      home: 'aws',
      providers: { aws: { region: REGION } },
    };
  },

  async run() {
    // Secrets first — everything else links what it needs (never hard-coded).
    const secrets = createSecrets();
    const secretLinks = [
      secrets.serperApiKey,
      secrets.stripeSecretKey,
      secrets.stripeWebhookSecret,
      secrets.secUserAgent,
    ];

    // Data + identity + messaging.
    const vpc = createVpc();
    const database = createDatabase(vpc);
    const { documents } = createBuckets();
    const identity = createIdentity();
    const eventBus = createEventBus();

    // Compute: research Lambda + REST + WebSocket + Step Functions.
    const compute = createCompute({
      database,
      documents,
      eventBus,
      links: [...secretLinks, identity.userPool],
    });

    // Alarms (permanent stages only).
    createObservability({ researchFn: compute.researchFn });

    // The Next.js app + landings on CloudFront/WAF, linked to everything it calls.
    const web = createWeb({
      links: [
        database,
        documents,
        identity.userPool,
        eventBus,
        compute.api,
        compute.ws,
        ...secretLinks,
      ],
      apiUrl: compute.api.url,
      wsEndpoint: compute.ws.url,
    });

    return {
      web: web.url,
      api: compute.api.url,
      ws: compute.ws.url,
      userPool: identity.userPool.id,
    };
  },
});
