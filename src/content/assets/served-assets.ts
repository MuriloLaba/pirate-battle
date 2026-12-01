// Which upstream files are served at runtime and where. The same JSON drives scripts/sync-assets.mjs,
// so the served path exists in exactly one place.
import servedAssets from './served-assets.json';

export interface ServedAssetsConfig {
  /** Read-only upstream folder, relative to the repository root. */
  readonly sourceDir: string;
  /** Generated copy served by Vite, relative to the repository root (git-ignored). */
  readonly targetDir: string;
  /** URL path of the served copy, relative to the app base URL. */
  readonly publicPath: string;
  /** Folder of each pixel density, relative to `publicPath`. */
  readonly densities: { readonly default: string; readonly retina: string };
  /** Upstream entries (folders or files) copied to `targetDir`. */
  readonly include: readonly string[];
}

export const servedAssetsConfig: ServedAssetsConfig = servedAssets;
