// Sprites the Pixi arena loads, grouped in bundles that load together (ARCHITECTURE §6).
// Folder and file names follow assets/png/<density>/ (see docs/assets/ASSET_CATALOG.md). Only tiles
// and UI have true 2× files; ships, parts and effects load at 1× (D29, measured from PNG headers).

/** Shared by every group: where the files are and whether a true 2× copy exists (D29). */
interface SpriteGroupBase {
  readonly folder: string;
  /** True when png/retina holds the same files at exactly twice the size. */
  readonly hasRetina: boolean;
}

/** Files `<prefix>_1.png` to `<prefix>_<count>.png` in one folder. */
export interface SpriteSeries extends SpriteGroupBase {
  readonly kind: 'series';
  readonly prefix: string;
  readonly count: number;
}

/** Explicitly named files `<name>.png` in one folder. */
export interface SpriteList extends SpriteGroupBase {
  readonly kind: 'list';
  readonly names: readonly string[];
}

export type SpriteGroup = SpriteSeries | SpriteList;

export interface SpriteBundle {
  readonly id: string;
  readonly groups: readonly SpriteGroup[];
}

/** The 16 × 6 tile sheet, row by row: tile_N is column (N - 1) mod 16, row floor((N - 1) / 16). */
export const tileSprites: SpriteSeries = {
  kind: 'series',
  folder: 'tiles',
  hasRetina: true,
  prefix: 'tile',
  count: 96,
};

/** ship_N: colour = (N - 1) mod 6, damage stage = floor((N - 1) / 6), see D13. */
export const shipSprites: SpriteSeries = {
  kind: 'series',
  folder: 'ships',
  hasRetina: false,
  prefix: 'ship',
  count: 24,
};

export const shipPartSprites: SpriteList = {
  kind: 'list',
  folder: 'ship_parts',
  hasRetina: false,
  names: ['cannon_ball', 'cannon', 'cannon_loose', 'cannon_mobile'],
};

/** Splinters thrown off a ship that is hit (GDD §10). */
export const woodSprites: SpriteSeries = {
  kind: 'series',
  folder: 'ship_parts',
  hasRetina: false,
  prefix: 'wood',
  count: 4,
};

/** explosion_1 to 3, large to small: flashes, bursts and the explosion of a sinking ship (GP-29). */
export const explosionSprites: SpriteSeries = {
  kind: 'series',
  folder: 'effects',
  hasRetina: false,
  prefix: 'explosion',
  count: 3,
};

/** Flames on heavily damaged ships (GDD §10). */
export const fireSprites: SpriteSeries = {
  kind: 'series',
  folder: 'effects',
  hasRetina: false,
  prefix: 'fire',
  count: 2,
};

/** Health bars drawn over ships in the arena (GP-24). */
export const shipOverlaySprites: SpriteList = {
  kind: 'list',
  folder: 'ui/hud',
  hasRetina: true,
  names: [
    'health_frame',
    'health_fill_green',
    'health_fill_amber',
    'health_fill_red',
    'enemy_health_frame',
    'enemy_health_fill_green',
    'enemy_health_fill_red',
  ],
};

export const spriteBundles: readonly SpriteBundle[] = [
  {
    id: 'arena',
    groups: [tileSprites],
  },
  {
    id: 'ships',
    groups: [
      shipSprites,
      { kind: 'series', folder: 'ships', hasRetina: false, prefix: 'dinghy_large', count: 3 },
      { kind: 'series', folder: 'ships', hasRetina: false, prefix: 'dinghy_small', count: 3 },
    ],
  },
  {
    id: 'ship-parts',
    groups: [shipPartSprites, woodSprites],
  },
  {
    id: 'effects',
    groups: [explosionSprites, fireSprites],
  },
  {
    id: 'ship-overlay',
    groups: [shipOverlaySprites],
  },
];
