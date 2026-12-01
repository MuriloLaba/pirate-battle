// Under a clock that is not the display's (the manual clock of tests), the stage draws only after
// the simulation moves: rendering every display frame would show nothing new, and on software
// renderers it starves the test's own calls (D45).
import type { FrameClock } from '../../../application/ports/frame-clock';

/** Wraps `clock` so every frame it feeds the simulation also asks the stage for one drawn frame. */
export function drawOnDemand(clock: FrameClock, requestFrame: () => void): FrameClock {
  return {
    start(onFrame) {
      clock.start((elapsedSeconds) => {
        onFrame(elapsedSeconds);
        requestFrame();
      });
    },
    stop() {
      clock.stop();
    },
  };
}
