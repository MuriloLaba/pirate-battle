import { describe, expect, it } from 'vitest';

import { createActionState } from '../../application/input/action-state';
import { bindPointerAction } from './pointer-action-binding';

class FakePointerEvent extends Event {
  constructor(
    type: string,
    readonly pointerId: number,
  ) {
    super(type, { cancelable: true });
  }
}

function pointer(target: EventTarget, type: string, id: number): void {
  target.dispatchEvent(new FakePointerEvent(type, id));
}

describe('bindPointerAction', () => {
  it('holds the action while a pointer is down', () => {
    const button = new EventTarget();
    const sink = createActionState();
    bindPointerAction(button, 'fire-front', sink);

    pointer(button, 'pointerdown', 1);
    expect(sink.isHeld('fire-front')).toBe(true);
    pointer(button, 'pointerup', 1);
    expect(sink.isHeld('fire-front')).toBe(false);
  });

  it('releases only when the last of several pointers lifts', () => {
    const button = new EventTarget();
    const sink = createActionState();
    bindPointerAction(button, 'sail-forward', sink);

    pointer(button, 'pointerdown', 1);
    pointer(button, 'pointerdown', 2);
    pointer(button, 'pointerup', 1);
    expect(sink.isHeld('sail-forward')).toBe(true);
    pointer(button, 'pointercancel', 2);
    expect(sink.isHeld('sail-forward')).toBe(false);
  });

  it('lets two buttons be held at once (move and fire)', () => {
    const forward = new EventTarget();
    const fire = new EventTarget();
    const sink = createActionState();
    bindPointerAction(forward, 'sail-forward', sink);
    bindPointerAction(fire, 'fire-left', sink);

    pointer(forward, 'pointerdown', 1);
    pointer(fire, 'pointerdown', 2);

    expect(sink.readIntents()).toMatchObject({ sailForward: true, fireLeft: true });
  });

  it('releases a held action when unbound', () => {
    const button = new EventTarget();
    const sink = createActionState();
    const unbind = bindPointerAction(button, 'turn-left', sink);
    pointer(button, 'pointerdown', 1);

    unbind();

    expect(sink.isHeld('turn-left')).toBe(false);
  });
});
