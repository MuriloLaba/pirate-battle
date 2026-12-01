import type { ReactNode } from 'react';

import { GameServicesContext, type GameServices } from './game-services';

interface GameServicesProviderProps {
  readonly services: GameServices;
  readonly children: ReactNode;
}

export function GameServicesProvider({ services, children }: GameServicesProviderProps) {
  return <GameServicesContext value={services}>{children}</GameServicesContext>;
}
