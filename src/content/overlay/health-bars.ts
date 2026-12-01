// Health bars over ships in the arena (GP-24). Frame and fill sprites share one size; `fillRect` is
// the area the fill covers at full health, in the sprite's own px (from the UI atlas metadata).
import { shipOverlaySprites, type SpriteList } from '../assets/sprite-bundles';

export interface HealthBarFill {
  /** Shown while the health fraction is above this value; the first match wins. */
  readonly above: number;
  readonly sprite: string;
}

export interface HealthBarLook {
  readonly sprites: SpriteList;
  readonly frame: string;
  /** High to low; the last entry should be `above: 0`. */
  readonly fills: readonly HealthBarFill[];
  readonly fillRect: {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
  };
  /** World px per sprite px. */
  readonly scale: number;
  /** Centre of the bar relative to the ship's centre, world px (negative is above). */
  readonly offsetY: number;
}

export const playerHealthBar: HealthBarLook = {
  sprites: shipOverlaySprites,
  frame: 'health_frame',
  fills: [
    { above: 0.5, sprite: 'health_fill_green' },
    { above: 0.25, sprite: 'health_fill_amber' },
    { above: 0, sprite: 'health_fill_red' },
  ],
  fillRect: { x: 30, y: 15, width: 196, height: 20 },
  scale: 0.36,
  offsetY: -74,
};

export const enemyHealthBar: HealthBarLook = {
  sprites: shipOverlaySprites,
  frame: 'enemy_health_frame',
  fills: [
    { above: 0.5, sprite: 'enemy_health_fill_green' },
    { above: 0, sprite: 'enemy_health_fill_red' },
  ],
  fillRect: { x: 24, y: 12, width: 112, height: 15 },
  scale: 0.5,
  offsetY: -72,
};
