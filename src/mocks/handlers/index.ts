import type { RequestHandler } from 'msw';

/** Registry of every mock API handler. Each resource adds its handler file here (P6.1). */
export const handlers: readonly RequestHandler[] = [];
