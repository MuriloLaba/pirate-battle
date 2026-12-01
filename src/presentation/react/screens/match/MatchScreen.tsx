// The match screen (SC-03): the Pixi stage plus the React layers over it (HUD, touch controls,
// announcer, pause dialog, result). Loaded lazily, so Pixi is not in the menu's bundle and is only
// mounted here (ARCHITECTURE §3).
import { useCallback, useRef, useState } from 'react';

import { standardRuleset } from '../../../../application/match/match-ruleset';
import type { MatchConfig } from '../../../../domain/config/match-config';
import { stageConfig } from '../../../../content/stage/stage-config';
import { MatchAnnouncer } from './MatchAnnouncer';
import { MatchEndPanel } from './MatchEndPanel';
import { MatchHud } from './MatchHud';
import { MatchLoadingOverlay } from './MatchLoadingOverlay';
import { MatchPauseDialog } from './MatchPauseDialog';
import { TouchControls } from './TouchControls';
import { useGameHost } from './use-game-host';
import { useMatchKeyboard } from './use-match-keyboard';
import { useMatchSession } from './use-match-session';
import { useMatchStatus } from './use-match-status';
import { usePortraitPause } from './use-portrait-pause';
import { useRecordOnEnd } from './use-record-on-end';
import { useSpriteLoading } from './use-sprite-loading';
import './match-screen.css';

export interface MatchScreenProps {
  readonly config: MatchConfig;
  readonly onExit: () => void;
}

export default function MatchScreen({ config, onExit }: MatchScreenProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [attempt, setAttempt] = useState(0);
  const { arena, simulation } = config;
  const hostState = useGameHost(stageRef, {
    world: { width: arena.widthTiles * arena.tileSize, height: arena.heightTiles * arena.tileSize },
    backgroundColor: stageConfig.backgroundColor,
    maxResolution: stageConfig.maxResolution,
    maxFrameSeconds: simulation.maxFrameSeconds,
  });
  const loading = useSpriteLoading();
  const run = useMatchSession({
    host: hostState.status === 'ready' ? hostState.host : undefined,
    assetsReady: loading.state.status === 'ready',
    config,
    ruleset: standardRuleset,
    attempt,
  });
  const status = useMatchStatus(run?.session);
  const playing = status?.phase === 'running' && status.pauseReason === null;
  useMatchKeyboard(run, playing);
  usePortraitPause(run?.pause, playing);
  const matchId = useRecordOnEnd(run?.session, status?.phase === 'ended', config);

  const resume = useCallback(() => {
    run?.pause.resume();
  }, [run]);
  const pause = useCallback(() => {
    run?.pause.pause('manual');
  }, [run]);
  const playAgain = useCallback(() => {
    setAttempt((current) => current + 1);
  }, []);

  const state = !status
    ? 'preparing'
    : status.phase === 'ended'
      ? 'ended'
      : status.pauseReason !== null
        ? 'paused'
        : 'running';

  return (
    <main className="match-screen" data-match-state={state} aria-label="Battle">
      <div ref={stageRef} className="match-screen__stage" />
      {status && <MatchHud status={status} onPause={playing ? pause : undefined} />}
      <TouchControls sink={playing ? run?.actions : undefined} />
      <MatchAnnouncer status={status} />
      <MatchLoadingOverlay
        loading={loading.state}
        hostFailed={hostState.status === 'failed'}
        preparing={!status}
        onRetry={loading.retry}
        onLeave={onExit}
      />
      {status?.phase === 'running' && status.pauseReason !== null && (
        <MatchPauseDialog reason={status.pauseReason} onResume={resume} onLeave={onExit} />
      )}
      {status?.phase === 'ended' && status.endReason !== null && (
        <MatchEndPanel
          reason={status.endReason}
          score={status.score}
          secondsPlayed={config.match.sessionSeconds - status.secondsLeft}
          matchId={matchId}
          onPlayAgain={playAgain}
          onLeave={onExit}
        />
      )}
    </main>
  );
}
