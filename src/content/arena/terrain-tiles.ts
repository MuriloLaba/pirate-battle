// Tile art of the arena (P3.1, D32). Numbers are files of the tile series (content/assets/
// sprite-bundles.ts): tile_N sits at column (N - 1) mod 16, row floor((N - 1) / 16) of the sheet.
// Each terrain is a 9-slice: corners, edges repeated along the sides, and a centre pattern. The
// sheet draws each island as one block whose inner tiles were measured not to repeat cleanly, so
// each terrain keeps its drawn size (fixedSize); art that tiles could drop it.
import type { TerrainId } from '../../domain/config/gameplay-config';
import { terrainIds } from './arena-map';

export interface TerrainTiles {
  readonly corners: {
    readonly topLeft: number;
    readonly topRight: number;
    readonly bottomLeft: number;
    readonly bottomRight: number;
  };
  /** Repeated along each side, starting next to the corner. */
  readonly edges: {
    readonly top: readonly number[];
    readonly bottom: readonly number[];
    readonly left: readonly number[];
    readonly right: readonly number[];
  };
  /** Rows of tiles repeated across the inside, starting next to the top-left corner. */
  readonly centre: readonly (readonly number[])[];
  /** The only island size the art joins without seams; absent when any size works. */
  readonly fixedSize?: { readonly widthTiles: number; readonly heightTiles: number };
}

/** Open water, tiled over the whole arena. */
export const waterTile = 73;

export const terrainTiles: Readonly<Record<TerrainId, TerrainTiles>> = {
  // The 3 × 3 sand island at the sheet's top-left.
  [terrainIds.sand]: {
    corners: { topLeft: 1, topRight: 3, bottomLeft: 33, bottomRight: 35 },
    edges: { top: [2], bottom: [34], left: [17], right: [19] },
    centre: [[18]],
    // Its top and bottom edges show a seam when repeated side by side.
    fixedSize: { widthTiles: 3, heightTiles: 3 },
  },
  // The 4 × 4 grass island with a sand rim, columns 5 to 8 of the sheet. Its centre tiles join only
  // in their original 2 × 2 (measured: repeated, their edges differ 5 to 20 times more), so grass
  // islands keep that exact size.
  [terrainIds.grass]: {
    corners: { topLeft: 6, topRight: 9, bottomLeft: 54, bottomRight: 57 },
    edges: { top: [7, 8], bottom: [55, 56], left: [22, 38], right: [25, 41] },
    centre: [
      [23, 24],
      [39, 40],
    ],
    fixedSize: { widthTiles: 4, heightTiles: 4 },
  },
};
