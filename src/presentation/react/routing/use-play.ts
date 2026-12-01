// Play (SC-09): a new match on a snapshot of the options saved now.
import { defaultGameplayConfig } from '../../../content/gameplay/default-gameplay-config';
import { createMatchConfig } from '../../../domain/config/match-config';
import { useGameServices } from '../services/use-game-services';
import type { Navigate } from './screen-route';

export function usePlay(navigate: Navigate): () => void {
  const { options } = useGameServices();
  return () => {
    navigate({
      screen: 'match',
      config: createMatchConfig(defaultGameplayConfig, options.getSnapshot()),
    });
  };
}
