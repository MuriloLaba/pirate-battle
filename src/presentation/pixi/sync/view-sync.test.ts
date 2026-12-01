import { describe, expect, it } from 'vitest';

import {
  createWorld,
  markForRemoval,
  spawnEntity,
  flushRemovals,
} from '../../../domain/world/world';
import type { EntityViewFactory, ViewContext } from './entity-view';
import { createViewSync } from './view-sync';

const context = {} as ViewContext;
const frame = { seconds: 0 };

function recordingFactory(log: string[]): EntityViewFactory {
  return {
    id: 'faction-view',
    create(entity) {
      if (!entity.faction) return undefined;
      log.push(`create ${entity.id}`);
      return {
        update: (current) => log.push(`update ${current.id}`),
        destroy: () => log.push(`destroy ${entity.id}`),
      };
    },
  };
}

describe('view sync', () => {
  it('creates a view once per drawable entity and updates it every frame', () => {
    const log: string[] = [];
    const world = createWorld();
    const ship = spawnEntity(world, { faction: 'player' });
    spawnEntity(world, {});
    const views = createViewSync(world, context, [recordingFactory(log)]);

    views.sync(frame);
    views.sync(frame);

    expect(log).toEqual([`create ${ship.id}`, `update ${ship.id}`, `update ${ship.id}`]);
    expect(views.size).toBe(1);
  });

  it('destroys the view of a removed entity, and every view on destroy', () => {
    const log: string[] = [];
    const world = createWorld();
    const first = spawnEntity(world, { faction: 'player' });
    const second = spawnEntity(world, { faction: 'enemy' });
    const views = createViewSync(world, context, [recordingFactory(log)]);
    views.sync(frame);

    markForRemoval(world, first.id);
    flushRemovals(world);
    views.sync(frame);
    expect(log).toContain(`destroy ${first.id}`);
    expect(views.size).toBe(1);

    views.destroy();
    expect(log.at(-1)).toBe(`destroy ${second.id}`);
    expect(views.size).toBe(0);
  });
});
