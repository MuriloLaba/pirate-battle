// Plays cues by name (content/audio/sound-cues.ts), taking each cue's variants in turn. Turn-taking
// instead of a random pick keeps the match's seeded random source untouched, so sound can never
// change a replay.
import { soundCues, type SoundCueId } from '../../content/audio/sound-cues';
import type { SoundId } from '../../content/audio/sound-files';
import type { SoundPlayer } from '../ports/sound-player';

export interface CuePlayer {
  play(cue: SoundCueId): void;
}

export function createCuePlayer(player: SoundPlayer): CuePlayer {
  const turns = new Map<SoundCueId, number>();
  return {
    play(cue) {
      const { sounds, volume } = soundCues[cue];
      const turn = turns.get(cue) ?? 0;
      const sound: SoundId | undefined = sounds[turn % sounds.length];
      turns.set(cue, turn + 1);
      if (sound) player.play(sound, volume);
    },
  };
}

/** Every sound a list of cues may play, for preloading. */
export function soundsOfCues(cues: readonly SoundCueId[]): readonly SoundId[] {
  return [...new Set(cues.flatMap((cue): readonly SoundId[] => soundCues[cue].sounds))];
}
