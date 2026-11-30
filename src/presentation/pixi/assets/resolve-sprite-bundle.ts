import type { ServedAssetsConfig } from '../../../content/assets/served-assets';
import type { SpriteBundle, SpriteGroup } from '../../../content/assets/sprite-bundles';

/** One file of a sprite at one pixel density. */
export interface SpriteSource {
  /** URL relative to the app base URL. */
  readonly url: string;
  /** 1 for the regular file, 2 for a true 2× file. */
  readonly resolution: 1 | 2;
}

/** One sprite and the densities it is available in, lowest first. */
export interface ResolvedSprite {
  /** Stable texture alias, `<folder>/<file name without extension>`, e.g. `ships/ship_1`. */
  readonly alias: string;
  readonly sources: readonly SpriteSource[];
}

const SPRITE_EXTENSION = '.png';

function fileNamesOf(group: SpriteGroup): readonly string[] {
  switch (group.kind) {
    case 'series':
      return Array.from({ length: group.count }, (_, index) => `${group.prefix}_${index + 1}`);
    case 'list':
      return group.names;
  }
}

/** Expands a bundle's sprite groups into one entry per sprite. */
export function resolveSpriteBundle(
  bundle: SpriteBundle,
  served: Pick<ServedAssetsConfig, 'publicPath' | 'densities'>,
): readonly ResolvedSprite[] {
  return bundle.groups.flatMap((group) =>
    fileNamesOf(group).map((name) => {
      const relativePath = `${group.folder}/${name}${SPRITE_EXTENSION}`;
      const regular: SpriteSource = {
        url: `${served.publicPath}/${served.densities.default}/${relativePath}`,
        resolution: 1,
      };
      const retina: SpriteSource = {
        url: `${served.publicPath}/${served.densities.retina}/${relativePath}`,
        resolution: 2,
      };
      return {
        alias: `${group.folder}/${name}`,
        sources: group.hasRetina ? [regular, retina] : [regular],
      };
    }),
  );
}

/** The best source for a display: the 2× file on high-density screens when one exists. */
export function pickSpriteSource(sprite: ResolvedSprite, devicePixelRatio: number): SpriteSource {
  const wanted = devicePixelRatio > 1.25 ? 2 : 1;
  const exact = sprite.sources.find((source) => source.resolution === wanted);
  const fallback = sprite.sources[0];
  if (exact) return exact;
  if (fallback) return fallback;
  throw new Error(`Sprite "${sprite.alias}" has no source.`);
}
