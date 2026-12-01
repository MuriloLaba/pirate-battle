// A sound player that plays nothing and writes down what it was asked to play, so unit tests and
// E2E (through the bridge) can check the cues without real audio (TE-15).
import type { SoundPlayer } from '../application/ports/sound-player';

type SoundId = Parameters<SoundPlayer['play']>[0];

export interface SoundRecord {
  readonly kind: 'play' | 'loop-start' | 'loop-stop';
  readonly sound: SoundId;
  /** Whether the game was muted then: a muted cue is still asked for, and is silent. */
  readonly muted: boolean;
}

export interface RecordingSoundPlayer extends SoundPlayer {
  readonly records: readonly SoundRecord[];
  readonly preloaded: ReadonlySet<SoundId>;
  readonly muted: boolean;
}

export function createRecordingSoundPlayer(): RecordingSoundPlayer {
  const records: SoundRecord[] = [];
  const preloaded = new Set<SoundId>();
  let muted = false;
  return {
    records,
    preloaded,
    get muted() {
      return muted;
    },
    preload(sounds) {
      for (const sound of sounds) preloaded.add(sound);
    },
    play(sound) {
      records.push({ kind: 'play', sound, muted });
    },
    loop(sound) {
      records.push({ kind: 'loop-start', sound, muted });
      let stopped = false;
      return {
        stop() {
          if (stopped) return;
          stopped = true;
          records.push({ kind: 'loop-stop', sound, muted });
        },
      };
    },
    setMuted(value) {
      muted = value;
    },
  };
}
