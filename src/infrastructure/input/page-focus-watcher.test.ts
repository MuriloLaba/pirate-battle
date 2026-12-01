import { describe, expect, it, vi } from 'vitest';

import { watchPageFocus } from './page-focus-watcher';

function fakeDocument() {
  const target = new EventTarget() as EventTarget & { visibilityState: DocumentVisibilityState };
  target.visibilityState = 'visible';
  return target;
}

describe('page focus watcher (GP-26)', () => {
  it('reports blur and a hidden tab, never regaining focus, and stops on cleanup', () => {
    const window = new EventTarget();
    const document = fakeDocument();
    const onLost = vi.fn();
    const stop = watchPageFocus({ window, document, onLost });

    window.dispatchEvent(new Event('blur'));
    window.dispatchEvent(new Event('focus'));
    document.visibilityState = 'hidden';
    document.dispatchEvent(new Event('visibilitychange'));
    document.visibilityState = 'visible';
    document.dispatchEvent(new Event('visibilitychange'));
    expect(onLost.mock.calls).toEqual([['blur'], ['hidden']]);

    stop();
    window.dispatchEvent(new Event('blur'));
    expect(onLost).toHaveBeenCalledTimes(2);
  });
});
