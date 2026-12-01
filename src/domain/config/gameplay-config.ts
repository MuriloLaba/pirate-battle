// The single typed gameplay configuration (SC-07). Every balancing number lives in one instance of
// this type (defaults in src/content/gameplay/); systems read it and never hard-code numbers.
// Units: world px, seconds of simulation time, degrees for angles (converted once by the systems).
import type { Brand } from '../../shared/ids/brand';
import type { BehaviourConfig } from '../enemy/behaviour-config';

export type WeaponId = Brand<string, 'WeaponId'>;
export type EnemyTypeId = Brand<string, 'EnemyTypeId'>;

export interface SimulationConfig {
  /** Fixed simulation step, in seconds (D06). */
  readonly stepSeconds: number;
  /** Longest real frame fed to the loop, in seconds; longer stalls are dropped (D28). */
  readonly maxFrameSeconds: number;
}

/** Look of an island's tiles; presentation maps it to tile art. Every terrain blocks (GP-13). */
export type TerrainId = Brand<string, 'TerrainId'>;

/** A rectangular island of whole tiles. Its cells block ships and projectiles (GP-13). */
export interface IslandConfig {
  /** Top-left cell, in tiles from the arena's top-left corner. */
  readonly column: number;
  readonly row: number;
  readonly widthTiles: number;
  readonly heightTiles: number;
  readonly terrain: TerrainId;
}

export interface ArenaConfig {
  /** Side of one square tile, px. */
  readonly tileSize: number;
  readonly widthTiles: number;
  readonly heightTiles: number;
  /** Never overlapping, and at least one tile of water from the arena edge. */
  readonly islands: readonly IslandConfig[];
}

export interface ShipStats {
  readonly maxHealth: number;
  /** Top speed, px/s. */
  readonly maxSpeed: number;
  /** Speed gained per second while sailing forward, px/s². */
  readonly acceleration: number;
  /** Fraction of speed lost per second when not sailing forward, 1/s. */
  readonly drag: number;
  /** Degrees per second. */
  readonly turnRateDegrees: number;
  /** Collision circle radius, px. */
  readonly collisionRadius: number;
}

export interface ProjectileConfig {
  readonly damage: number;
  /** px/s. */
  readonly speed: number;
  /** Distance travelled before it expires, px (lifetime = range / speed). */
  readonly range: number;
  /** Collision radius, px. */
  readonly radius: number;
}

export interface WeaponConfig {
  /** Projectiles per shot, fired side by side. */
  readonly projectileCount: number;
  /** Distance between neighbouring projectiles of one shot, px. */
  readonly lateralSpacing: number;
  /** Firing direction relative to the ship's heading, degrees, clockwise positive. */
  readonly angleDegrees: number;
  /** Distance from the ship's centre where projectiles appear, px. */
  readonly muzzleOffset: number;
  readonly cooldownSeconds: number;
  readonly projectile: ProjectileConfig;
}

/** Which weapon each fire control triggers. */
export interface PlayerLoadout {
  readonly front: WeaponId;
  readonly left: WeaponId;
  readonly right: WeaponId;
}

export interface PlayerConfig {
  readonly ship: ShipStats;
  readonly loadout: PlayerLoadout;
  /** Spawn point, in tiles from the top-left corner (centre of the tile). */
  readonly spawnTile: { readonly column: number; readonly row: number };
  /** Spawn heading, degrees. */
  readonly spawnHeadingDegrees: number;
}

export interface EnemyTypeConfig {
  readonly ship: ShipStats;
  readonly behaviour: BehaviourConfig;
  /** Weapon it fires, if any. */
  readonly weapon?: WeaponId;
  /** Damage dealt to the player on contact (Chaser ram), 0 for none. */
  readonly contactDamage: number;
  /** Points the player earns for destroying it with its weapons. */
  readonly scoreValue: number;
}

export interface SpawnConfig {
  /** Seconds between spawns; overridden by the player's options (SC-02). */
  readonly intervalSeconds: number;
  /** Relative chance of each enemy type per spawn. */
  readonly weights: Readonly<Record<EnemyTypeId, number>>;
  /** Types of the first spawns, in order, so every type appears early (GP-10). */
  readonly openingSequence: readonly EnemyTypeId[];
  /** No spawn closer than this to the player, px (GP-12). */
  readonly minDistanceFromPlayer: number;
  /** Spawns wait while this many enemies are alive. */
  readonly maxAlive: number;
}

export interface MatchRulesConfig {
  /** Active play time, seconds; overridden by the player's options (GP-19). */
  readonly sessionSeconds: number;
}

export interface GameplayConfig {
  readonly simulation: SimulationConfig;
  readonly arena: ArenaConfig;
  readonly match: MatchRulesConfig;
  readonly player: PlayerConfig;
  readonly weapons: Readonly<Record<WeaponId, WeaponConfig>>;
  readonly enemies: Readonly<Record<EnemyTypeId, EnemyTypeConfig>>;
  readonly spawn: SpawnConfig;
}
