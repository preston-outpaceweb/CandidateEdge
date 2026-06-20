import { describe, expect, it } from 'vitest';

import { can, canUseAttract, canUsePrepare } from './rbac.js';
import { AGENCY_TYPES } from './enums.js';

describe('RBAC matrix (PRD §4.1)', () => {
  it('only platform admin manages agencies', () => {
    expect(can('platform_admin', 'manage_agencies')).toBe(true);
    expect(can('agency_admin', 'manage_agencies')).toBe(false);
    expect(can('recruiter', 'manage_agencies')).toBe(false);
    expect(can('candidate', 'manage_agencies')).toBe(false);
  });

  it('recruiters can create workspaces and run research but not manage users', () => {
    expect(can('recruiter', 'create_workspace')).toBe(true);
    expect(can('recruiter', 'run_research')).toBe(true);
    expect(can('recruiter', 'manage_firm_users')).toBe(false);
  });

  it('candidates are confined to their own prep', () => {
    expect(can('candidate', 'view_own_prep')).toBe(true);
    expect(can('candidate', 'create_workspace')).toBe(false);
    expect(can('candidate', 'run_research')).toBe(false);
  });

  it('agency admins, not recruiters, view the audit log', () => {
    expect(can('agency_admin', 'view_audit_log')).toBe(true);
    expect(can('recruiter', 'view_audit_log')).toBe(false);
  });
});

describe('the conflict rule (in-house TA)', () => {
  it('blocks Prepare for in-house TA only', () => {
    expect(canUsePrepare('in_house_ta')).toBe(false);
    expect(canUsePrepare('exec_search')).toBe(true);
    expect(canUsePrepare('outplacement')).toBe(true);
    expect(canUsePrepare('contingency')).toBe(true);
  });

  it('allows Attract for every agency type', () => {
    for (const type of AGENCY_TYPES) {
      expect(canUseAttract(type)).toBe(true);
    }
  });
});
