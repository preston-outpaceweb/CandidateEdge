import { randomUUID } from 'node:crypto';

import { describe, expect, it } from 'vitest';

import { applyCitationGate, CitationGateError, enforceCitationGate } from './citation-gate.js';
import { type Fact } from './fact.js';
import { type Source } from './source.js';

function makeSource(overrides: Partial<Source> = {}): Source {
  return {
    id: randomUUID(),
    workspaceId: randomUUID(),
    type: 'filing',
    url: 'https://www.sec.gov/cgi-bin/browse-edgar',
    title: 'FY2025 10-K',
    retrievedAt: '2026-06-20T00:00:00.000Z',
    ...overrides,
  } as Source;
}

function makeFact(sourceId: string, overrides: Partial<Fact> = {}): Fact {
  return {
    id: randomUUID(),
    workspaceId: randomUUID(),
    section: 'financials',
    text: 'Revenue grew 24% YoY.',
    status: 'grounded',
    sourceId,
    ...overrides,
  } as Fact;
}

describe('the citation gate', () => {
  it('keeps facts whose source exists', () => {
    const source = makeSource();
    const fact = makeFact(source.id);
    const { kept, dropped } = applyCitationGate([fact], [source]);
    expect(kept).toHaveLength(1);
    expect(dropped).toHaveLength(0);
  });

  it('drops (never silently loses) a fact whose source is unbound', () => {
    const source = makeSource();
    const orphan = makeFact(randomUUID()); // points at a source not in the set
    const { kept, dropped } = applyCitationGate([orphan], [source]);
    expect(kept).toHaveLength(0);
    expect(dropped).toHaveLength(1);
    expect(dropped[0]?.reason).toContain('unbound source');
  });

  it('drops malformed facts (missing required sourceId)', () => {
    const source = makeSource();
    const malformed = { id: randomUUID(), section: 'news', text: 'x', status: 'grounded' };
    const { kept, dropped } = applyCitationGate([malformed], [source]);
    expect(kept).toHaveLength(0);
    expect(dropped[0]?.reason).toContain('invalid fact');
  });

  it('strict enforcement throws when any fact is unbound', () => {
    const source = makeSource();
    const good = makeFact(source.id);
    const orphan = makeFact(randomUUID());
    expect(() => enforceCitationGate([good, orphan], [source])).toThrowError(CitationGateError);
  });

  it('strict enforcement returns all facts when every one is bound', () => {
    const a = makeSource();
    const b = makeSource();
    const facts = [makeFact(a.id), makeFact(b.id, { status: 'estimate' })];
    expect(enforceCitationGate(facts, [a, b])).toHaveLength(2);
  });

  it('estimates and unverified claims still require a bound source', () => {
    const source = makeSource({ type: 'estimate' });
    const estimate = makeFact(source.id, { status: 'estimate' });
    const unverified = makeFact(source.id, { status: 'unverified' });
    expect(enforceCitationGate([estimate, unverified], [source])).toHaveLength(2);
    // ...but an unverified claim with no real source is rejected.
    expect(() => enforceCitationGate([makeFact(randomUUID(), { status: 'unverified' })], [source])).toThrow(
      CitationGateError,
    );
  });
});
