// Composition root: start the mock API, then render the React tree (ARCHITECTURE §2, D18).
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { storageKeys } from '../application/storage/storage-keys';
import { createBrowserKeyValueStorage } from '../infrastructure/storage/browser-key-value-storage';
import { startMockServer, type MockServerControl } from '../mocks/start-mock-server';
import { createQueryClient } from '../presentation/react/queries/create-query-client';
import '../presentation/react/styles/global.css';
import { App } from './App';
import { AppProviders } from './AppProviders';
import { browserStorage } from './browser-storage';
import { createGameServices } from './create-game-services';
import { MissingRootElementError } from './missing-root-element-error';

const ROOT_ELEMENT_ID = 'root';

async function bootstrap(): Promise<void> {
  const rootElement = document.getElementById(ROOT_ELEMENT_ID);
  if (!rootElement) throw new MissingRootElementError(ROOT_ELEMENT_ID);
  const storage = createBrowserKeyValueStorage(browserStorage());

  // A failed mock start must never block the game (DA-11): ranking and history show their error state.
  let mocks: MockServerControl | undefined;
  try {
    mocks = await startMockServer({
      workerUrl: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
      storage,
      keys: { db: storageKeys.mockDb, scenario: storageKeys.mockScenario },
      search: window.location.search,
    });
  } catch (error) {
    console.warn('Mock API unavailable; ranking and history will show errors.', error);
  }

  createRoot(rootElement).render(
    <StrictMode>
      <AppProviders queryClient={createQueryClient()} services={createGameServices(storage, mocks)}>
        <App />
      </AppProviders>
    </StrictMode>,
  );
}

void bootstrap();
