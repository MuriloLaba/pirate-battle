// Storage kept in memory: the fallback when the browser has none, and the one unit tests use.
import type { KeyValueStorage } from '../ports/key-value-storage';

export function createMemoryKeyValueStorage(
  initial: Readonly<Record<string, string>> = {},
): KeyValueStorage {
  const values = new Map(Object.entries(initial));
  return {
    read: (key) => values.get(key) ?? null,
    write(key, value) {
      values.set(key, value);
    },
    remove(key) {
      values.delete(key);
    },
  };
}
