// Sprites the Pixi arena loads, grouped in bundles that load together (ARCHITECTURE §6).
// Folder and file names follow assets/png/<density>/ (see docs/assets/ASSET_CATALOG.md).

/** Files `<prefix>_1.png` to `<prefix>_<count>.png` in one folder. */
export interface SpriteSeries {
  readonly kind: 'series';
  readonly folder: string;
  readonly prefix: string;
  readonly count: number;
}

/** Explicitly named files `<name>.png` in one folder. */
export interface SpriteList {
  readonly kind: 'list';
  readonly folder: string;
  readonly names: readonly string[];
}

export type SpriteGroup = SpriteSeries | SpriteList;

export interface SpriteBundle {
  readonly id: string;
  readonly groups: readonly SpriteGroup[];
}

export const spriteBundles: readonly SpriteBundle[] = [
  {
    id: 'arena',
    groups: [{ kind: 'series', folder: 'tiles', prefix: 'tile', count: 96 }],
  },
  {
    id: 'ships',
    groups: [
      // ship_N: colour = (N - 1) mod 6, damage stage = floor((N - 1) / 6), see D13.
      { kind: 'series', folder: 'ships', prefix: 'ship', count: 24 },
      { kind: 'series', folder: 'ships', prefix: 'dinghy_large', count: 3 },
      { kind: 'series', folder: 'ships', prefix: 'dinghy_small', count: 3 },
    ],
  },
  {
    id: 'ship-parts',
    groups: [
      {
        kind: 'list',
        folder: 'ship_parts',
        names: ['cannon_ball', 'cannon', 'cannon_loose', 'cannon_mobile'],
      },
      { kind: 'series', folder: 'ship_parts', prefix: 'wood', count: 4 },
    ],
  },
  {
    id: 'effects',
    groups: [
      { kind: 'series', folder: 'effects', prefix: 'explosion', count: 3 },
      { kind: 'series', folder: 'effects', prefix: 'fire', count: 2 },
    ],
  },
  {
    id: 'ship-overlay',
    groups: [
      {
        kind: 'list',
        folder: 'ui/hud',
        names: [
          'health_frame',
          'health_fill_green',
          'health_fill_amber',
          'health_fill_red',
          'enemy_health_frame',
          'enemy_health_fill_green',
          'enemy_health_fill_red',
        ],
      },
    ],
  },
];
