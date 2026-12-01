// Owns the Pixi Application of one match screen: canvas, renderer, ticker, world container and
// layers. Created through acquireAsyncResource so Strict Mode never leaves a second canvas (AR-08).
import { Application, Container } from 'pixi.js';

import { createDisposer, type Cleanup } from '../../../shared/lifecycle/disposer';
import type { Vec2 } from '../../../shared/math/vec2';
import { stageLayers, type StageLayer } from './stage-layers';
import {
  computeViewportFit,
  renderResolution,
  viewportToWorld,
  type Size,
  type ViewportFit,
} from './viewport-fit';

export interface GameHostOptions {
  /** Logical world size, world px. */
  readonly world: Size;
  readonly backgroundColor: number;
  readonly maxResolution: number;
  /**
   * Longest frame the ticker reports, seconds: the loop's frame clamp, so a stall never reaches the
   * simulation as more than one maximum frame (D28).
   */
  readonly maxFrameSeconds: number;
}

/** One container per draw layer, back to front (stage-layers.ts). */
export type StageLayers = Readonly<Record<StageLayer, Container>>;

export interface GameHost {
  readonly app: Application;
  /** Holds every layer; scaled and offset so the world fits the canvas. */
  readonly world: Container;
  readonly layers: StageLayers;
  /** Client (CSS px) coordinates to world px, for pointer input. */
  clientToWorld(clientX: number, clientY: number): Vec2;
  /**
   * Registers a cleanup that runs before the Pixi Application is destroyed, newest first. Anything
   * attached to the ticker or the stage registers here, so it detaches while they still exist
   * (Pixi's ticker throws on `remove` after `destroy`). Returns the function that unregisters it,
   * for an owner that cleans up earlier (a match that ends before the stage does).
   */
  onDestroy(cleanup: Cleanup): () => void;
  /** Starts the ticker, which renders every display frame from now on. Idempotent. */
  startRendering(): void;
  /**
   * Draws one frame at the next display frame without starting the ticker; calls before it are
   * merged. For a clock that is not the display's (tests), where nothing changes between steps.
   */
  requestFrame(): void;
  /** Runs the registered cleanups, then destroys the Application. Safe to call more than once. */
  destroy(): void;
}

function createLayers(world: Container): Record<StageLayer, Container> {
  const entries = stageLayers.map((name) => {
    const layer = new Container({ label: name });
    world.addChild(layer);
    return [name, layer] as const;
  });
  return Object.fromEntries(entries) as Record<StageLayer, Container>;
}

export async function createGameHost(
  container: HTMLElement,
  options: GameHostOptions,
): Promise<GameHost> {
  const app = new Application();
  await app.init({
    // Nothing to draw until the match starts; an idle main thread loads the sprites faster.
    autoStart: false,
    background: options.backgroundColor,
    // Off: sprites gain nothing from multisampling, and it is costly on software renderers (D45).
    antialias: false,
    autoDensity: true,
    resolution: renderResolution(window.devicePixelRatio, options.maxResolution),
    width: Math.max(1, container.clientWidth),
    height: Math.max(1, container.clientHeight),
  });
  app.ticker.minFPS = 1 / options.maxFrameSeconds;
  app.canvas.classList.add('game-canvas');
  container.appendChild(app.canvas);

  const world = new Container({ label: 'world' });
  app.stage.addChild(world);
  const layers = createLayers(world);
  let fit: ViewportFit = computeViewportFit({ width: 1, height: 1 }, options.world);

  const applyFit = () => {
    const viewport = { width: container.clientWidth, height: container.clientHeight };
    const resolution = renderResolution(window.devicePixelRatio, options.maxResolution);
    app.renderer.resize(Math.max(1, viewport.width), Math.max(1, viewport.height), resolution);
    fit = computeViewportFit(viewport, options.world);
    world.scale.set(fit.scale);
    world.position.set(fit.offsetX, fit.offsetY);
  };
  const observer = new ResizeObserver(applyFit);
  observer.observe(container);
  applyFit();

  const disposer = createDisposer();
  let pendingFrame: number | undefined;
  disposer.add(() => {
    if (pendingFrame !== undefined) cancelAnimationFrame(pendingFrame);
  });
  return {
    app,
    world,
    layers,
    clientToWorld(clientX, clientY) {
      const rect = app.canvas.getBoundingClientRect();
      return viewportToWorld({ x: clientX - rect.left, y: clientY - rect.top }, fit);
    },
    onDestroy(cleanup) {
      return disposer.add(cleanup);
    },
    startRendering() {
      if (!disposer.disposed) app.start();
    },
    requestFrame() {
      if (pendingFrame !== undefined || disposer.disposed) return;
      pendingFrame = requestAnimationFrame((now) => {
        pendingFrame = undefined;
        if (!disposer.disposed) app.ticker.update(now);
      });
    },
    destroy() {
      if (disposer.disposed) return;
      try {
        disposer.dispose();
      } finally {
        observer.disconnect();
        // Textures are shared and reused by the next match (ARCHITECTURE §6): keep them.
        app.destroy({ removeView: true }, { children: true, texture: false, textureSource: false });
      }
    },
  };
}
