// Frame clock driven by tests instead of the display (D28, TE-15). It feeds the loop in slices of
// at most one step, so the 250 ms frame clamp never cuts a long `advance` short.
import type { FrameCallback, FrameClock } from '../application/ports/frame-clock';

export interface ManualFrameClock extends FrameClock {
  /** Feeds `milliseconds` of time to the simulation, one step-sized slice at a time. */
  advance(milliseconds: number): void;
}

/** Leftover below this is float noise from repeated subtraction, not real time. */
const NOISE_SECONDS = 1e-9;

export function createManualFrameClock(stepSeconds: number): ManualFrameClock {
  let onFrame: FrameCallback | undefined;

  return {
    start(callback) {
      onFrame = callback;
    },
    stop() {
      onFrame = undefined;
    },
    advance(milliseconds) {
      let remaining = milliseconds / 1000;
      while (onFrame && remaining > NOISE_SECONDS) {
        const slice = Math.min(stepSeconds, remaining);
        onFrame(slice);
        remaining -= slice;
      }
    },
  };
}
