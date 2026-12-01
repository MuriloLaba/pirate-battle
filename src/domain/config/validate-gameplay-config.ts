// Catches balancing mistakes (a typo in a weapon id, a negative speed) when the config is built,
// instead of in the middle of a match.
import type {
  ArenaConfig,
  GameplayConfig,
  PlayerLoadout,
  ProjectileConfig,
  ShipStats,
  WeaponConfig,
} from './gameplay-config';
import { createIslandGrid } from '../arena/island-grid';

export interface ConfigProblem {
  /** Dotted path of the offending value, e.g. `enemies.shooter.weapon`. */
  readonly path: string;
  readonly message: string;
}

function positive(path: string, value: number, problems: ConfigProblem[]): void {
  if (!Number.isFinite(value) || value <= 0) {
    problems.push({ path, message: `must be a positive number, got ${value}` });
  }
}

function nonNegative(path: string, value: number, problems: ConfigProblem[]): void {
  if (!Number.isFinite(value) || value < 0) {
    problems.push({ path, message: `must be zero or more, got ${value}` });
  }
}

function checkShip(path: string, ship: ShipStats, problems: ConfigProblem[]): void {
  positive(`${path}.maxHealth`, ship.maxHealth, problems);
  positive(`${path}.maxSpeed`, ship.maxSpeed, problems);
  positive(`${path}.acceleration`, ship.acceleration, problems);
  nonNegative(`${path}.drag`, ship.drag, problems);
  positive(`${path}.turnRateDegrees`, ship.turnRateDegrees, problems);
  positive(`${path}.collisionRadius`, ship.collisionRadius, problems);
}

function checkProjectile(path: string, projectile: ProjectileConfig, problems: ConfigProblem[]) {
  positive(`${path}.damage`, projectile.damage, problems);
  positive(`${path}.speed`, projectile.speed, problems);
  positive(`${path}.range`, projectile.range, problems);
  positive(`${path}.radius`, projectile.radius, problems);
}

function checkWeapon(path: string, weapon: WeaponConfig, problems: ConfigProblem[]): void {
  if (!Number.isInteger(weapon.projectileCount) || weapon.projectileCount < 1) {
    problems.push({ path: `${path}.projectileCount`, message: 'must be an integer of 1 or more' });
  }
  nonNegative(`${path}.lateralSpacing`, weapon.lateralSpacing, problems);
  nonNegative(`${path}.muzzleOffset`, weapon.muzzleOffset, problems);
  positive(`${path}.cooldownSeconds`, weapon.cooldownSeconds, problems);
  checkProjectile(`${path}.projectile`, weapon.projectile, problems);
}

function positiveInteger(path: string, value: number, problems: ConfigProblem[]): void {
  if (!Number.isInteger(value) || value <= 0) {
    problems.push({ path, message: `must be a positive integer, got ${value}` });
  }
}

/** Smallest island side, tiles: corner tiles need two cells (presentation/pixi/arena). */
const MIN_ISLAND_TILES = 2;

function checkArena(arena: ArenaConfig, problems: ConfigProblem[]): void {
  positive('arena.tileSize', arena.tileSize, problems);
  positiveInteger('arena.widthTiles', arena.widthTiles, problems);
  positiveInteger('arena.heightTiles', arena.heightTiles, problems);
  if (arena.islands.length === 0) {
    problems.push({ path: 'arena.islands', message: 'needs at least one island (GP-13)' });
  }
  const owner = new Map<number, number>();
  arena.islands.forEach((island, index) => {
    const path = `arena.islands.${index}`;
    const { column, row, widthTiles, heightTiles } = island;
    if (![column, row, widthTiles, heightTiles].every(Number.isInteger)) {
      problems.push({ path, message: 'position and size must be whole tiles' });
      return;
    }
    if (widthTiles < MIN_ISLAND_TILES || heightTiles < MIN_ISLAND_TILES) {
      problems.push({
        path,
        message: `must be at least ${MIN_ISLAND_TILES} × ${MIN_ISLAND_TILES} tiles`,
      });
    }
    // One tile of water along the edge keeps a sailable ring and room for edge spawns (GP-12).
    if (
      column < 1 ||
      row < 1 ||
      column + widthTiles > arena.widthTiles - 1 ||
      row + heightTiles > arena.heightTiles - 1
    ) {
      problems.push({ path, message: 'must leave one tile of water to the arena edge' });
    }
    for (let r = row; r < row + heightTiles; r += 1) {
      for (let c = column; c < column + widthTiles; c += 1) {
        const key = r * arena.widthTiles + c;
        const other = owner.get(key);
        if (other !== undefined && other !== index) {
          problems.push({ path, message: `overlaps arena.islands.${other}` });
          return;
        }
        owner.set(key, index);
      }
    }
  });
}

