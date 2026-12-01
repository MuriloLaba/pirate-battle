// The weapons mounted on a ship. Each mount has its own cooldown, so the two broadsides alternate
// freely (GDD §6). Pilots (player control, enemy behaviours) pull triggers; the weapons system fires.
import type { WeaponId } from '../config/gameplay-config';

export interface WeaponMount {
  /** Name of the mount on this ship, e.g. `front`, `left`, `right`. */
  readonly slot: string;
  readonly weapon: WeaponId;
  /** Seconds of simulation time until it may fire again; 0 when ready. */
  cooldownRemaining: number;
  /** Held by the pilot this step; a held trigger fires again as soon as the cooldown allows. */
  triggered: boolean;
}

export interface Armament {
  readonly mounts: readonly WeaponMount[];
}

/** Ready, untriggered mounts, one per slot. */
export function createArmament(slots: Readonly<Record<string, WeaponId>>): Armament {
  return {
    mounts: Object.entries(slots).map(([slot, weapon]) => ({
      slot,
      weapon,
      cooldownRemaining: 0,
      triggered: false,
    })),
  };
}

/** Sets the trigger of the mount in `slot`; unknown slots are ignored. */
export function setTrigger(armament: Armament, slot: string, triggered: boolean): void {
  for (const mount of armament.mounts) {
    if (mount.slot === slot) mount.triggered = triggered;
  }
}
