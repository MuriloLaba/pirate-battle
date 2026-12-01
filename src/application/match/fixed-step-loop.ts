// Fixed-timestep accumulator (D06). Real frame time goes in; whole simulation steps come out, so
// results do not depend on the frame rate (AR-03).

export interface FixedStepLoopOptions {
  /** Step length, seconds. */
  readonly stepSeconds: number;
  /** Longest frame accepted, seconds; longer frames are clamped to avoid a catch-up spiral. */
  readonly maxFrameSeconds: number;
  /** Runs one simulation step of `stepSeconds`. */
  readonly onStep: (stepSeconds: number) => void;
}

export interface FixedStepLoop {
  /** Adds a frame of real time and runs every whole step that fits. Returns the steps run. */
  advance(frameSeconds: number): number;
  /** Drops leftover time, e.g. on resume, so nothing from a pause is replayed (GP-28). */
  reset(): void;
  readonly accumulatedSeconds: number;
}

/** Tolerance for floating-point drift: 1/60 added 60 times must count as one full second. */
const EPSILON_SECONDS = 1e-9;

export function createFixedStepLoop({
  stepSeconds,
  maxFrameSeconds,
  onStep,
}: FixedStepLoopOptions): FixedStepLoop {
  let accumulated = 0;

  return {
    advance(frameSeconds) {
      if (!(frameSeconds > 0)) return 0;
      accumulated += Math.min(frameSeconds, maxFrameSeconds);
      let steps = 0;
      while (accumulated + EPSILON_SECONDS >= stepSeconds) {
        onStep(stepSeconds);
        accumulated -= stepSeconds;
        steps += 1;
      }
      if (accumulated < 0) accumulated = 0;
      return steps;
    },
    reset() {
      accumulated = 0;
    },
    get accumulatedSeconds() {
      return accumulated;
    },
  };
}
