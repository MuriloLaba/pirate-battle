// The match screen: the Pixi stage plus the React layers over it. Loaded lazily, so Pixi is not in
// the menu's bundle and is only mounted here (ARCHITECTURE §3).
import { useRef } from 'react';

import type { MatchConfig } from '../../../../domain/config/match-config';
import type { System } from '../../../../domain/world/system';
import { stageConfig } from '../../../../content/stage/stage-config';
import { MatchLoadingOverlay } from './MatchLoadingOverlay';
import { useGameHost } from './use-game-host';
import { useMatchSession } from './use-match-session';
import { useSpriteLoading } from './use-sprite-loading';
import './match-screen.css';

/** Systems of the match; the pipeline sorts them. Gameplay systems join from P2 on. */
const matchSystems: readonly System[] = [];

export interface MatchScreenProps {
  readonly config: MatchConfig;
  readonly onExit: () => void;
}

export default function MatchScreen({ config, onExit }: MatchScreenProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const { arena, simulation } = config;
  const hostState = useGameHost(stageRef, {
    world: { width: arena.widthTiles * arena.tileSize, height: arena.heightTiles * arena.tileSize },
    backgroundColor: stageConfig.backgroundColor,
    maxResolution: stageConfig.maxResolution,
    maxFrameSeconds: simulation.maxFrameSeconds,
  });
  const loading = useSpriteLoading();
  const session = useMatchSession({
    host: hostState.status === 'ready' ? hostState.host : undefined,
    assetsReady: loading.state.status === 'ready',
    config,
    systems: matchSystems,
  });

  return (
    <main className="match-screen" data-match-state={session ? 'running' : 'preparing'}>
      <div ref={stageRef} className="match-screen__stage" />
      <MatchLoadingOverlay
        loading={loading.state}
        hostFailed={hostState.status === 'failed'}
        onRetry={loading.retry}
      />
      <button type="button" className="match-screen__exit" onClick={onExit}>
        Leave match
      </button>
    </main>
  );
}