function checkPlayerSpawn(config: GameplayConfig, problems: ConfigProblem[]): void {
  const { column, row } = config.player.spawnTile;
  const { arena } = config;
  if (column < 0 || row < 0 || column >= arena.widthTiles || row >= arena.heightTiles) {
    problems.push({ path: 'player.spawnTile', message: 'must be inside the arena' });
    return;
  }
  const grid = createIslandGrid(arena);
  for (let r = row - 1; r <= row + 1; r += 1) {
    for (let c = column - 1; c <= column + 1; c += 1) {
      if (grid.isIsland(c, r)) {
        problems.push({
          path: 'player.spawnTile',
          message: 'the spawn cell and its neighbours must be open water',
        });
        return;
      }
    }
  }
}

/** Every problem found; an empty list means the config is usable. */
export function validateGameplayConfig(config: GameplayConfig): readonly ConfigProblem[] {
  const problems: ConfigProblem[] = [];
  const hasWeapon = (id: string) => Object.hasOwn(config.weapons, id);
  const hasEnemy = (id: string) => Object.hasOwn(config.enemies, id);

  positive('simulation.stepSeconds', config.simulation.stepSeconds, problems);
  positive('simulation.maxFrameSeconds', config.simulation.maxFrameSeconds, problems);
  positive('match.sessionSeconds', config.match.sessionSeconds, problems);
  checkArena(config.arena, problems);
  checkShip('player.ship', config.player.ship, problems);
  checkPlayerSpawn(config, problems);

  const loadout = config.player.loadout;
  for (const slot of Object.keys(loadout) as (keyof PlayerLoadout)[]) {
    const id = loadout[slot];
    if (!hasWeapon(id)) {
      problems.push({ path: `player.loadout.${slot}`, message: `unknown weapon "${id}"` });
    }
  }
  for (const [id, weapon] of Object.entries(config.weapons))
    checkWeapon(`weapons.${id}`, weapon, problems);
  for (const [id, enemy] of Object.entries(config.enemies)) {
    checkShip(`enemies.${id}.ship`, enemy.ship, problems);
    nonNegative(`enemies.${id}.contactDamage`, enemy.contactDamage, problems);
    nonNegative(`enemies.${id}.scoreValue`, enemy.scoreValue, problems);
    if (enemy.weapon !== undefined && !hasWeapon(enemy.weapon)) {
      problems.push({ path: `enemies.${id}.weapon`, message: `unknown weapon "${enemy.weapon}"` });
    }
  }

  positive('spawn.intervalSeconds', config.spawn.intervalSeconds, problems);
  positive('spawn.maxAlive', config.spawn.maxAlive, problems);
  nonNegative('spawn.minDistanceFromPlayer', config.spawn.minDistanceFromPlayer, problems);
  for (const [id, weight] of Object.entries(config.spawn.weights)) {
    if (!hasEnemy(id))
      problems.push({ path: `spawn.weights.${id}`, message: `unknown enemy "${id}"` });
    nonNegative(`spawn.weights.${id}`, weight, problems);
  }
  config.spawn.openingSequence.forEach((id, index) => {
    if (!hasEnemy(id)) {
      problems.push({ path: `spawn.openingSequence.${index}`, message: `unknown enemy "${id}"` });
    }
  });

  return problems;
}
