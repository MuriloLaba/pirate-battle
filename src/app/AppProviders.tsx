import { QueryClientProvider, type QueryClient } from '@tanstack/react-query';
import type { ReactNode } from 'react';

import type { GameServices } from '../presentation/react/services/game-services';
import { GameServicesProvider } from '../presentation/react/services/GameServicesProvider';

interface AppProvidersProps {
  readonly queryClient: QueryClient;
  readonly services: GameServices;
  readonly children: ReactNode;
}

/** Every app-wide React provider, in one place (D22). */
export function AppProviders({ queryClient, services, children }: AppProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <GameServicesProvider services={services}>{children}</GameServicesProvider>
    </QueryClientProvider>
  );
}
