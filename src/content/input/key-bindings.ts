// Keyboard bindings by physical key (KeyboardEvent.code), so WASD works on any keyboard layout.
// Shown on the menu and in the README; GDD §4.
import type { KeyBindings } from '../../domain/control/key-bindings';

export const keyBindings: KeyBindings = {
  actions: {
    'sail-forward': ['KeyW', 'ArrowUp'],
    'turn-left': ['KeyA', 'ArrowLeft'],
    'turn-right': ['KeyD', 'ArrowRight'],
    'fire-front': ['Space'],
    'fire-left': ['KeyQ'],
    'fire-right': ['KeyE'],
  },
  commands: {
    pause: ['Escape', 'KeyP'],
    mute: ['KeyM'],
  },
};
