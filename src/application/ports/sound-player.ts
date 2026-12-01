// Plays sounds (GP-30). The Web Audio implementation lives in infrastructure/audio and is injected by
// app/ (D22); tests get a recording one. Sound is feedback only: a sound that fails to load or play
// is skipped quietly and never stops the game.
import type { SoundId } from '../../content/audio/sound-files';

/** A sound playing over and over until stopped. */
export interface SoundLoop {
  stop(): void;
}

export interface SoundPlayer {
  /** Fetches and decodes sounds ahead of their first use. */
  preload(sounds: readonly SoundId[]): void;
  /** Plays a sound once; `volume` from 0 to 1. */
  play(sound: SoundId, volume: number): void;
  loop(sound: SoundId, volume: number): SoundLoop;
  /** Silences everything, loops included, without stopping them. */
  setMuted(muted: boolean): void;
}
