// Order of the systems in a step (ARCHITECTURE §4). The order is data: a new system adds its id at
// the right position and the pipeline sorts whatever systems a match provides by this list.
import type { StepContext, System } from './system';
import { flushRemovals, type World } from './world';

export const pipelineOrder = [
  'player-control',
  'enemy-behaviour',
  'movement',
  'island-collision',
  'weapons',
  'projectiles',
  'hits',
  'contact-damage',
  'destruction',
  'spawning',
  'match-rules',
] as const;

export class UnknownSystemError extends Error {
  constructor(id: string) {
    super(`System "${id}" has no position in pipelineOrder.`);
    this.name = 'UnknownSystemError';
  }
}

export class DuplicateSystemError extends Error {
  constructor(id: string) {
    super(`System "${id}" was registered twice.`);
    this.name = 'DuplicateSystemError';
  }
}

export interface Pipeline {
  readonly systems: readonly System[];
}

/** Sorts systems by `order`; every system must appear in it exactly once. */
export function createPipeline(
  systems: readonly System[],
  order: readonly string[] = pipelineOrder,
): Pipeline {
  const seen = new Set<string>();
  for (const system of systems) {
    if (!order.includes(system.id)) throw new UnknownSystemError(system.id);
    if (seen.has(system.id)) throw new DuplicateSystemError(system.id);
    seen.add(system.id);
  }
  const sorted = [...systems].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  return { systems: sorted };
}

/**
 * Runs one fixed step. The phase is checked before each system, so a system that ends the match
 * stops every later one in the same step. Match time only advances in steps that began running,
 * so the clock stops with the match (GP-22).
 */
export function stepWorld(pipeline: Pipeline, world: World, context: StepContext): void {
  const wasRunning = world.phase === 'running';
  for (const system of pipeline.systems) {
    if (system.phases.includes(world.phase)) system.step(world, context);
  }
  flushRemovals(world);
  if (!wasRunning) return;
  world.elapsedSeconds += context.dt;
  world.stepCount += 1;
}
