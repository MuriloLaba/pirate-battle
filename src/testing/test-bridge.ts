// The E2E instrumentation bridge (ARCHITECTURE §10, D19, TE-15). Inert unless the app is opened
// with `?test=1`: it then exposes `window.__pirateBattle` to fix the seed, swap the display clock
// for a manual one, read a frozen probe and list the sounds asked for. It never sets game state; Playwright still plays
// through the real controls.
import type { MatchSession } from '../application/match/match-session';
import type { MatchInstrumentation } from '../application/ports/match-instrumentation';
import type { SoundPlayer } from '../application/ports/sound-player';
import { createManualFrameClock, type ManualFrameClock } from './manual-frame-clock';
import { probeMatch, type MatchProbe } from './match-probe';
import { createRecordingSoundPlayer, type SoundRecord } from './recording-sound-player';

export const TEST_BRIDGE_QUERY_PARAM = 'test';
export const TEST_BRIDGE_GLOBAL = '__pirateBattle';

export interface TestBridgeApi {
  /** Seed every later match with `seed`. */
  setSeed(seed: number): void;
  /** Drive every later match from a manual clock instead of the display. */
  useManualClock(): void;
  /** Feeds `milliseconds` of simulation time to the current match (manual clock only). */
  advance(milliseconds: number): void;
  /** The current match, or `null` when none is running. */
  probe(): MatchProbe | null;
  /** Every sound the game asked for so far, in order; nothing plays in test mode. */
  sounds(): readonly SoundRecord[];
}

export class ManualClockNotActiveError extends Error {
  constructor() {
    super('advance() needs useManualClock() before the match starts.');
    this.name = 'ManualClockNotActiveError';
  }
}

export interface TestBridge {
  readonly instrumentation: MatchInstrumentation;
  readonly api: TestBridgeApi;
  /** Stands in for the real player, so tests hear nothing and can read the cues. */
  readonly soundPlayer: SoundPlayer;
}

export function createTestBridge(): TestBridge {
  let seed: number | undefined;
  let manualClockWanted = false;
  let clock: ManualFrameClock | undefined;
  let current: MatchSession | undefined;
  const soundPlayer = createRecordingSoundPlayer();

  const instrumentation: MatchInstrumentation = {
    nextSeed: () => seed,
    createClock(stepSeconds) {
      if (!manualClockWanted) return undefined;
      clock = createManualFrameClock(stepSeconds);
      return clock;
    },
    observe(session) {
      current = session;
      return () => {
        if (current === session) current = undefined;
      };
    },
  };

  const api: TestBridgeApi = {
    setSeed(value) {
      seed = value;
    },
    useManualClock() {
      manualClockWanted = true;
    },
    advance(milliseconds) {
      if (!clock) throw new ManualClockNotActiveError();
      clock.advance(milliseconds);
    },
    probe: () => (current ? probeMatch(current) : null),
    sounds: () => structuredClone(soundPlayer.records),
  };

  return { instrumentation, api, soundPlayer };
}

/** Whether the page was opened in test mode. */
export function isTestBridgeRequested(search: string): boolean {
  return new URLSearchParams(search).get(TEST_BRIDGE_QUERY_PARAM) === '1';
}

/** Creates the bridge and exposes its API on `target` (the window). */
export function installTestBridge(target: Record<string, unknown>): TestBridge {
  const bridge = createTestBridge();
  target[TEST_BRIDGE_GLOBAL] = bridge.api;
  return bridge;
}
