// Where a ship should head to reach a goal without sailing into an island (GP-09, D39). With a clear
// line to the goal it heads straight there; otherwise it follows the flow field downhill and aims
// at the farthest cell on that path it can see, which smooths the grid's zig-zag.
import { cellAt, cellCentre, type Cell } from '../arena/arena-geometry';
import { getIslandGrid } from '../arena/island-grid';
import type { ArenaConfig } from '../config/gameplay-config';
import { sweepCircleAgainstIslands } from '../collision/sweep-islands';
import type { Vec2 } from '../../shared/math/vec2';
import { canStep, createFlowField, NEIGHBOURS, type FlowField } from './flow-field';

/** Cells of the path checked for a clear line; farther waypoints rarely matter. */
const LOOK_AHEAD_CELLS = 6;
/**
 * Clearance used for the line of sight, as a share of the ship's radius. A ship resting against an
 * island would otherwise never see past it.
 */
const SIGHT_CLEARANCE = 0.9;

export interface Navigator {
  /** Point to steer at now, on the way from `from` to `goal`. */
  waypoint(from: Vec2, radius: number, goal: Vec2): Vec2;
}

/** One per match: it caches the field of the last goal cell, which every enemy shares. */
export function createNavigator(arena: ArenaConfig): Navigator {
  const grid = getIslandGrid(arena);
  const { tileSize } = arena;
  let field: FlowField | undefined;

  const fieldFor = (goal: Cell): FlowField => {
    if (field?.goal.column !== goal.column || field.goal.row !== goal.row) {
      field = createFlowField(grid, goal);
    }
    return field;
  };
  const canSee = (from: Vec2, to: Vec2, radius: number) =>
    sweepCircleAgainstIslands(from, to, radius * SIGHT_CLEARANCE, grid, tileSize) === null;

  return {
    waypoint(from, radius, goal) {
      if (canSee(from, goal, radius)) return goal;
      const flow = fieldFor(cellAt(arena, goal));
      let cell = cellAt(arena, from);
      if (!Number.isFinite(flow.stepsAt(cell.column, cell.row))) return goal;

      let target: Vec2 | undefined;
      for (let walked = 0; walked < LOOK_AHEAD_CELLS; walked += 1) {
        const here = flow.stepsAt(cell.column, cell.row);
        if (here === 0) break;
        const next = NEIGHBOURS.filter((offset) => canStep(grid, cell, offset))
          .map((offset) => ({ column: cell.column + offset.column, row: cell.row + offset.row }))
          .reduce<Cell | undefined>((best, candidate) => {
            const steps = flow.stepsAt(candidate.column, candidate.row);
            if (steps >= here) return best;
            if (best && flow.stepsAt(best.column, best.row) <= steps) return best;
            return candidate;
          }, undefined);
        if (!next) break;
        cell = next;
        const centre = cellCentre(arena, cell);
        // The first step is always a target, so a ship pressed against an island still moves on.
        if (target === undefined || canSee(from, centre, radius)) target = centre;
        else break;
      }
      return target ?? goal;
    },
  };
}
