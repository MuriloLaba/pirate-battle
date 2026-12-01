import { describe, expect, it } from 'vitest';

import { keyBindings } from './key-bindings';
import { keyLabels } from './control-labels';

describe('control labels', () => {
  it('names every bound key', () => {
    const bound = [
      ...Object.values(keyBindings.actions).flat(),
      ...Object.values(keyBindings.commands).flat(),
    ];
    expect(bound.filter((code) => !Object.hasOwn(keyLabels, code))).toEqual([]);
  });
});
