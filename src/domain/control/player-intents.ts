import type { ControlAction } from './control-action';

/** The player's wishes for one simulation step, read by the systems. */
export interface PlayerIntents {
  readonly sailForward: boolean;
  /** -1 turn left (counter-clockwise), 0 straight, 1 turn right (clockwise). */
  readonly turn: -1 | 0 | 1;
  readonly fireFront: boolean;
  readonly fireLeft: boolean;
  readonly fireRight: boolean;
}

export const IDLE_INTENTS: PlayerIntents = Object.freeze({
  sailForward: false,
  turn: 0,
  fireFront: false,
  fireLeft: false,
  fireRight: false,
});

/** Turns the set of active actions into intents; opposite turns cancel out. */
export function intentsFromActions(active: ReadonlySet<ControlAction>): PlayerIntents {
  const left = active.has('turn-left');
  const right = active.has('turn-right');
  return {
    sailForward: active.has('sail-forward'),
    turn: left === right ? 0 : left ? -1 : 1,
    fireFront: active.has('fire-front'),
    fireLeft: active.has('fire-left'),
    fireRight: active.has('fire-right'),
  };
}
