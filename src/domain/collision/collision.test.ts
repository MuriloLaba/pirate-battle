import { describe, expect, it } from 'vitest';

import type { TerrainId } from '../config/gameplay-config';
import { createIslandGrid } from '../arena/island-grid';
import { pushCircleOutOfIslands } from './circle-vs-islands';
import { createSpatialHash } from './spatial-hash';
import { sweepCircleAgainstIslands } from './sweep-islands';

const tileSize = 64;
// Island cells: columns 2 to 4, row 2 (x 128..320, y 128..192), and column 6, rows 1 to 3.
const grid = createIslandGrid({
  tileSize,
  widthTiles: 10,
  heightTiles: 6,
  islands: [
    { column: 2, row: 2, widthTiles: 3, heightTiles: 1, terrain: 'sand' as TerrainId },
    { column: 6, row: 1, widthTiles: 1, heightTiles: 3, terrain: 'sand' as TerrainId },
  ],
});

describe('ship against islands (GP-05, GP-09)', () => {
  it('pushes out along the contact normal and keeps the motion along the shore', () => {
    const pushed = pushCircleOutOfIslands({ x: 200, y: 110 }, 28, grid, tileSize);
    expect(pushed.x).toBeCloseTo(200);
    expect(pushed.y).toBeCloseTo(100);
  });

  it('rounds island corners', () => {
    const pushed = pushCircleOutOfIslands({ x: 120, y: 120 }, 28, grid, tileSize);
    expect(Math.hypot(pushed.x - 128, pushed.y - 128)).toBeCloseTo(28);
  });

  it('moves a centre caught inside an island out through its nearest open side', () => {
    const pushed = pushCircleOutOfIslands({ x: 200, y: 182 }, 28, grid, tileSize);
    expect(pushed).toEqual({ x: 200, y: 192 + 28 });
  });

  it('leaves a circle in open water untouched', () => {
    const free = { x: 500, y: 330 };
    expect(pushCircleOutOfIslands(free, 28, grid, tileSize)).toBe(free);
  });
});

describe('projectile sweep against islands (no tunnelling)', () => {
  it('finds the first contact along a fast path', () => {
    const t = sweepCircleAgainstIslands({ x: 200, y: 20 }, { x: 200, y: 220 }, 5, grid, tileSize);
    expect(t).toBeCloseTo((128 - 5 - 20) / 200);
  });

  it('catches a path that crosses a one-tile-wide island inside one step', () => {
    const t = sweepCircleAgainstIslands({ x: 370, y: 150 }, { x: 460, y: 150 }, 5, grid, tileSize);
    expect(t).toBeCloseTo((384 - 5 - 370) / 90);
  });

  it('misses islands it never reaches', () => {
    expect(
      sweepCircleAgainstIslands({ x: 20, y: 300 }, { x: 600, y: 300 }, 5, grid, tileSize),
    ).toBeNull();
  });
});

describe('spatial hash', () => {
  it('finds circles near a rectangle, each once, and forgets them on clear', () => {
    const hash = createSpatialHash<number>(100);
    hash.insert(1, { x: 50, y: 50 }, 80);
    hash.insert(2, { x: 450, y: 450 }, 10);
    const out: number[] = [];

    expect(hash.query({ x: 0, y: 0, width: 220, height: 220 }, out)).toEqual([1]);
    expect(hash.query({ x: 400, y: 400, width: 10, height: 10 }, out)).toEqual([2]);
    expect(hash.query({ x: 700, y: 700, width: 10, height: 10 }, out)).toEqual([]);

    hash.clear();
    expect(hash.query({ x: 0, y: 0, width: 500, height: 500 }, out)).toEqual([]);
  });

  it('handles negative coordinates', () => {
    const hash = createSpatialHash<number>(64);
    hash.insert(7, { x: -100, y: -40 }, 5);
    expect(hash.query({ x: -110, y: -50, width: 20, height: 20 }, [])).toEqual([7]);
  });
});
