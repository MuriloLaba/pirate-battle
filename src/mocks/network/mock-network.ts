// The state the handlers share: the database, the scenario in force and the seeded random source
// that decides latency (MS-10). The scenario can change while the app runs (MS-09).
import type { MatchRecord } from '../../contracts/match-record';
import { createMulberry32, type RandomSource } from '../../shared/random/random-source';
import type { MockDb } from '../db/mock-db';
import { otherCaptainsMatches } from '../fixtures/other-captains';
import { networkScenarios, type NetworkScenarioId } from '../scenarios';
import type { MockDataset, NetworkScenario } from '../scenarios/scenario';

export interface MockNetwork {
  readonly db: MockDb;
  readonly random: RandomSource;
  scenarioId(): NetworkScenarioId;
  scenario(): NetworkScenario;
  setScenario(id: NetworkScenarioId): void;
  /** Ends this page's mock API: every later request fails, so nothing is stored before a reload. */
  close(): void;
  isClosed(): boolean;
  /** Fixtures for the scenario's data set, then every recorded match. */
  allRecords(): readonly MatchRecord[];
  /** True the first time a match id is seen, for scenarios that hang after the first write. */
  firstWriteOf(matchId: string): boolean;
}

const fixtureCopies: Record<MockDataset, number> = { empty: 0, standard: 1, many: 10 };

export function createMockNetwork(
  db: MockDb,
  initialScenario: NetworkScenarioId,
  seed: number,
): MockNetwork {
  let scenarioId = initialScenario;
  let closed = false;
  const fixtures = new Map<MockDataset, readonly MatchRecord[]>();
  const written = new Set<string>();
  const fixturesFor = (dataset: MockDataset) => {
    let records = fixtures.get(dataset);
    if (!records) {
      records = otherCaptainsMatches(fixtureCopies[dataset]);
      fixtures.set(dataset, records);
    }
    return records;
  };

  return {
    db,
    random: createMulberry32(seed),
    scenarioId: () => scenarioId,
    scenario: () => networkScenarios[scenarioId],
    setScenario(id) {
      scenarioId = id;
    },
    close() {
      closed = true;
    },
    isClosed: () => closed,
    allRecords: () => [...fixturesFor(networkScenarios[scenarioId].dataset), ...db.records()],
    firstWriteOf(matchId) {
      if (written.has(matchId)) return false;
      written.add(matchId);
      return true;
    },
  };
}
