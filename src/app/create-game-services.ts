// Picks the implementation of every service screens use (D22). The only place that knows whether
// the test bridge is on (D19).
import { noMatchInstrumentation } from '../application/ports/match-instrumentation';
import type { GameServices } from '../presentation/react/services/game-services';
import { installTestBridge, isTestBridgeRequested } from '../testing/test-bridge';

/** A 32-bit seed from the platform's secure random source. */
function createSeed(): number {
  return crypto.getRandomValues(new Uint32Array(1))[0] ?? 0;
}

export function createGameServices(): GameServices {
  const matchInstrumentation = isTestBridgeRequested(window.location.search)
    ? installTestBridge(window as unknown as Record<string, unknown>)
    : noMatchInstrumentation;
  return { matchInstrumentation, createSeed };
}
