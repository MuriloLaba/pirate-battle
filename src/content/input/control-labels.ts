// How controls are named on screen: the controls help on the main menu (SC-01, GP-06) lists every
// action and command with the keys bound to it in key-bindings.ts. A new action fails to compile
// until it has a label here.
import type { ControlAction, GameCommand } from '../../domain/control/control-action';

export const actionLabels: Readonly<Record<ControlAction, string>> = {
  'sail-forward': 'Sail forward',
  'turn-left': 'Turn left',
  'turn-right': 'Turn right',
  'fire-front': 'Fire front cannon',
  'fire-left': 'Fire left broadside',
  'fire-right': 'Fire right broadside',
};

export const commandLabels: Readonly<Record<GameCommand, string>> = {
  pause: 'Pause / resume',
  mute: 'Sound on / off',
};

/** Key names as printed on keyboards, by KeyboardEvent.code. */
export const keyLabels: Readonly<Record<string, string>> = {
  KeyW: 'W',
  KeyA: 'A',
  KeyD: 'D',
  KeyQ: 'Q',
  KeyE: 'E',
  KeyP: 'P',
  KeyM: 'M',
  ArrowUp: '↑',
  ArrowLeft: '←',
  ArrowRight: '→',
  Space: 'Space',
  Escape: 'Esc',
};
