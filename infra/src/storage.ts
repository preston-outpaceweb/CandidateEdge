/**
 * S3 storage (CE-02-03, PRD §7/§9).
 *
 * Private buckets for résumés (PII), generated exports (PDF/PPTX), and cached
 * source documents. Access is via CloudFront signed URLs — never public-read.
 * KMS encryption at rest; lifecycle expiry aligns with the PII retention window
 * (OD-7: default 12 months).
 */

export function createBuckets(): { documents: sst.aws.Bucket } {
  const documents = new sst.aws.Bucket('Documents', {
    // Private by default in SST; served through signed CloudFront URLs.
    transform: {
      bucket: (args: Record<string, unknown>) => {
        args.tags = { app: 'candidate-edge', stage: $app.stage };
      },
    },
    // CORS only for direct browser uploads of résumés (presigned PUT).
    cors: {
      allowMethods: ['GET', 'PUT'],
      allowOrigins: ['*'], // FOLLOWUP: scope to the deployed web origin per stage.
    },
  });

  // FOLLOWUP (CE-14-01): add lifecycle rules — expire cached sources sooner than
  // exports; expire résumés at the PII retention window (OD-7). Encryption is KMS
  // by default for SST buckets; confirm a CMK vs. SSE-S3 at first deploy.

  return { documents };
}
