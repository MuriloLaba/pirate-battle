import { describe, expect, it, vi } from 'vitest';

import { createActionState } from '../../application/input/action-state';
import { keyBindings } from '../../content/input/key-bindings';
import { attachKeyboardDevice, DuplicateKeyBindingError } from './keyboard-device';

/** Node has no KeyboardEvent; this carries the fields the device reads. */
class FakeKeyboardEvent extends Event {
  readonly code: string;
  readonly repeat: boolean;
  readonly ctrlKey: boolean;
  readonly metaKey = false;
  readonly altKey = false;

  constructor(type: string, code: string, options: { repeat?: boolean; ctrlKey?: boolean } = {}) {
    super(type, { cancelable: true });
    this.code = code;
    this.repeat = options.repeat ?? false;
    this.ctrlKey = options.ctrlKey ?? false;
  }
}

function setup() {
  const target = new EventTarget();
  const sink = createActionState();
  const onCommand = vi.fn();
  const detach = attachKeyboardDevice({ target, bindings: keyBindings, sink, onCommand });
  const key = (type: 'keydown' | 'keyup', code: string, options = {}) => {
    const event = new FakeKeyboardEvent(type, code, options);
    target.dispatchEvent(event);
    return event;
  };
  return { target, sink, onCommand, detach, key };
}

describe('attachKeyboardDevice', () => {
  it('maps bound keys to actions and swallows them', () => {
    const { sink, key } = setup();

    const down = key('keydown', 'KeyW');
    expect(down.defaultPrevented).toBe(true);
    expect(sink.isHeld('sail-forward')).toBe(true);

    key('keyup', 'KeyW');
    expect(sink.isHeld('sail-forward')).toBe(false);
  });

  it('leaves unbound keys and shortcuts with modifiers to the browser', () => {
    const { sink, key } = setup();

    expect(key('keydown', 'Tab').defaultPrevented).toBe(false);
    expect(key('keydown', 'KeyW', { ctrlKey: true }).defaultPrevented).toBe(false);
    expect(sink.isHeld('sail-forward')).toBe(false);
  });

  it('sends commands once, ignoring auto-repeat', () => {
    const { onCommand, key } = setup();

    key('keydown', 'Escape');
    key('keydown', 'Escape', { repeat: true });

    expect(onCommand).toHaveBeenCalledTimes(1);
    expect(onCommand).toHaveBeenCalledWith('pause');
  });

  it('releases everything on blur and on detach, then stops listening', () => {
    const { target, sink, detach, key } = setup();
    key('keydown', 'KeyA');
    target.dispatchEvent(new Event('blur'));
    expect(sink.isHeld('turn-left')).toBe(false);

    key('keydown', 'KeyD');
    detach();
    expect(sink.isHeld('turn-right')).toBe(false);

    key('keydown', 'KeyD');
    expect(sink.isHeld('turn-right')).toBe(false);
  });

  it('refuses a key bound twice', () => {
    expect(() =>
      attachKeyboardDevice({
        target: new EventTarget(),
        bindings: { ...keyBindings, commands: { pause: ['KeyW'], mute: [] } },
        sink: createActionState(),
        onCommand: () => undefined,
      }),
    ).toThrow(DuplicateKeyBindingError);
  });
});
