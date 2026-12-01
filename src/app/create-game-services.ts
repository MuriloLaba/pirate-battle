// Picks the implementation of every service screens use (D22). The only place that knows whether
// the test bridge is on (D19).
import { soundsOfCues } from '../application/audio/cue-player';
import { createStoredSoundSettings } from '../application/audio/stored-sound-settings';
import { createOptionsStore } from '../application/options/options-store';
import type { AttachKeyboard } from '../application/ports/keyboard-input';
import { noMatchInstrumentation } from '../application/ports/match-instrumentation';
import type { AttachPageFocus } from '../application/ports/page-focus';
import type { SoundPlayer } from '../application/ports/sound-player';
import { servedAssetsConfig } from '../content/assets/served-assets';
import { menuCues } from '../content/audio/sound-cues';
import { soundExtension, soundFolder } from '../content/audio/sound-files';
import { defaultGameplayConfig } from '../content/gameplay/default-gameplay-config';
import { playerOptionLimits } from '../content/gameplay/option-limits';
import { optionsFromConfig } from '../domain/config/match-config';
import { keyBindings } from '../content/input/key-bindings';
import { createWebAudioSoundPlayer } from '../infrastructure/audio/web-audio-sound-player';
import { attachKeyboardDevice } from '../infrastructure/input/keyboard-device';
import { watchPageFocus } from '../infrastructure/input/page-focus-watcher';
import { createBrowserKeyValueStorage } from '../infrastructure/storage/browser-key-value-storage';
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

/** The page's localStorage; reading the property itself throws where storage is blocked. */
function browserStorage(): Storage | undefined {
  try {
    return window.localStorage;
  } catch {
    return undefined;
  }
}

export function createGameServices(): GameServices {
  const bridge = isTestBridgeRequested(window.location.search)
    ? installTestBridge(window as unknown as Record<string, unknown>)
    : undefined;
  const soundPlayer = bridge?.soundPlayer ?? createSoundPlayer();
  soundPlayer.preload(soundsOfCues(menuCues));
  const storage = createBrowserKeyValueStorage(browserStorage());
  return {
    matchInstrumentation: bridge?.instrumentation ?? noMatchInstrumentation,
    createSeed,
    attachKeyboard,
    attachPageFocus,
    soundPlayer,
    soundSettings: createStoredSoundSettings(soundPlayer, storage),
    options: createOptionsStore({
      storage,
      defaults: optionsFromConfig(defaultGameplayConfig),
      limits: playerOptionLimits,
    }),
  };
}
