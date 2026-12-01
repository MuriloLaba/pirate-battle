// Picks the implementation of every service screens use (D22). The only place that knows whether
// the test bridge is on (D19).
import type { AttachKeyboard } from '../application/ports/keyboard-input';
import { noMatchInstrumentation } from '../application/ports/match-instrumentation';
import type { AttachPageFocus } from '../application/ports/page-focus';
import { keyBindings } from '../content/input/key-bindings';
import { attachKeyboardDevice } from '../infrastructure/input/keyboard-device';
import { watchPageFocus } from '../infrastructure/input/page-focus-watcher';
import type { GameServices } from '../presentation/react/services/game-services';
import { installTestBridge, isTestBridgeRequested } from '../testing/test-bridge';

/** A 32-bit seed from the platform's secure random source. */
function createSeed(): number {
  return crypto.getRandomValues(new Uint32Array(1))[0] ?? 0;
}

const attachKeyboard: AttachKeyboard = ({ sink, onCommand }) =>
  attachKeyboardDevice({ target: window, bindings: keyBindings, sink, onCommand });

const attachPageFocus: AttachPageFocus = (onLost) => watchPageFocus({ window, document, onLost });

export function createGameServices(): GameServices {
  const matchInstrumentation = isTestBridgeRequested(window.location.search)
    ? installTestBridge(window as unknown as Record<string, unknown>)
    : noMatchInstrumentation;
  return { matchInstrumentation, createSeed, attachKeyboard, attachPageFocus };
}
