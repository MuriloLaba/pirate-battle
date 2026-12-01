// Other players in the mock ranking (DA-04): made from a fixed seed and fixed dates, so every fresh
// database holds exactly the same records. The default setup (120 s, 3 s) gets several pages.
import type { MatchRecord, MatchSetup } from '../../contracts/match-record';
import { createMulberry32, randomInt } from '../../shared/random/random-source';

const captains = [
  'Red Sparrow',
  'Storm Rider',
  'Sea Wolf',
  'Iron Maren',
  'Salt Hollis',
  'Grey Tide',
  'Anne Corsair',
  'Blue Marlin',
  'Night Heron',
  'Coral Vex',
  'Old Barnacle',
  'Jade Wake',
] as const;

/** How many fixture matches each setup gets. */
const setups: readonly { readonly setup: MatchSetup; readonly matches: number }[] = [
  { setup: { sessionSeconds: 120, spawnIntervalSeconds: 3 }, matches: 18 },
  { setup: { sessionSeconds: 90, spawnIntervalSeconds: 3 }, matches: 6 },
  { setup: { sessionSeconds: 180, spawnIntervalSeconds: 2 }, matches: 6 },
  { setup: { sessionSeconds: 60, spawnIntervalSeconds: 5 }, matches: 4 },
];

const FIXTURE_SEED = 2026;
const FIRST_MATCH = Date.parse('2026-11-20T08:00:00.000Z');
const MINUTES_BETWEEN = 37;

/** A valid, readable uuid from a number: 00000000-0000-4000-8000-0000000000NN. */
export function fixtureId(prefix: number, value: number): string {
  const tail = (prefix * 1_000_000 + value).toString(16).padStart(12, '0');
  return `00000000-0000-4000-8000-${tail}`;
}

/** `copies` sets of fixtures; the many-pages scenario asks for more than one. */
export function otherCaptainsMatches(copies = 1): MatchRecord[] {
  const random = createMulberry32(FIXTURE_SEED);
  const records: MatchRecord[] = [];
  for (let copy = 0; copy < copies; copy += 1) {
    for (const { setup, matches } of setups) {
      for (let index = 0; index < matches; index += 1) {
        const n = records.length;
        const captain = captains[randomInt(random, 0, captains.length - 1)] ?? captains[0];
        const sunk = random.next() < 0.3;
        const duration = sunk
          ? randomInt(random, 20, setup.sessionSeconds - 5)
          : setup.sessionSeconds;
        records.push({
          matchId: fixtureId(1, n + 1),
          playerId: fixtureId(2, captains.indexOf(captain) + 1),
          playerName: captain,
          playedAt: new Date(FIRST_MATCH + n * MINUTES_BETWEEN * 60_000).toISOString(),
          score: randomInt(random, 4, Math.round(setup.sessionSeconds / 4)),
          durationSeconds: duration,
          endReason: sunk ? 'destroyed' : 'time-up',
          setup,
        });
      }
    }
  }
  return records;
}
