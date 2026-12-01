// Keeps one view per drawable entity (P3.6 groundwork): creates views for new entities, updates every
// view from the simulation, and destroys views whose entity is gone. Runs once per rendered frame,
// after the simulation steps and before Pixi draws.
import type { EntityId } from '../../../domain/world/entity';
import type { World } from '../../../domain/world/world';
import type { StageLayers } from '../stage/game-host';
import type { EntityView, EntityViewFactory } from './entity-view';

export interface ViewSync {
  sync(): void;
  /** Destroys every view. */
  destroy(): void;
  /** Number of live views, for tests and leak checks. */
  readonly size: number;
}

export function createViewSync(
  world: Readonly<World>,
  layers: StageLayers,
  factories: readonly EntityViewFactory[],
): ViewSync {
  const views = new Map<EntityId, EntityView>();
  /** Entities no factory draws, so they are not offered again every frame. */
  const viewless = new Set<EntityId>();

  return {
    sync() {
      for (const [id, view] of views) {
        if (world.entities.has(id)) continue;
        view.destroy();
        views.delete(id);
      }
      for (const id of viewless) if (!world.entities.has(id)) viewless.delete(id);

      for (const entity of world.entities.values()) {
        let view = views.get(entity.id);
        if (!view && !viewless.has(entity.id)) {
          for (const factory of factories) {
            view = factory.create(entity, layers);
            if (view) break;
          }
          if (view) views.set(entity.id, view);
          else viewless.add(entity.id);
        }
        view?.update(entity);
      }
    },
    destroy() {
      for (const view of views.values()) view.destroy();
      views.clear();
      viewless.clear();
    },
    get size() {
      return views.size;
    },
  };
}
