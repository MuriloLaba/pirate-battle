// How combat feedback looks (GDD §10, GP-29, GP-30): every flash, burst, splash, splinter, flame
// and sinking is tuned here, never in the views. Times are seconds of match time, sizes world px.
import {
  explosionSprites,
  fireSprites,
  woodSprites,
  type SpriteSeries,
} from '../assets/sprite-bundles';

/** Frames of one sprite series played in order, then faded out. */
export interface FlipbookLook {
  readonly sprites: SpriteSeries;
  /** File numbers in the series, in playing order. */
  readonly frames: readonly number[];
  readonly frameSeconds: number;
  /** Fade of the last frame after it has shown for `frameSeconds`. */
  readonly fadeSeconds: number;
  readonly scale: number;
  /** Multiplied with the art's colours; white keeps them. */
  readonly tint: number;
}

/** Pieces thrown outward from a point, spinning and fading. */
export interface DebrisLook {
  readonly sprites: SpriteSeries;
  readonly pieces: number;
  readonly speed: number;
  readonly spinRadiansPerSecond: number;
  readonly seconds: number;
  readonly scale: number;
}

/** A ring that widens and fades: a ball falling into the water. */
export interface RingLook {
  readonly colour: number;
  readonly startRadius: number;
  readonly endRadius: number;
  /** Stroke width at the end radius. */
  readonly lineWidth: number;
  readonly seconds: number;
  readonly startAlpha: number;
}

/** A destroyed ship going under: its wreck art shrinks and fades. */
export interface SinkingLook {
  readonly seconds: number;
  readonly endScale: number;
  /** Alpha and scale the player's wreck keeps once sunk; it stays in the world (D41). */
  readonly wreckAlpha: number;
  readonly wreckScale: number;
}

/** Flames over a heavily damaged ship, alternating between frames. */
export interface FireLook {
  readonly sprites: SpriteSeries;
  readonly frames: readonly number[];
  readonly frameSeconds: number;
  /** Where flames burn, in ship space: x to starboard, y towards the bow, px. */
  readonly spots: readonly { readonly x: number; readonly y: number }[];
  readonly scale: number;
  /** Lowest damage stage that burns (content/ships/ship-looks.ts stages). */
  readonly fromStage: number;
}

/** Fading copies of a cannonball behind it (GP-30). */
export interface TrailLook {
  readonly dots: number;
  readonly spacing: number;
  readonly startScale: number;
  readonly startAlpha: number;
}

export interface EffectLooks {
  readonly muzzleFlash: FlipbookLook;
  /** A ball striking a ship. */
  readonly hitBurst: FlipbookLook;
  readonly splinters: DebrisLook;
  /** A ball ending its range on open water. */
  readonly splash: RingLook;
  /** A ball stopped by an island. */
  readonly islandDust: FlipbookLook;
  readonly shipExplosion: FlipbookLook;
  readonly sinking: SinkingLook;
  readonly fire: FireLook;
  readonly trail: TrailLook;
}

export const effectLooks: EffectLooks = {
  muzzleFlash: {
    sprites: explosionSprites,
    frames: [3],
    frameSeconds: 0.06,
    fadeSeconds: 0.08,
    scale: 0.4,
    tint: 0xffffff,
  },
  hitBurst: {
    sprites: explosionSprites,
    frames: [3, 2],
    frameSeconds: 0.07,
    fadeSeconds: 0.12,
    scale: 0.55,
    tint: 0xffffff,
  },
  splinters: {
    sprites: woodSprites,
    pieces: 4,
    speed: 70,
    spinRadiansPerSecond: 7,
    seconds: 0.55,
    scale: 0.55,
  },
  splash: {
    colour: 0xffffff,
    startRadius: 3,
    endRadius: 16,
    lineWidth: 2,
    seconds: 0.5,
    startAlpha: 0.85,
  },
  islandDust: {
    sprites: explosionSprites,
    frames: [3],
    frameSeconds: 0.08,
    fadeSeconds: 0.2,
    scale: 0.35,
    tint: 0xd8c39a,
  },
  shipExplosion: {
    sprites: explosionSprites,
    frames: [3, 2, 1],
    frameSeconds: 0.09,
    fadeSeconds: 0.3,
    scale: 1,
    tint: 0xffffff,
  },
  sinking: { seconds: 1.6, endScale: 0.7, wreckAlpha: 0.55, wreckScale: 0.85 },
  fire: {
    sprites: fireSprites,
    frames: [1, 2],
    frameSeconds: 0.12,
    spots: [
      { x: -7, y: 6 },
      { x: 6, y: -10 },
    ],
    scale: 0.9,
    fromStage: 2,
  },
  trail: { dots: 4, spacing: 7, startScale: 0.75, startAlpha: 0.45 },
};

/** How many pooled sprites a match prepares, and how many effects may play at once. */
export interface FeedbackLimits {
  readonly cannonballSprites: number;
  readonly effectSprites: number;
  /** Past this the oldest effect ends early, so a busy fight never piles up work (PF-01). */
  readonly maxEffects: number;
}

export const feedbackLimits: FeedbackLimits = {
  cannonballSprites: 64,
  effectSprites: 128,
  maxEffects: 64,
};
