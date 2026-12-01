// What an event's effects are made with: match time, pooled sprites above and below the ships,
// textures and the player that runs them.
import type { SpritePool } from '../pool/sprite-pool';
import type { Effect } from './effect';
import type { EffectTextures } from './effect-textures';

export interface EffectKit {
  /** Current match time, seconds (sync/feedback-clock.ts). */
  now(): number;
  /** Sprites drawn over ships: flashes, bursts, splinters, splashes. */
  readonly over: SpritePool;
  /** Sprites drawn under ships: hulls going down. */
  readonly under: SpritePool;
  readonly textures: EffectTextures;
  play(effect: Effect): void;
}
