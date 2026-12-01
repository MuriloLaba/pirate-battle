// On-screen controls for touch screens (GP-06, UI-02): the helm in the bottom-left corner and the
// guns in the bottom-right, as in assets/sample.png. Each button holds one control action while a
// finger is on it, so steering and firing work at the same time. Labels come from control-labels.ts.
import type { ControlAction } from '../../domain/control/control-action';
import type { UiIcon } from '../ui/ui-art';

/** Where a button sits in its cluster: the middle one above the two sides. */
export type TouchSlot = 'top' | 'left' | 'right';

export interface TouchButton {
  readonly action: ControlAction;
  readonly icon: UiIcon;
  readonly slot: TouchSlot;
}

export interface TouchCluster {
  readonly id: 'helm' | 'guns';
  readonly label: string;
  readonly buttons: readonly TouchButton[];
}

export const touchLayout: readonly TouchCluster[] = [
  {
    id: 'helm',
    label: 'Helm',
    buttons: [
      { action: 'sail-forward', icon: 'forward', slot: 'top' },
      { action: 'turn-left', icon: 'turn-left', slot: 'left' },
      { action: 'turn-right', icon: 'turn-right', slot: 'right' },
    ],
  },
  {
    id: 'guns',
    label: 'Cannons',
    buttons: [
      { action: 'fire-front', icon: 'fire-front', slot: 'top' },
      { action: 'fire-left', icon: 'fire-left', slot: 'left' },
      { action: 'fire-right', icon: 'fire-right', slot: 'right' },
    ],
  },
];
