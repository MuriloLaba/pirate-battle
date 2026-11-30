// Which art a ship gets (D13): the look of its role, and the file of the ship series for that look
// and a damage stage. Pure, so it is tested without Pixi.
import {
  enemyShipLooks,
  playerShipLook,
  shipSheet,
  type ShipLook,
} from '../../../content/ships/ship-looks';
import type { ShipRole } from '../../../domain/ship/ship';

export class MissingShipLookError extends Error {
  constructor(enemyType: string) {
    super(`No ship look for enemy type "${enemyType}" in content/ships/ship-looks.ts.`);
    this.name = 'MissingShipLookError';
  }
}

export function shipLookOf(role: ShipRole): ShipLook {
  switch (role.kind) {
    case 'player':
      return playerShipLook;
    case 'enemy': {
      const look = Object.hasOwn(enemyShipLooks, role.enemyType)
        ? enemyShipLooks[role.enemyType]
        : undefined;
      if (!look) throw new MissingShipLookError(role.enemyType);
      return look;
    }
  }
}

/** File number in the ship series for a sail colour and damage stage: stage × colours + colour + 1. */
export function shipSpriteNumber(sailColour: number, stage: number): number {
  return stage * shipSheet.colours + sailColour + 1;
}
