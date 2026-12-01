import type { ControlAction } from '../../domain/control/control-action';

/** Where input devices report what the player presses and releases. */
export interface ActionSink {
  press(action: ControlAction): void;
  release(action: ControlAction): void;
  /** Releases everything, e.g. when the window loses focus or the match pauses. */
  releaseAll(): void;
}
