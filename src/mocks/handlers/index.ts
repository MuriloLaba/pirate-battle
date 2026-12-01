import type { RequestHandler } from 'msw';

import type { MockNetwork } from '../network/mock-network';
import { createRecordsHandlers } from './records-handlers';

/** Registry of every mock API handler. Each resource adds its handler factory here (P6.1). */
export function createHandlers(network: MockNetwork): RequestHandler[] {
  return [...createRecordsHandlers(network)];
}
