/**
 * Cognito identity (PRD §6.2, EP-04).
 *
 * Agency = tenant (an `agency_id` claim is added at token issuance). Cognito groups
 * map to the four app roles; RBAC capability checks live in `@candidate-edge/types`
 * (`can(role, capability)`). Candidate access is via passwordless magic-link invites
 * (EP-04 CE-04-03) — wired with a custom-auth Lambda trigger in S1.
 */

import { ROLE_GROUPS } from './config.js';

export interface Identity {
  userPool: sst.aws.CognitoUserPool;
  webClientId: unknown;
}

export function createIdentity(): Identity {
  const userPool = new sst.aws.CognitoUserPool('Users', {
    // Email is the username; agencies invite recruiters, recruiters invite candidates.
    usernames: ['email'],
    transform: {
      userPool: (args: Record<string, unknown>) => {
        args.tags = { app: 'candidate-edge', stage: $app.stage };
      },
    },
  });

  // A group per role (PRD §4). Group membership → role → capability matrix.
  for (const group of ROLE_GROUPS) {
    new aws.cognito.UserGroup(`Group-${group}`, {
      userPoolId: userPool.id,
      name: group,
    });
  }

  // SPA client for the Next.js app (no secret; PKCE).
  const webClient = userPool.addClient('Web');

  // FOLLOWUP (CE-04-03): custom-auth triggers for passwordless magic-link invites
  // + a pre-token-generation trigger to inject the `agency_id` + role claims.

  return { userPool, webClientId: webClient.id };
}
