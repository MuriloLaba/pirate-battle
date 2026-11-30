import { describe, expect, it } from 'vitest';

import { createHttpClient } from './create-http-client';

describe('createHttpClient', () => {
  it('applies the base URL and timeout to every request', () => {
    const client = createHttpClient({ baseUrl: '/api', timeoutMs: 8000 });

    expect(client.defaults.baseURL).toBe('/api');
    expect(client.defaults.timeout).toBe(8000);
  });

  it('creates independent instances', () => {
    const first = createHttpClient({ baseUrl: '/a', timeoutMs: 1 });
    const second = createHttpClient({ baseUrl: '/b', timeoutMs: 2 });

    expect(first).not.toBe(second);
    expect(first.defaults.baseURL).not.toBe(second.defaults.baseURL);
  });
});
