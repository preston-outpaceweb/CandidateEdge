import type { AgencyType, Role } from './enums.js';

/**
 * Capabilities and the RBAC matrix from PRD §4.1. This is the single source of
 * truth for "who can do what" — the auth middleware (EP-04) maps Cognito groups →
 * role and then calls {@link can}; the UI hides what the API will reject.
 */
export const CAPABILITIES = [
  'manage_agencies',
  'manage_firm_users',
  'manage_firm_branding_billing',
  'create_workspace',
  'run_research',
  'build_brief',
  'build_prep',
  'invite_candidate',
  'view_own_prep',
  'export',
  'view_audit_log',
] as const;
export type Capability = (typeof CAPABILITIES)[number];

/** role → set of capabilities. Mirror of the PRD permission matrix. */
const MATRIX: Readonly<Record<Role, ReadonlySet<Capability>>> = {
  platform_admin: new Set<Capability>(CAPABILITIES), // everything
  agency_admin: new Set<Capability>([
    'manage_firm_users',
    'manage_firm_branding_billing',
    'create_workspace',
    'run_research',
    'build_brief',
    'build_prep',
    'invite_candidate',
    'export',
    'view_audit_log',
  ]),
  recruiter: new Set<Capability>([
    'create_workspace',
    'run_research',
    'build_brief',
    'build_prep',
    'invite_candidate',
    'export',
  ]),
  candidate: new Set<Capability>(['view_own_prep', 'export']),
};

/** Whether `role` holds `capability`. Object-level scoping (own-firm, own-prep) is enforced separately. */
export function can(role: Role, capability: Capability): boolean {
  return MATRIX[role].has(capability);
}

/**
 * The conflict rule (PRD §4.1, EP-05 CE-05-04): Prepare is off-limits to in-house
 * /corporate TA (can't help a candidate out-prep your own panel). Attract is open
 * to everyone. Gated at the agency-type level, independent of role.
 */
export function canUsePrepare(agencyType: AgencyType): boolean {
  return agencyType !== 'in_house_ta';
}

/** Attract is available to every agency type. */
export function canUseAttract(_agencyType: AgencyType): boolean {
  return true;
}
