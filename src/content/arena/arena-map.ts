// The arena: 30 × 17 tiles of 64 px (1920 × 1088 px) with five islands (GDD §3). The player starts
// at tile (15, 12) facing north, straight at the small sand island, with open water around them.
// Islands keep the size their tile art is drawn at: sand 3 × 3, grass 4 × 4 (terrain-tiles.ts).
// Visual-only decorations are in arena-decorations.ts.
import type { ArenaConfig, TerrainId } from '../../domain/config/gameplay-config';

export const terrainIds = {
  sand: 'sand' as TerrainId,
  grass: 'grass' as TerrainId,
} as const;

export const arenaMap: ArenaConfig = {
  tileSize: 64,
  widthTiles: 30,
  heightTiles: 17,
  islands: [
    { column: 3, row: 2, widthTiles: 4, heightTiles: 4, terrain: terrainIds.grass },
    { column: 14, row: 5, widthTiles: 3, heightTiles: 3, terrain: terrainIds.sand },
    { column: 22, row: 2, widthTiles: 4, heightTiles: 4, terrain: terrainIds.grass },
    { column: 5, row: 11, widthTiles: 3, heightTiles: 3, terrain: terrainIds.sand },
    { column: 21, row: 10, widthTiles: 4, heightTiles: 4, terrain: terrainIds.grass },
  ],
};
