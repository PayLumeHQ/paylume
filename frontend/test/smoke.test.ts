import { describe, expect, it } from 'vitest';
import { backendUrl } from '../lib/api';

describe('frontend config', () => {
  it('has a backend URL for API calls', () => {
    expect(backendUrl).toMatch(/^http/);
  });
});
