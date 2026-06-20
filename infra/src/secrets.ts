/**
 * Secrets via `sst.Secret` (CE-01-05 / PRD §9 + §6.4).
 *
 * Never hard-coded. Set per stage with `sst secret set <Name> <value> --stage <stage>`
 * (or `sst secret load .env`). Values resolve from AWS Secrets Manager / SSM at
 * deploy time and are `link()`-ed into the functions that need them — the function
 * receives the value via `Resource.<Name>.value`, no ARN copying.
 */

export interface Secrets {
  /** Serper.dev Google search/news discovery key (OD-3, PRD §6.4). */
  serperApiKey: sst.Secret;
  /** Stripe secret key — Checkout/Billing/webhooks (EP-11). */
  stripeSecretKey: sst.Secret;
  /** Stripe webhook signing secret — verifies inbound webhook authenticity (EP-11). */
  stripeWebhookSecret: sst.Secret;
  /** Descriptive SEC EDGAR User-Agent w/ contact email (required by EDGAR ToS, PRD §6.4). */
  secUserAgent: sst.Secret;
}

export function createSecrets(): Secrets {
  return {
    serperApiKey: new sst.Secret('SerperApiKey'),
    stripeSecretKey: new sst.Secret('StripeSecretKey'),
    stripeWebhookSecret: new sst.Secret('StripeWebhookSecret'),
    // A default keeps `sst dev` ergonomic; override per stage. EDGAR rejects
    // requests without a descriptive UA + contact email.
    secUserAgent: new sst.Secret('SecUserAgent', 'CandidateEdge Research your-email@example.com'),
  };
}
