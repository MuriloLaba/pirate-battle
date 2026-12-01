import { QueryClient, type QueryClientConfig } from '@tanstack/react-query';

import { isRetryable } from '../../../application/ports/match-records-api';

/** Tries after the first failure; only the network and the server are worth it (DA-05). */
const MAX_RETRIES = 2;
const RETRY_BASE_MS = 400;
const RETRY_MAX_MS = 2000;
/** Lists stay fresh this long; a tab shown again refetches anyway (DA-06). */
const STALE_MS = 30_000;

const retry = (failureCount: number, error: unknown) =>
  failureCount < MAX_RETRIES && isRetryable(error);

const retryDelay = (attempt: number) => Math.min(RETRY_BASE_MS * 2 ** attempt, RETRY_MAX_MS);

/** The app's single QueryClient: every ranking and history query shares these policies. */
export function createQueryClient(config: QueryClientConfig = {}): QueryClient {
  return new QueryClient({
    ...config,
    defaultOptions: {
      queries: {
        retry,
        retryDelay,
        staleTime: STALE_MS,
        ...config.defaultOptions?.queries,
      },
      mutations: { retry, retryDelay, ...config.defaultOptions?.mutations },
    },
  });
}
