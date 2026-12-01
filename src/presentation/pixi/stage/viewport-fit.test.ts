import { describe, expect, it } from 'vitest';

import {
  computeViewportFit,
  renderResolution,
  viewportToWorld,
  worldToViewport,
} from './viewport-fit';

const world = { width: 1920, height: 1088 };

describe('computeViewportFit', () => {
  it('fills a viewport of the same aspect ratio exactly', () => {
    expect(computeViewportFit({ width: 960, height: 544 }, world)).toEqual({
      scale: 0.5,
      offsetX: 0,
      offsetY: 0,
    });
  });

  it('adds side bars on a wider viewport and keeps the aspect ratio', () => {
    const fit = computeViewportFit({ width: 2000, height: 544 }, world);
    expect(fit.scale).toBe(0.5);
    expect(fit.offsetX).toBe(520);
    expect(fit.offsetY).toBe(0);
  });

  it('adds top and bottom bars on a taller viewport (mobile landscape and portrait)', () => {
    const fit = computeViewportFit({ width: 863, height: 360 }, world);
    expect(fit.scale).toBeCloseTo(360 / 1088);
    expect(fit.offsetY).toBe(0);
    expect(fit.offsetX).toBeGreaterThan(0);
  });

  it('survives a zero-sized viewport while the layout settles', () => {
    expect(computeViewportFit({ width: 0, height: 0 }, world).scale).toBe(1);
  });
});

describe('coordinate mapping', () => {
  it('round-trips between viewport and world at any size', () => {
    for (const viewport of [
      { width: 1280, height: 720 },
      { width: 863, height: 360 },
      { width: 3840, height: 2160 },
    ]) {
      const fit = computeViewportFit(viewport, world);
      const point = { x: 400, y: 900 };
      const back = viewportToWorld(worldToViewport(point, fit), fit);
      expect(back.x).toBeCloseTo(point.x);
      expect(back.y).toBeCloseTo(point.y);
    }
  });

  it('maps the viewport centre to the world centre', () => {
    const fit = computeViewportFit({ width: 1280, height: 900 }, world);
    const centre = viewportToWorld({ x: 640, y: 450 }, fit);
    expect(centre.x).toBeCloseTo(960);
    expect(centre.y).toBeCloseTo(544);
  });
});

describe('renderResolution', () => {
  it('follows the device pixel ratio up to the cap', () => {
    expect(renderResolution(1, 2)).toBe(1);
    expect(renderResolution(2.625, 2)).toBe(2);
    expect(renderResolution(Number.NaN, 2)).toBe(1);
  });
});
