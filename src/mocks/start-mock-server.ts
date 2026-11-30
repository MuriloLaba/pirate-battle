import { setupWorker } from 'msw/browser';

import { handlers } from './handlers';

export interface StartMockServerOptions {
  /** URL of `mockServiceWorker.js`, served from `public/` in every build (D18). */
  readonly workerUrl: string;
}

/** Starts the MSW service worker. Requests without a handler (assets, the app itself) pass through. */
export async function startMockServer({ workerUrl }: StartMockServerOptions): Promise<void> {
  const worker = setupWorker(...handlers);
  await worker.start({
    serviceWorker: { url: workerUrl },
    onUnhandledFrame: 'bypass',
    quiet: true,
  });
}
