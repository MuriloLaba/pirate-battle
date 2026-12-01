// Ship hull stats per role. The sprites are 66 × 113 px, so a 28 px circle covers the hull's
// middle without making the bow and stern feel sticky. Reasoning: docs/planning/GDD.md §5 and §7.
import type { ShipStats } from '../../domain/config/gameplay-config';

export const playerShip: ShipStats = {
  maxHealth: 100,
  maxSpeed: 150,
  acceleration: 300,
  drag: 1.5,
  turnRateDegrees: 150,
  collisionRadius: 28,
};

export const chaserShip: ShipStats = {
  maxHealth: 30,
  maxSpeed: 125,
  acceleration: 260,
  drag: 1.5,
  turnRateDegrees: 140,
  collisionRadius: 28,
};

export const shooterShip: ShipStats = {
  maxHealth: 50,
  maxSpeed: 90,
  acceleration: 200,
  drag: 1.5,
  turnRateDegrees: 100,
  collisionRadius: 28,
};
