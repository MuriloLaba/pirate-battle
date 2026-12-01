// A simple test pilot that plays through the real keys: it holds the front cannon and keeps turning
// toward the nearest enemy. With a fixed seed and the manual clock it plays the same match every
// run, which lets a test reach the end of the time limit alive and score points (E2E 6).
import type { Page } from '@playwright/test';

import { advance, probe } from './test-bridge';

/** Simulation time per decision, ms. */
const DECISION_MS = 250;
/** Player turn rate (GDD §5), degrees per second. */
const TURN_RATE_DEGREES = 150;
/** Close enough to fire without turning, radians. */
const AIM_TOLERANCE = 0.05;

function wrapAngle(angle: number): number {
  let wrapped = angle;
  while (wrapped > Math.PI) wrapped -= 2 * Math.PI;
  while (wrapped <= -Math.PI) wrapped += 2 * Math.PI;
  return wrapped;
}

/** Fights for `milliseconds` of simulation time, or until the match ends. */
export async function fightBack(page: Page, milliseconds: number): Promise<void> {
  await page.keyboard.down('Space');
  for (let elapsed = 0; elapsed < milliseconds; elapsed += DECISION_MS) {
    const match = await probe(page);
    if (!match || match.phase === 'ended') break;
    const me = match.entities.find((entity) => entity.shipType === 'player');
    const foes = match.entities.filter(
      (entity) => entity.kind === 'ship' && entity.faction === 'enemy',
    );
    const gap = (x: number | null, y: number | null) =>
      Math.hypot((x ?? 0) - (me?.x ?? 0), (y ?? 0) - (me?.y ?? 0));
    const [nearest] = [...foes].sort((a, b) => gap(a.x, a.y) - gap(b.x, b.y));
    if (!me || !nearest) {
      await advance(page, DECISION_MS);
      continue;
    }
    const bearing = Math.atan2((nearest.x ?? 0) - (me.x ?? 0), -((nearest.y ?? 0) - (me.y ?? 0)));
    const turn = wrapAngle(bearing - (me.heading ?? 0));
    if (Math.abs(turn) <= AIM_TOLERANCE) {
      await advance(page, DECISION_MS);
      continue;
    }
    const key = turn > 0 ? 'KeyD' : 'KeyA';
    const turnMs = Math.min(
      DECISION_MS,
      (Math.abs(turn) / ((TURN_RATE_DEGREES * Math.PI) / 180)) * 1000,
    );
    await page.keyboard.down(key);
    await advance(page, turnMs);
    await page.keyboard.up(key);
    await advance(page, DECISION_MS - turnMs);
  }
  await page.keyboard.up('Space');
}
