import { describe, expect, it } from 'vitest';

import type { MatchRecord } from '../contracts/match-record';
import { createMockDb, type MockStorage } from './db/mock-db';
import { historyPage, leaderboardPage } from './db/mock-queries';
import { fixtureId, otherCaptainsMatches } from './fixtures/other-captains';
import { createMockNetwork } from './network/mock-network';
import { isNetworkScenarioId, networkScenarios } from './scenarios';

function memoryStorage(): MockStorage & { readonly data: Map<string, string> } {
  const data = new Map<string, string>();
  return {
    data,
    read: (key) => data.get(key) ?? null,
    write: (key, value) => {
      data.set(key, value);
    },
    remove: (key) => {
      data.delete(key);
    },
  };
}

const mine = (patch: Partial<MatchRecord>): MatchRecord => ({
  matchId: fixtureId(9, 1),
  playerId: fixtureId(8, 1),
  playerName: 'Captain Test',
  playedAt: '2026-12-01T10:00:00.000Z',
  score: 99,
  durationSeconds: 120,
  endReason: 'time-up',
  setup: { sessionSeconds: 120, spawnIntervalSeconds: 3 },
  ...patch,
});

const setup = { sessionSeconds: 120, spawnIntervalSeconds: 3 };

describe('fixtures (DA-04)', () => {
  it('are the same on every run and fill several pages for the default setup', () => {
    expect(otherCaptainsMatches()).toEqual(otherCaptainsMatches());
    const page = leaderboardPage(otherCaptainsMatches(), { ...setup, page: 1, pageSize: 5 });
    expect(page.totalPages).toBeGreaterThan(1);
    expect(page.items.map((entry) => entry.rank)).toEqual([1, 2, 3, 4, 5]);
  });

  it('only ranks matches played with the same setup (DA-03)', () => {
    const records = otherCaptainsMatches();
    const page = leaderboardPage(records, { ...setup, page: 1, pageSize: 50 });
    const sameSetup = records.filter(
      (record) => record.setup.sessionSeconds === 120 && record.setup.spawnIntervalSeconds === 3,
    );
    expect(page.totalItems).toBe(sameSetup.length);
  });
});

describe('mock database (MS-02, MS-12, DA-08)', () => {
  it('stores a match once and returns the stored record on a resend', () => {
    const db = createMockDb(memoryStorage(), 'db');
    expect(db.upsert(mine({})).created).toBe(true);
    const again = db.upsert(mine({ score: 1 }));
    expect(again).toEqual({ record: mine({}), created: false });
    expect(db.records()).toHaveLength(1);
  });

  it('keeps recorded matches across a reload and forgets them on reset', () => {
    const storage = memoryStorage();
    createMockDb(storage, 'db').upsert(mine({}));
    const reloaded = createMockDb(storage, 'db');
    expect(reloaded.records()).toEqual([mine({})]);
    reloaded.clear();
    expect(createMockDb(storage, 'db').records()).toEqual([]);
  });

  it('shows a recorded match in the ranking and the history at once', () => {
    const db = createMockDb(memoryStorage(), 'db');
    const network = createMockNetwork(db, 'success', 1);
    db.upsert(mine({}));
    const ranking = leaderboardPage(network.allRecords(), { ...setup, page: 1, pageSize: 5 });
    const history = historyPage(network.allRecords(), mine({}).playerId, {
      page: 1,
      pageSize: 5,
    });
    expect(ranking.items[0]?.matchId).toBe(mine({}).matchId);
    expect(history.items).toEqual([mine({})]);
  });
});

describe('network scenarios (MS-03 to MS-10)', () => {
  it('chooses the data set: empty has no fixtures, many has ten times them', () => {
    const db = createMockDb(memoryStorage(), 'db');
    const network = createMockNetwork(db, 'empty', 1);
    expect(network.allRecords()).toHaveLength(0);
    network.setScenario('many-pages');
    expect(network.allRecords()).toHaveLength(otherCaptainsMatches().length * 10);
  });

  it('draws the same latencies from the same seed', () => {
    const latencies = (seed: number) => {
      const network = createMockNetwork(createMockDb(memoryStorage(), 'db'), 'success', seed);
      return [1, 2, 3].map(() =>
        network.scenario().latency({ route: 'leaderboard', page: 1, random: network.random }),
      );
    };
    expect(latencies(5)).toEqual(latencies(5));
  });

  it('fails only the read a partial scenario names', () => {
    const random = { next: () => 0.5 };
    const failure = networkScenarios['ranking-down'].failure;
    expect(failure({ route: 'leaderboard', page: 1, random })).toMatchObject({ status: 503 });
    expect(failure({ route: 'player-matches', page: 1, random })).toBeUndefined();
  });

  it('hangs only on the first write of a match', () => {
    const network = createMockNetwork(createMockDb(memoryStorage(), 'db'), 'write-timeout', 1);
    expect(network.firstWriteOf('a')).toBe(true);
    expect(network.firstWriteOf('a')).toBe(false);
  });

  it('recognises scenario ids', () => {
    expect(isNetworkScenarioId('outage')).toBe(true);
    expect(isNetworkScenarioId('toString')).toBe(false);
    expect(isNetworkScenarioId(null)).toBe(false);
  });
});

describe('closing the mock network (MS-09)', () => {
  it('stays closed once closed', () => {
    const network = createMockNetwork(createMockDb(memoryStorage(), 'db'), 'success', 1);
    expect(network.isClosed()).toBe(false);
    network.close();
    expect(network.isClosed()).toBe(true);
  });
});
