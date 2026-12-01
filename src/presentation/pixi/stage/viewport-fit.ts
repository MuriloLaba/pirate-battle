// Fits the fixed-size world into any viewport without distortion (letterbox), and maps pointer
// positions back to world coordinates (AR-06, D14). Pure: no Pixi, no DOM.
import type { Vec2 } from '../../../shared/math/vec2';

export interface Size {
  readonly width: number;
  readonly height: number;
}

export interface ViewportFit {
  /** CSS px per world px. */
  readonly scale: number;
  /** Where the world's top-left corner sits in the viewport, CSS px. */
  readonly offsetX: number;
  readonly offsetY: number;
}

export function computeViewportFit(viewport: Size, world: Size): ViewportFit {
  if (viewport.width <= 0 || viewport.height <= 0) return { scale: 1, offsetX: 0, offsetY: 0 };
  const scale = Math.min(viewport.width / world.width, viewport.height / world.height);
  return {
    scale,
    offsetX: (viewport.width - world.width * scale) / 2,
    offsetY: (viewport.height - world.height * scale) / 2,
  };
}

/** Viewport point (CSS px from the canvas's top-left) to world px. */
export function viewportToWorld(point: Vec2, fit: ViewportFit): Vec2 {
  return { x: (point.x - fit.offsetX) / fit.scale, y: (point.y - fit.offsetY) / fit.scale };
}

/** World px to viewport point (CSS px from the canvas's top-left). */
export function worldToViewport(point: Vec2, fit: ViewportFit): Vec2 {
  return { x: point.x * fit.scale + fit.offsetX, y: point.y * fit.scale + fit.offsetY };
}

/** Renderer resolution for a screen: its pixel density, capped to bound GPU cost. */
export function renderResolution(devicePixelRatio: number, maxResolution: number): number {
  const ratio = Number.isFinite(devicePixelRatio) && devicePixelRatio > 0 ? devicePixelRatio : 1;
  return Math.min(ratio, maxResolution);
}
