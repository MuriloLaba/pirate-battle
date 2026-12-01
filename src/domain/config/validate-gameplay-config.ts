// Catches balancing mistakes (a typo in a weapon id, a negative speed) when the config is built,
// instead of in the middle of a match.
import type {
  GameplayConfig,
  PlayerLoadout,
  ProjectileConfig,
  ShipStats,
  WeaponConfig,
} from './gameplay-config';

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

/** Every problem found; an empty list means the config is usable. */
export function validateGameplayConfig(config: GameplayConfig): readonly ConfigProblem[] {
  const problems: ConfigProblem[] = [];
  const hasWeapon = (id: string) => Object.hasOwn(config.weapons, id);
  const hasEnemy = (id: string) => Object.hasOwn(config.enemies, id);

  positive('simulation.stepSeconds', config.simulation.stepSeconds, problems);
  positive('simulation.maxFrameSeconds', config.simulation.maxFrameSeconds, problems);
  positive('match.sessionSeconds', config.match.sessionSeconds, problems);
  checkShip('player.ship', config.player.ship, problems);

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
