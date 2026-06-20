import { describe, expect, it } from 'vitest';

import { ConfigError, loadConfig, redact, isDeployed, SECRET_KEYS } from './env.js';

describe('loadConfig', () => {
  it('applies safe defaults for a fresh local checkout (no env)', () => {
    const config = loadConfig({});
    expect(config.CE_STAGE).toBe('local');
    expect(config.AWS_REGION).toBe('us-east-1');
    expect(config.BEDROCK_MAX_TOKENS_PER_RUN).toBe(200_000);
    expect(config.DATABASE_URL).toBeUndefined();
  });

  it('coerces numeric guardrails from strings', () => {
    const config = loadConfig({ SERPER_MAX_QUERIES_PER_RUN: '12' });
    expect(config.SERPER_MAX_QUERIES_PER_RUN).toBe(12);
  });

  it('rejects unknown stages with an aggregated ConfigError', () => {
    expect(() => loadConfig({ CE_STAGE: 'banana' })).toThrowError(ConfigError);
    try {
      loadConfig({ CE_STAGE: 'banana', BEDROCK_MAX_TOKENS_PER_RUN: '-5' });
    } catch (err) {
      expect(err).toBeInstanceOf(ConfigError);
      expect((err as ConfigError).issues.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('rejects a non-URL API_URL', () => {
    expect(() => loadConfig({ API_URL: 'not-a-url' })).toThrowError(ConfigError);
  });
});

describe('redact', () => {
  it('masks every declared secret and never leaks the original value', () => {
    const config = loadConfig({
      DATABASE_URL: 'postgres://user:p4ssw0rd@host/db',
      SERPER_API_KEY: 'sk-secret-123',
    });
    const safe = redact(config);
    for (const key of SECRET_KEYS) {
      expect(safe[key]).toBe('***redacted***');
    }
    expect(JSON.stringify(safe)).not.toContain('p4ssw0rd');
    expect(JSON.stringify(safe)).not.toContain('sk-secret-123');
    // Original is untouched.
    expect(config.SERPER_API_KEY).toBe('sk-secret-123');
  });

  it('leaves absent secrets absent', () => {
    const safe = redact(loadConfig({}));
    expect(safe.DATABASE_URL).toBeUndefined();
  });
});

describe('isDeployed', () => {
  it('is false for local and true otherwise', () => {
    expect(isDeployed(loadConfig({ CE_STAGE: 'local' }))).toBe(false);
    expect(isDeployed(loadConfig({ CE_STAGE: 'prod' }))).toBe(true);
  });
});
