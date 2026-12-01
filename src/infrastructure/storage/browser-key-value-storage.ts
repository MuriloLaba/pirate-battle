// The KeyValueStorage port on the browser's localStorage. Private modes and full quotas throw:
// those reads find nothing and those writes are dropped, never an error on screen (ARCHITECTURE §7).
import type { KeyValueStorage } from '../../application/ports/key-value-storage';

export function createBrowserKeyValueStorage(storage: Storage | undefined): KeyValueStorage {
  return {
    read(key) {
      try {
        return storage?.getItem(key) ?? null;
      } catch {
        return null;
      }
    },
    write(key, value) {
      try {
        storage?.setItem(key, value);
      } catch {
        // Full or blocked: the value lives for this visit only.
      }
    },
    remove(key) {
      try {
        storage?.removeItem(key);
      } catch {
        // Blocked: nothing was stored either.
      }
    },
  };
}
