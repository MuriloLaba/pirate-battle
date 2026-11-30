/** Receives the real time since the previous frame, in seconds. */
export type FrameCallback = (elapsedSeconds: number) => void;

/**
 * Source of frames for the simulation (D28). Exactly one clock drives a match: the Pixi ticker in
 * production, a manual clock under test instrumentation.
 */
export interface FrameClock {
  start(onFrame: FrameCallback): void;
  stop(): void;
}
