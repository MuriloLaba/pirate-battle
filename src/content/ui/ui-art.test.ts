import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { servedAssetsConfig } from '../assets/served-assets';
import { uiArt } from './ui-art';

describe('UI art', () => {
  it('names files that exist upstream at both densities', () => {
    const frames = [
      uiArt.panel.frame,
      uiArt.title,
      ...Object.values(uiArt.primaryButton),
      ...Object.values(uiArt.secondaryButton),
      ...Object.values(uiArt.roundButton),
      ...Object.values(uiArt.icons),
      uiArt.hud.counterPanel,
      uiArt.hud.healthFrame,
      ...uiArt.hud.healthFills.map((fill) => fill.frame),
    ];
    const { sourceDir, densities } = servedAssetsConfig;
    const missing = frames.flatMap((frame) =>
      [densities.default, densities.retina]
        .map((density) => join(sourceDir, density, `${frame}.png`))
        .filter((path) => !existsSync(path)),
    );
    expect(missing).toEqual([]);
    for (const file of [uiArt.sceneBackground, uiArt.studioLogo]) {
      expect(existsSync(join(sourceDir, file))).toBe(true);
      expect(servedAssetsConfig.include).toContain(file);
    }
  });
});
