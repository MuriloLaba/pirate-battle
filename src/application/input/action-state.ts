// Merges every input device into one set of held actions and turns it into PlayerIntents once per
// simulation step. A press is also latched until the next read, so a tap shorter than a frame
// (keydown and keyup between two steps) still fires once.
import type { ControlAction } from '../../domain/control/control-action';
import { intentsFromActions, type PlayerIntents } from '../../domain/control/player-intents';
import type { ActionSink } from '../ports/action-sink';

export interface ActionState extends ActionSink {
  /** Intents for the next step: held actions plus taps since the last read. Clears the taps. */
  readIntents(): PlayerIntents;
  /** Actions currently held, for UI feedback (pressed look of touch buttons). */
  isHeld(action: ControlAction): boolean;
}

export function createActionState(): ActionState {
  const held = new Set<ControlAction>();
  const latched = new Set<ControlAction>();

  return {
    press(action) {
      held.add(action);
      latched.add(action);
    },
    release(action) {
      held.delete(action);
    },
    releaseAll() {
      held.clear();
      latched.clear();
    },
    readIntents() {
      const active = new Set([...held, ...latched]);
      latched.clear();
      return intentsFromActions(active);
    },
    isHeld(action) {
      return held.has(action);
    },
  };
}
