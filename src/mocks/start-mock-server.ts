import { setupWorker } from 'msw/browser';

import { createMockDb, type MockStorage } from './db/mock-db';
import { createHandlers } from './handlers';
import { createMockNetwork } from './network/mock-network';
import {
  defaultScenarioId,
  isNetworkScenarioId,
  networkScenarios,
  type NetworkScenarioId,
} from './scenarios';

export interface StartMockServerOptions {
  /** URL of `mockServiceWorker.js`, served from `public/` in every build (D18). */
  readonly workerUrl: string;
  readonly storage: MockStorage;
  readonly keys: { readonly db: string; readonly scenario: string };
  /** The page's query string: `?scenario=<id>` picks a scenario, `?mockSeed=<n>` its latency. */
  readonly search: string;
}

export interface MockScenarioInfo {
  readonly id: NetworkScenarioId;
  readonly label: string;
  readonly description: string;
}

/** What the Options screen may do to the running mock API (MS-09). */
export interface MockServerControl {
  readonly scenarios: readonly MockScenarioInfo[];
  current(): NetworkScenarioId;
  select(id: string): void;
  /** Forgets every recorded match and goes back to the default scenario. */
  reset(): void;
}

const DEFAULT_MOCK_SEED = 1;

function seedFrom(params: URLSearchParams): number {
  const seed = Number(params.get('mockSeed'));
  return Number.isInteger(seed) && params.has('mockSeed') ? seed : DEFAULT_MOCK_SEED;
}

/**
 * Starts the MSW service worker with the scenario the URL or the last visit chose. Requests
 * without a handler (assets, the app itself) pass through.
 */
export async function startMockServer({
  workerUrl,
  storage,
  keys,
  search,
}: StartMockServerOptions): Promise<MockServerControl> {
  const params = new URLSearchParams(search);
  const requested = params.get('scenario');
  const stored = storage.read(keys.scenario);
  const initial = isNetworkScenarioId(requested)
    ? requested
    : isNetworkScenarioId(stored)
      ? stored
      : defaultScenarioId;
  storage.write(keys.scenario, initial);

  const network = createMockNetwork(createMockDb(storage, keys.db), initial, seedFrom(params));
  const worker = setupWorker(...createHandlers(network));
  await worker.start({
    serviceWorker: { url: workerUrl },
    onUnhandledFrame: 'bypass',
    quiet: true,
  });

  return {
    scenarios: Object.entries(networkScenarios).map(([id, scenario]) => ({
      id: id as NetworkScenarioId,
      label: scenario.label,
      description: scenario.description,
    })),
    current: () => network.scenarioId(),
    select(id) {
      if (!isNetworkScenarioId(id)) return;
      network.setScenario(id);
      storage.write(keys.scenario, id);
    },
    reset() {
      network.db.clear();
      network.setScenario(defaultScenarioId);
      storage.write(keys.scenario, defaultScenarioId);
    },
  };
}
