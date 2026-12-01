import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { servedAssetsConfig } from '../../../content/assets/served-assets';
import { spriteBundles } from '../../../content/assets/sprite-bundles';
import { pickSpriteSource, resolveSpriteBundle } from './resolve-sprite-bundle';

const allSprites = spriteBundles.flatMap((bundle) =>
  resolveSpriteBundle(bundle, servedAssetsConfig),
);

const served = {
  publicPath: 'served',
  densities: { default: 'png/default', retina: 'png/retina' },
} as const;

/** Path of a served URL inside the served copy, e.g. `png/default/ships/ship_1.png`. */
function servedRelativePathOf(url: string): string {
  return url.slice(servedAssetsConfig.publicPath.length + 1);
}

function sourceFileOf(url: string): string {
  return join(servedAssetsConfig.sourceDir, servedRelativePathOf(url));
}

/** Width and height from the PNG IHDR chunk (bytes 16 to 23), no image library needed. */
function pngSize(path: string): readonly [number, number] {
  const header = readFileSync(path).subarray(0, 24);
  return [header.readUInt32BE(16), header.readUInt32BE(20)];
}

describe('resolveSpriteBundle', () => {
  it('expands a series with both densities when the group has true 2x files', () => {
    const [first] = resolveSpriteBundle(
      {
        id: 'test',
        groups: [{ kind: 'series', folder: 'tiles', hasRetina: true, prefix: 'tile', count: 2 }],
      },
      served,
    );

    expect(first).toEqual({
      alias: 'tiles/tile_1',
      sources: [
        { url: 'served/png/default/tiles/tile_1.png', resolution: 1 },
        { url: 'served/png/retina/tiles/tile_1.png', resolution: 2 },
      ],
    });
  });

  it('offers only the 1x file when the group has no true 2x files (D29)', () => {
    const [first] = resolveSpriteBundle(
      { id: 'test', groups: [{ kind: 'list', folder: 'ships', hasRetina: false, names: ['a'] }] },
      served,
    );

    expect(first?.sources).toEqual([{ url: 'served/png/default/ships/a.png', resolution: 1 }]);
  });

  it('picks 2x only on high-density screens and when available', () => {
    const both = {
      alias: 'x',
      sources: [
        { url: 'one.png', resolution: 1 },
        { url: 'two.png', resolution: 2 },
      ],
    } as const;
    const single = { alias: 'y', sources: [{ url: 'one.png', resolution: 1 }] } as const;

    expect(pickSpriteSource(both, 1).url).toBe('one.png');
    expect(pickSpriteSource(both, 2).url).toBe('two.png');
    expect(pickSpriteSource(single, 3).url).toBe('one.png');
  });

  it('keeps bundle ids and texture aliases unique', () => {
    const bundleIds = spriteBundles.map((bundle) => bundle.id);
    const aliases = allSprites.map((sprite) => sprite.alias);

    expect(new Set(bundleIds).size).toBe(bundleIds.length);
    expect(new Set(aliases).size).toBe(aliases.length);
  });

  it('points every source at an existing upstream file that the sync copies', () => {
    const urls = allSprites.flatMap((sprite) => sprite.sources.map((source) => source.url));
    const missing = urls.map(sourceFileOf).filter((path) => !existsSync(path));
    const notServed = urls
      .map(servedRelativePathOf)
      .filter((path) => !servedAssetsConfig.include.some((entry) => path.startsWith(`${entry}/`)));

    expect(missing).toEqual([]);
    expect(notServed).toEqual([]);
  });

  it('declares 2x only where the retina file is exactly twice the size', () => {
    const wrong = allSprites.flatMap((sprite) => {
      const [regular, retina] = sprite.sources;
      if (!regular || !retina) return [];
      const [w, h] = pngSize(sourceFileOf(regular.url));
      const [rw, rh] = pngSize(sourceFileOf(retina.url));
      return rw === w * 2 && rh === h * 2 ? [] : [`${sprite.alias}: ${w}x${h} -> ${rw}x${rh}`];
    });

    expect(wrong).toEqual([]);
  });
});
