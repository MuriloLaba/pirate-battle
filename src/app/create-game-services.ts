// Picks the implementation of every service screens use (D22). The only place that knows whether
// the test bridge is on (D19).
import { createSoundSettings } from '../application/audio/sound-settings';
import type { AttachKeyboard } from '../application/ports/keyboard-input';
import { noMatchInstrumentation } from '../application/ports/match-instrumentation';
import type { AttachPageFocus } from '../application/ports/page-focus';
import type { SoundPlayer } from '../application/ports/sound-player';
import { servedAssetsConfig } from '../content/assets/served-assets';
import { soundExtension, soundFolder } from '../content/audio/sound-files';
import { keyBindings } from '../content/input/key-bindings';
import { createWebAudioSoundPlayer } from '../infrastructure/audio/web-audio-sound-player';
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

function createSoundPlayer(): SoundPlayer {
  const root = `${import.meta.env.BASE_URL}${servedAssetsConfig.publicPath}/${soundFolder}`;
  return createWebAudioSoundPlayer({
    window,
    urlOf: (sound) => `${root}/${sound}${soundExtension}`,
  });
}

export function createGameServices(): GameServices {
  const bridge = isTestBridgeRequested(window.location.search)
    ? installTestBridge(window as unknown as Record<string, unknown>)
    : undefined;
  const soundPlayer = bridge?.soundPlayer ?? createSoundPlayer();
  return {
    matchInstrumentation: bridge?.instrumentation ?? noMatchInstrumentation,
    createSeed,
    attachKeyboard,
    attachPageFocus,
    soundPlayer,
    soundSettings: createSoundSettings(soundPlayer, { muted: false }),
  };
}
