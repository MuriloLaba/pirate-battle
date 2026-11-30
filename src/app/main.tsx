// Composition root: start the mock API, then render the React tree (ARCHITECTURE §2, D18).
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { startMockServer } from '../mocks/start-mock-server';
import { createQueryClient } from '../presentation/react/queries/create-query-client';
import '../presentation/react/styles/global.css';
import { App } from './App';
import { AppProviders } from './AppProviders';
import { createGameServices } from './create-game-services';
import { MissingRootElementError } from './missing-root-element-error';

const ROOT_ELEMENT_ID = 'root';

async function bootstrap(): Promise<void> {
  const rootElement = document.getElementById(ROOT_ELEMENT_ID);
  if (!rootElement) throw new MissingRootElementError(ROOT_ELEMENT_ID);

  // A failed mock start must never block the game (DA-11): ranking and history show their error state.
  try {
    await startMockServer({ workerUrl: `${import.meta.env.BASE_URL}mockServiceWorker.js` });
  } catch (error) {
    console.warn('Mock API unavailable; ranking and history will show errors.', error);
  }

  createRoot(rootElement).render(
    <StrictMode>
      <AppProviders queryClient={createQueryClient()} services={createGameServices()}>
        <App />
      </AppProviders>
    </StrictMode>,
  );
}

void bootstrap();
