// Steps of water between every cell and one goal cell, found by a breadth-first search over the
// arena grid (D39). Ships follow it downhill around islands; diagonal steps that would cut an
// island's corner are not allowed.
import type { Cell } from '../arena/arena-geometry';
import type { IslandGrid } from '../arena/island-grid';

export interface FlowField {
  readonly goal: Cell;
  /** Steps from the cell to the goal; `Infinity` for islands, cells outside and cut-off water. */
  stepsAt(column: number, row: number): number;
}

/** Neighbour offsets, orthogonal first so ties prefer straight moves (deterministic). */
export const NEIGHBOURS: readonly Cell[] = [
  { column: 0, row: -1 },
  { column: 1, row: 0 },
  { column: 0, row: 1 },
  { column: -1, row: 0 },
  { column: 1, row: -1 },
  { column: 1, row: 1 },
  { column: -1, row: 1 },
  { column: -1, row: -1 },
];

function isWater(grid: IslandGrid, column: number, row: number): boolean {
  return (
    column >= 0 &&
    row >= 0 &&
    column < grid.columns &&
    row < grid.rows &&
    !grid.isIsland(column, row)
  );
}

/** Whether a ship may move from `cell` by `offset`: water, and no island corner cut diagonally. */
export function canStep(grid: IslandGrid, cell: Cell, offset: Cell): boolean {
  const column = cell.column + offset.column;
  const row = cell.row + offset.row;
  if (!isWater(grid, column, row)) return false;
  if (offset.column === 0 || offset.row === 0) return true;
  return (
    isWater(grid, cell.column + offset.column, cell.row) &&
    isWater(grid, cell.column, cell.row + offset.row)
  );
}

export function createFlowField(grid: IslandGrid, goal: Cell): FlowField {
  const { columns, rows } = grid;
  const steps = new Float64Array(columns * rows).fill(Infinity);
  const index = (column: number, row: number) => row * columns + column;
  if (isWater(grid, goal.column, goal.row)) {
    const queue: Cell[] = [goal];
    steps[index(goal.column, goal.row)] = 0;
    // The queue grows while it is walked: breadth-first order.
    for (const cell of queue) {
      const next = (steps[index(cell.column, cell.row)] ?? Infinity) + 1;
      for (const offset of NEIGHBOURS) {
        if (!canStep(grid, cell, offset)) continue;
        const column = cell.column + offset.column;
        const row = cell.row + offset.row;
        if ((steps[index(column, row)] ?? 0) <= next) continue;
        steps[index(column, row)] = next;
        queue.push({ column, row });
      }
    }
  }
  return {
    goal,
    stepsAt(column, row) {
      if (column < 0 || row < 0 || column >= columns || row >= rows) return Infinity;
      return steps[index(column, row)] ?? Infinity;
    },
  };
}
