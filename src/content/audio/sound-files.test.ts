import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

import { servedAssetsConfig } from '../assets/served-assets';
import { soundCues, ambienceLoop } from './sound-cues';
import { soundExtension, soundFiles, soundFolder } from './sound-files';

describe('sound files', () => {
  it('lists every upstream sound, each served by the asset sync', () => {
    const upstream = readdirSync(join(servedAssetsConfig.sourceDir, soundFolder))
      .filter((file) => file.endsWith(soundExtension))
      .map((file) => file.slice(0, -soundExtension.length))
      .sort();
    expect([...soundFiles].sort()).toEqual(upstream);
    expect(servedAssetsConfig.include).toContain(soundFolder);
    for (const sound of soundFiles) {
      expect(
        existsSync(join(servedAssetsConfig.sourceDir, soundFolder, sound + soundExtension)),
      ).toBe(true);
    }
  });

  it('gives every cue at least one sound and a volume between 0 and 1', () => {
    for (const cue of [
      ...Object.values(soundCues),
      { sounds: [ambienceLoop.sound], volume: ambienceLoop.volume },
    ]) {
      expect(cue.sounds.length).toBeGreaterThan(0);
      expect(cue.volume).toBeGreaterThan(0);
      expect(cue.volume).toBeLessThanOrEqual(1);
    }
  });
});
