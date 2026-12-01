import type { ControlAction, GameCommand } from './control-action';

/** Physical keys (KeyboardEvent.code values) bound to each action and command. */
export interface KeyBindings {
  readonly actions: Readonly<Record<ControlAction, readonly string[]>>;
  readonly commands: Readonly<Record<GameCommand, readonly string[]>>;
}
