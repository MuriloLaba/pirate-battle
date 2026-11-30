import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { servedAssetsConfig } from '../../../content/assets/served-assets';
import { spriteBundles } from '../../../content/assets/sprite-bundles';
import { resolveSpriteBundle } from './resolve-sprite-bundle';

const allSprites = spriteBundles.flatMap((bundle) =>
  resolveSpriteBundle(bundle, servedAssetsConfig),
);

/** Path of a served URL inside the served copy, e.g. `png/default/ships/ship_1.png`. */
function servedRelativePathOf(url: string): string {
  return url.slice(servedAssetsConfig.publicPath.length + 1);
}

describe('resolveSpriteBundle', () => {
  it('expands a series into numbered files at both densities', () => {
    const sprites = resolveSpriteBundle(
      { id: 'test', groups: [{ kind: 'series', folder: 'ships', prefix: 'ship', count: 2 }] },
      { publicPath: 'served', densities: { default: 'png/default', retina: 'png/retina' } },
    );

    expect(sprites).toEqual([
      {
        alias: 'ships/ship_1',
        defaultUrl: 'served/png/default/ships/ship_1.png',
        retinaUrl: 'served/png/retina/ships/ship_1.png',
      },
      {
        alias: 'ships/ship_2',
        defaultUrl: 'served/png/default/ships/ship_2.png',
        retinaUrl: 'served/png/retina/ships/ship_2.png',
      },
    ]);
  });

  it('keeps bundle ids and texture aliases unique', () => {
    const bundleIds = spriteBundles.map((bundle) => bundle.id);
    const aliases = allSprites.map((sprite) => sprite.alias);

    expect(new Set(bundleIds).size).toBe(bundleIds.length);
    expect(new Set(aliases).size).toBe(aliases.length);
  });

  it('points every sprite at an existing upstream file at both densities', () => {
    const missing = allSprites
      .flatMap((sprite) => [sprite.defaultUrl, sprite.retinaUrl])
      .map((url) => join(servedAssetsConfig.sourceDir, servedRelativePathOf(url)))
      .filter((path) => !existsSync(path));

    expect(missing).toEqual([]);
  });

  it('only references files that the asset sync copies', () => {
    const notServed = allSprites
      .flatMap((sprite) => [sprite.defaultUrl, sprite.retinaUrl])
      .map(servedRelativePathOf)
      .filter(
        (path) => !servedAssetsConfig.include.some((entry) => path.startsWith(`${entry}/`)),
      );

    expect(notServed).toEqual([]);
  });
});
