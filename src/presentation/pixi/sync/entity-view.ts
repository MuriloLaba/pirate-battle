// The contract between the simulation and its Pixi views. A new kind of entity gets a view by adding
// one factory to entity-view-factories.ts; the sync never changes.
import type { Entity } from '../../../domain/world/entity';
import type { SpritePool } from '../pool/sprite-pool';
import type { StageLayers } from '../stage/game-host';

/** What every view of one match draws with. */
export interface ViewContext {
  readonly layers: StageLayers;
  /** Cannonball sprites, reused from one shot to the next (P3.3). */
  readonly cannonballs: SpritePool;
}

/** The frame being drawn. */
export interface ViewFrame {
  /** Feedback time, seconds (feedback-clock.ts): animations read it, never the wall clock. */
  readonly seconds: number;
}

export interface EntityView {
  /** Copies the entity's current state to its display objects; called once per rendered frame. */
  update(entity: Entity, frame: ViewFrame): void;
  /** Removes its display objects; shared textures stay loaded. */
  destroy(): void;
}

export interface EntityViewFactory {
  readonly id: string;
  /** A view for the entity, or `undefined` when this factory does not draw that kind of entity. */
  create(entity: Entity, context: ViewContext): EntityView | undefined;
}
