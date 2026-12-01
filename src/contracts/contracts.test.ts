import { describe, expect, it } from 'vitest';

import { historyOrder } from './history';
import { rankingOrder, sameSetup } from './leaderboard';
import { matchRecordSchema, type MatchRecord } from './match-record';
import { paginate } from './page';

const record = (patch: Partial<MatchRecord>): MatchRecord => ({
  matchId: '00000000-0000-4000-8000-000000000001',
  playerId: '00000000-0000-4000-8000-0000000000aa',
  playerName: 'Captain Test',
  playedAt: '2026-11-20T10:00:00.000Z',
  score: 10,
  durationSeconds: 120,
  endReason: 'time-up',
  setup: { sessionSeconds: 120, spawnIntervalSeconds: 3 },
  ...patch,
});

describe('match record contract (DA-02)', () => {
  it('holds match and player ids, date, score, duration, end reason and setup', () => {
    expect(matchRecordSchema.safeParse(record({})).success).toBe(true);
    expect(matchRecordSchema.safeParse({ ...record({}), score: -1 }).success).toBe(false);
    expect(matchRecordSchema.safeParse({ ...record({}), matchId: 'nope' }).success).toBe(false);
    expect(matchRecordSchema.safeParse({ ...record({}), setup: undefined }).success).toBe(false);
  });
});

describe('ranking order (DA-03)', () => {
  it('ranks by score, then the earlier match, then the match id', () => {
    const late = record({ matchId: 'b', score: 20, playedAt: '2026-11-21T00:00:00.000Z' });
    const early = record({ matchId: 'c', score: 20, playedAt: '2026-11-20T00:00:00.000Z' });
    const twinA = record({ matchId: 'a', score: 5 });
    const twinB = record({ matchId: 'd', score: 5 });
    const best = record({ matchId: 'e', score: 30 });
    const shuffled = [twinB, late, best, twinA, early];
    expect(shuffled.sort(rankingOrder).map((entry) => entry.matchId)).toEqual([
      'e',
      'c',
      'b',
      'a',
      'd',
    ]);
  });

  it('compares only matches with the same setup', () => {
    const query = { sessionSeconds: 120, spawnIntervalSeconds: 3, page: 1, pageSize: 5 };
    expect(sameSetup(record({}), query)).toBe(true);
    expect(
      sameSetup(record({ setup: { sessionSeconds: 90, spawnIntervalSeconds: 3 } }), query),
    ).toBe(false);
  });
});

describe('history order and paging', () => {
  it('lists the newest match first', () => {
    const older = record({ matchId: 'x', playedAt: '2026-11-20T00:00:00.000Z' });
    const newer = record({ matchId: 'y', playedAt: '2026-11-22T00:00:00.000Z' });
    expect([older, newer].sort(historyOrder).map((entry) => entry.matchId)).toEqual(['y', 'x']);
  });

  it('cuts 1-based pages and counts them', () => {
    const items = Array.from({ length: 12 }, (_, index) => index);
    expect(paginate(items, { page: 3, pageSize: 5 })).toEqual({
      items: [10, 11],
      page: 3,
      pageSize: 5,
      totalItems: 12,
      totalPages: 3,
    });
  });
});
