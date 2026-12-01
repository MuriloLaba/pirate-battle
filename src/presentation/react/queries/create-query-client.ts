import { QueryClient, type QueryClientConfig } from '@tanstack/react-query';

/**
 * Builds the app's single QueryClient. Retry, stale and refetch policies for ranking and
 * history are added here in P5.3 so every query shares them.
 */
export function createQueryClient(config: QueryClientConfig = {}): QueryClient {
  return new QueryClient(config);
}
