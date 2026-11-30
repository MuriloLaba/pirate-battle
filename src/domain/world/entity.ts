// An entity is an id plus optional components (D05). Systems query by the components they need.
import type { Brand } from '../../shared/ids/brand';
import type { CircleCollider, Faction, Health, Transform } from './components';

export type EntityId = Brand<number, 'EntityId'>;

export interface Entity {
  readonly id: EntityId;
  transform?: Transform;
  faction?: Faction;
  health?: Health;
  collider?: CircleCollider;
}

/** Everything an entity can carry, without its id. */
export type EntityComponents = Omit<Entity, 'id'>;

export type ComponentKey = keyof EntityComponents;

/** An entity proven to have the components `Key`. */
export type EntityWith<Key extends ComponentKey> = Entity & Required<Pick<Entity, Key>>;
