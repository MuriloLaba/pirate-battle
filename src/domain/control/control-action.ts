// What the player can do in combat, independent of the device (keyboard, touch). Bindings from keys
// and buttons to these actions are data in src/content/input/.

export const controlActions = [
  'sail-forward',
  'turn-left',
  'turn-right',
  'fire-front',
  'fire-left',
  'fire-right',
] as const;

export type ControlAction = (typeof controlActions)[number];

/** Commands outside the simulation, handled by the match screen (not read by systems). */
export const gameCommands = ['pause', 'mute'] as const;

export type GameCommand = (typeof gameCommands)[number];
