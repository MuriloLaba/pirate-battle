// What the screens show about a running match (HUD, pause dialog, end panel): a small immutable
// snapshot that changes only when one of its values does, read through `useSyncExternalStore`.
// The whole second is what a HUD shows, so the clock ticks it once per second, not per frame.
import type { MatchConfig } from '../../domain/config/match-config';
import { remainingSeconds } from '../../domain/match/match-clock';
import type { MatchPhase } from '../../domain/match/match-phase';
import type { EndReason } from '../../domain/match/match-state';
import { findPlayerShip } from '../../domain/ship/find-player-ship';
import type { World } from '../../domain/world/world';
import type { PauseReason } from '../pause/pause-reason';

export interface MatchStatus {
  readonly phase: MatchPhase;
  readonly pauseReason: PauseReason | null;
  readonly score: number;
  /** Whole seconds left, rounded up: 120 at the start, 0 only when the time is up. */
  readonly secondsLeft: number;
  readonly endReason: EndReason | null;
  /** The player's health in whole points, rounded up, and its maximum (GP-24). */
  readonly health: number;
  readonly maxHealth: number;
}

export interface MatchStatusStore {
  /** Properties, not methods: React calls them unbound. */
  readonly getSnapshot: () => MatchStatus;
  /** Returns the function that unsubscribes. */
  readonly subscribe: (listener: () => void) => () => void;
  /** Reads the match again and notifies listeners if anything shown changed. */
  refresh(): void;
}

/** Steps' worth of float error forgiven when rounding the seconds up. */
const SECONDS_EPSILON = 1e-9;

export function readMatchStatus(
  world: Readonly<World>,
  config: MatchConfig,
  pauseReason: PauseReason | null,
): MatchStatus {
  const player = findPlayerShip(world);
  return {
    phase: world.phase,
    pauseReason,
    score: world.match.score,
    secondsLeft: Math.ceil(remainingSeconds(world, config) - SECONDS_EPSILON),
    endReason: world.match.endReason,
    health: Math.ceil(player?.health?.current ?? 0),
    maxHealth: player?.health?.max ?? 0,
  };
}

function sameStatus(a: MatchStatus, b: MatchStatus): boolean {
  return (
    a.phase === b.phase &&
    a.pauseReason === b.pauseReason &&
    a.score === b.score &&
    a.secondsLeft === b.secondsLeft &&
    a.endReason === b.endReason &&
    a.health === b.health &&
    a.maxHealth === b.maxHealth
  );
}

export function createMatchStatusStore(read: () => MatchStatus): MatchStatusStore {
  let snapshot = read();
  const listeners = new Set<() => void>();

  return {
    getSnapshot: () => snapshot,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    refresh() {
      const next = read();
      if (sameStatus(snapshot, next)) return;
      snapshot = next;
      for (const listener of [...listeners]) listener();
    },
  };
}
