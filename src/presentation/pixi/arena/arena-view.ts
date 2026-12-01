// Draws the arena from its config (ST-03, P3.1): tiled water, islands from their terrain's tile art,
// then the visual-only decorations. Static: built once per match, never updated.
import { Container, Sprite, Texture, TilingSprite } from 'pixi.js';

import { tileSprites } from '../../../content/assets/sprite-bundles';
import { arenaDecorations, type Decoration } from '../../../content/arena/arena-decorations';
import { terrainTiles, waterTile, type TerrainTiles } from '../../../content/arena/terrain-tiles';
import type { ArenaConfig, TerrainId } from '../../../domain/config/gameplay-config';
import { seriesAlias } from '../assets/resolve-sprite-bundle';
import type { StageLayers } from '../stage/game-host';
import { islandTileLayout } from './island-tile-layout';

export class MissingTerrainTilesError extends Error {
  constructor(terrain: TerrainId) {
    super(`No tile art for terrain "${terrain}" in content/arena/terrain-tiles.ts.`);
    this.name = 'MissingTerrainTilesError';
  }
}

export interface ArenaView {
  destroy(): void;
}

function tilesOf(terrain: TerrainId): TerrainTiles {
  const tiles = Object.hasOwn(terrainTiles, terrain) ? terrainTiles[terrain] : undefined;
  if (!tiles) throw new MissingTerrainTilesError(terrain);
  return tiles;
}

function tileSprite(tile: number, column: number, row: number, tileSize: number): Sprite {
  const sprite = new Sprite(Texture.from(seriesAlias(tileSprites, tile)));
  sprite.position.set(column * tileSize, row * tileSize);
  sprite.setSize(tileSize, tileSize);
  return sprite;
}

export function createArenaView(
  arena: ArenaConfig,
  layers: StageLayers,
  decorations: readonly Decoration[] = arenaDecorations,
): ArenaView {
  const { tileSize } = arena;
  const water = new TilingSprite({
    texture: Texture.from(seriesAlias(tileSprites, waterTile)),
    width: arena.widthTiles * tileSize,
    height: arena.heightTiles * tileSize,
  });
  layers.water.addChild(water);

  const land = new Container({ label: 'islands' });
  for (const island of arena.islands) {
    for (const placed of islandTileLayout(island, tilesOf(island.terrain))) {
      land.addChild(tileSprite(placed.tile, placed.column, placed.row, tileSize));
    }
  }
  for (const decoration of decorations) {
    land.addChild(tileSprite(decoration.tile, decoration.column, decoration.row, tileSize));
  }
  layers.islands.addChild(land);

  return {
    destroy() {
      // Textures are shared across matches (AR-05): only the display objects go.
      water.destroy();
      land.destroy({ children: true });
    },
  };
}
