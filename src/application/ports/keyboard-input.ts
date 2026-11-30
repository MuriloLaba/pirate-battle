// Attaches the keyboard to the match while it is being played (UI-08). The device lives in
// infrastructure/input; app/ injects it (D22), so screens never import infrastructure.
import type { GameCommand } from '../../domain/control/control-action';
import type { Cleanup } from '../../shared/lifecycle/disposer';
import type { ActionSink } from './action-sink';

export interface KeyboardInputOptions {
  /** Receives the bound control actions. */
  readonly sink: ActionSink;
  /** Receives commands outside the simulation, such as pause. */
  readonly onCommand: (command: GameCommand) => void;
}

/** Starts listening; the cleanup stops listening and releases every held key. */
export type AttachKeyboard = (options: KeyboardInputOptions) => Cleanup;
