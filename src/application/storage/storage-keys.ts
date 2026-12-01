// Every key the game stores (ARCHITECTURE §7). The version is part of the key: a new shape gets a
// new key, and its record migrates from the old one.
const PREFIX = 'pirate-battle';

export const storageKeys = {
  options: `${PREFIX}/v1/options`,
  sound: `${PREFIX}/v1/sound`,
  player: `${PREFIX}/v1/player`,
  lastResult: `${PREFIX}/v1/last-result`,
  pendingRecords: `${PREFIX}/v1/pending-records`,
  /** The mock API's database and network scenario (MSW, ARCHITECTURE §9). */
  mockDb: `${PREFIX}/v1/mock-db`,
  mockScenario: `${PREFIX}/v1/mock-scenario`,
} as const;
