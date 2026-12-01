import { AxiosError, AxiosHeaders, type AxiosResponse } from 'axios';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';

import { ApiFailure } from '../../application/ports/match-records-api';
import { toApiFailure } from './api-failure';

const withStatus = (status: number) =>
  new AxiosError('failed', 'ERR_BAD_RESPONSE', undefined, undefined, {
    status,
    data: {},
    statusText: '',
    headers: {},
    config: { headers: new AxiosHeaders() },
  } satisfies AxiosResponse);

describe('toApiFailure', () => {
  it('names timeouts, lost connections and HTTP errors', () => {
    expect(toApiFailure(new AxiosError('t', 'ECONNABORTED')).kind).toBe('timeout');
    expect(toApiFailure(new AxiosError('n', 'ERR_NETWORK')).kind).toBe('offline');
    expect(toApiFailure(withStatus(503))).toMatchObject({ kind: 'server', status: 503 });
    expect(toApiFailure(withStatus(404))).toMatchObject({ kind: 'client', status: 404 });
  });

  it('names an answer that breaks the contract', () => {
    const parsed = z.object({ a: z.number() }).safeParse({ a: 'x' });
    expect(parsed.success).toBe(false);
    if (!parsed.success) expect(toApiFailure(parsed.error).kind).toBe('invalid-response');
  });

  it('keeps an ApiFailure as it is', () => {
    const failure = new ApiFailure('client', 400);
    expect(toApiFailure(failure)).toBe(failure);
  });
});
