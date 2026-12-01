// Plays the match's effects: updates each on every frame and drops it when it is over. Past the
// limit the oldest ends early, so a crowded fight never piles up work (PF-01).
import type { Effect } from './effect';

export interface EffectPlayer {
  play(effect: Effect): void;
  update(seconds: number): void;
  /** Ends every effect. */
  destroy(): void;
  readonly active: number;
}

export function createEffectPlayer(maxActive: number): EffectPlayer {
  let effects: Effect[] = [];

  return {
    play(effect) {
      effects.push(effect);
      while (effects.length > maxActive) effects.shift()?.finish();
    },
    update(seconds) {
      effects = effects.filter((effect) => effect.update(seconds));
    },
    destroy() {
      for (const effect of effects) effect.finish();
      effects = [];
    },
    get active() {
      return effects.length;
    },
  };
}
