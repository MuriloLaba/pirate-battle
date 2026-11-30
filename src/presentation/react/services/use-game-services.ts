import { useContext } from 'react';

import { GameServicesContext, type GameServices } from './game-services';

export class MissingGameServicesError extends Error {
  constructor() {
    super('useGameServices() needs a <GameServicesProvider> above it (src/app/AppProviders.tsx).');
    this.name = 'MissingGameServicesError';
  }
}

export function useGameServices(): GameServices {
  const services = useContext(GameServicesContext);
  if (!services) throw new MissingGameServicesError();
  return services;
}
