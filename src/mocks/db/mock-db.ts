// The mock API's database (MS-01, MS-02, MS-12): every match the app recorded, kept in local storage
// so it survives a reload. The other captains are fixtures added at read time (DA-04), so a reset
// only has to forget what was written.
import { matchRecordSchema, type MatchRecord } from '../../contracts/match-record';

/** The slice of localStorage the mocks need; app/ passes the real one. */
export interface MockStorage {
  read(key: string): string | null;
  write(key: string, value: string): void;
  remove(key: string): void;
}

export interface MockDb {
  /** Every recorded match, in the order it arrived. */
  records(): readonly MatchRecord[];
  /** Stores a match once; the same id afterwards returns the stored record (DA-08). */
  upsert(record: MatchRecord): { readonly record: MatchRecord; readonly created: boolean };
  /** Forgets every recorded match (MS-09). */
  clear(): void;
}

function load(storage: MockStorage, key: string): MatchRecord[] {
  const text = storage.read(key);
  if (text === null) return [];
  try {
    const parsed = matchRecordSchema.array().safeParse(JSON.parse(text));
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

export function createMockDb(storage: MockStorage, key: string): MockDb {
  const records = new Map<string, MatchRecord>();
  for (const record of load(storage, key)) records.set(record.matchId, record);
  const persist = () => {
    storage.write(key, JSON.stringify([...records.values()]));
  };

  return {
    records: () => [...records.values()],
    upsert(record) {
      const stored = records.get(record.matchId);
      if (stored) return { record: stored, created: false };
      records.set(record.matchId, record);
      persist();
      return { record, created: true };
    },
    clear() {
      records.clear();
      storage.remove(key);
    },
  };
}
