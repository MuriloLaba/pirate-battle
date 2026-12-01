import type { ServedAssetsConfig } from '../../../content/assets/served-assets';
import type { SpriteBundle, SpriteGroup } from '../../../content/assets/sprite-bundles';

/** One sprite with its URL at each pixel density, relative to the app base URL. */
export interface ResolvedSprite {
  /** Stable texture alias, `<folder>/<file name without extension>`, e.g. `ships/ship_1`. */
  readonly alias: string;
  readonly defaultUrl: string;
  readonly retinaUrl: string;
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

/** Expands a bundle's sprite groups into one entry per file. */
export function resolveSpriteBundle(
  bundle: SpriteBundle,
  served: Pick<ServedAssetsConfig, 'publicPath' | 'densities'>,
): readonly ResolvedSprite[] {
  return bundle.groups.flatMap((group) =>
    fileNamesOf(group).map((name) => {
      const relativePath = `${group.folder}/${name}${SPRITE_EXTENSION}`;
      return {
        alias: `${group.folder}/${name}`,
        defaultUrl: `${served.publicPath}/${served.densities.default}/${relativePath}`,
        retinaUrl: `${served.publicPath}/${served.densities.retina}/${relativePath}`,
      };
    }),
  );
}
