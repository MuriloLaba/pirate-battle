// Loads sprite bundles through Pixi Assets with progress (UI-04). Textures stay cached and are reused
// by every later match (AR-05). A failed file is not cached by Pixi, so calling again retries it.
import { Assets } from 'pixi.js';

import { servedAssetsConfig } from '../../../content/assets/served-assets';
import { spriteBundles } from '../../../content/assets/sprite-bundles';
import { pickSpriteSource, resolveSpriteBundle } from './resolve-sprite-bundle';

export class SpriteBundleNotFoundError extends Error {
  constructor(bundleId: string) {
    super(`No sprite bundle "${bundleId}" in content/assets/sprite-bundles.ts.`);
    this.name = 'SpriteBundleNotFoundError';
  }
}

export interface LoadSpriteBundlesOptions {
  readonly bundleIds: readonly string[];
  readonly devicePixelRatio: number;
  /** Fraction loaded, 0 to 1. */
  readonly onProgress: (fraction: number) => void;
}

let initialization: Promise<void> | undefined;
const registeredBundles = new Set<string>();

function initializeAssets(): Promise<void> {
  initialization ??= Assets.init({
    basePath: import.meta.env.BASE_URL,
    // Fail loudly: combat must never start with a missing texture (AR-05).
    loadOptions: { strategy: 'throw' },
  }).catch((error: unknown) => {
    initialization = undefined;
    throw error;
  });
  return initialization;
}

function registerBundle(bundleId: string, devicePixelRatio: number): void {
  if (registeredBundles.has(bundleId)) return;
  const bundle = spriteBundles.find((candidate) => candidate.id === bundleId);
  if (!bundle) throw new SpriteBundleNotFoundError(bundleId);
  Assets.addBundle(
    bundle.id,
    resolveSpriteBundle(bundle, servedAssetsConfig).map((sprite) => {
      const source = pickSpriteSource(sprite, devicePixelRatio);
      return { alias: sprite.alias, src: source.url, data: { resolution: source.resolution } };
    }),
  );
  registeredBundles.add(bundle.id);
}

/** Every sprite bundle the arena needs. */
export const matchSpriteBundleIds: readonly string[] = spriteBundles.map((bundle) => bundle.id);

export async function loadSpriteBundles({
  bundleIds,
  devicePixelRatio,
  onProgress,
}: LoadSpriteBundlesOptions): Promise<void> {
  await initializeAssets();
  for (const id of bundleIds) registerBundle(id, devicePixelRatio);
  // Pixi rejects on the first failed file while the others keep loading and reporting progress;
  // progress after the outcome would read as "still loading" over the error.
  let settled = false;
  try {
    await Assets.loadBundle([...bundleIds], (fraction) => {
      if (!settled) onProgress(fraction);
    });
  } finally {
    settled = true;
  }
  onProgress(1);
}
