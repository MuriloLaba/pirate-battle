// An entity is an id plus optional components (D05). Systems query by the components they need.
// A system that owns a new kind of state adds one optional field here (CODE_STANDARDS §4).
import type { Brand } from '../../shared/ids/brand';
import type { Armament } from '../combat/armament';
import type { Ram } from '../combat/ram';
import type { Pilot } from '../enemy/pilot';
import type { Wreck } from '../health/wreck';
import type { Helm } from '../movement/helm';
import type { Motion } from '../movement/motion';
import type { Projectile } from '../projectile/projectile';
import type { Ship } from '../ship/ship';
import type { CircleCollider, Faction, Health, Transform } from './components';

export type EntityId = Brand<number, 'EntityId'>;

export interface Entity {
  readonly id: EntityId;
  transform?: Transform;
  faction?: Faction;
  health?: Health;
  collider?: CircleCollider;
  ship?: Ship;
  motion?: Motion;
  helm?: Helm;
  armament?: Armament;
  projectile?: Projectile;
  ram?: Ram;
  pilot?: Pilot;
  wreck?: Wreck;
}

/** Everything an entity can carry, without its id. */
export type EntityComponents = Omit<Entity, 'id'>;

export type ComponentKey = keyof EntityComponents;

/** An entity proven to have the components `Key`. */
export type EntityWith<Key extends ComponentKey> = Entity & Required<Pick<Entity, Key>>;

/** True when `entity` carries every listed component. */
export function hasComponents<Key extends ComponentKey>(
  entity: Entity,
  ...keys: readonly Key[]
): entity is EntityWith<Key> {
  return keys.every((key) => entity[key] !== undefined);
}
