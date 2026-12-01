// Rocks and plants drawn on the islands of the default map. Visual only: they never block (GDD §3).
// Tiles are files of the tile series; every decoration must sit on an island cell (tested).

export interface Decoration {
  readonly tile: number;
  readonly column: number;
  readonly row: number;
}

const rock = { small: 49, large: 50, flat: 51 } as const;
const mossyRock = { small: 65, large: 66, flat: 67 } as const;
const plant = { sprout: 70, palm: 71, bush: 72 } as const;

export const arenaDecorations: readonly Decoration[] = [
  { tile: plant.palm, column: 4, row: 3 },
  { tile: mossyRock.large, column: 6, row: 3 },
  { tile: plant.bush, column: 5, row: 4 },
  { tile: rock.large, column: 15, row: 6 },
  { tile: plant.palm, column: 24, row: 3 },
  { tile: plant.sprout, column: 23, row: 4 },
  { tile: rock.small, column: 6, row: 12 },
  { tile: mossyRock.flat, column: 23, row: 12 },
  { tile: plant.palm, column: 22, row: 12 },
  { tile: rock.flat, column: 5, row: 13 },
  { tile: mossyRock.small, column: 24, row: 12 },
];
