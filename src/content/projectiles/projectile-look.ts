// How a projectile in flight looks. Trails and per-weapon looks join in P3.3.
import { shipPartSprites, type SpriteList } from '../assets/sprite-bundles';

export interface ProjectileLook {
  readonly sprites: SpriteList;
  readonly sprite: string;
}

export const projectileLook: ProjectileLook = { sprites: shipPartSprites, sprite: 'cannon_ball' };
