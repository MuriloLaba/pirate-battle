// The contract between the simulation and its Pixi views. A new kind of entity gets a view by adding
// one factory to entity-view-factories.ts; the sync never changes.
import type { Entity } from '../../../domain/world/entity';
import type { StageLayers } from '../stage/game-host';

export interface EntityView {
  /** Copies the entity's current state to its display objects; called once per rendered frame. */
  update(entity: Entity): void;
  /** Removes its display objects; shared textures stay loaded. */
  destroy(): void;
}

export interface EntityViewFactory {
  readonly id: string;
  /** A view for the entity, or `undefined` when this factory does not draw that kind of entity. */
  create(entity: Entity, layers: StageLayers): EntityView | undefined;
}
