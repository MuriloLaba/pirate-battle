// One value kept in storage as JSON and read back through a schema (ARCHITECTURE §7). Anything
// missing, unreadable or of the wrong shape reads as the defaults, so a corrupt value never crashes
// the app. A record whose shape changes keeps reading the old key through `migrateFrom`.
import type { ZodType } from 'zod';

import type { KeyValueStorage } from '../ports/key-value-storage';

export interface StoredRecord<Value> {
  /** The stored value, or the defaults when there is none or it does not fit the schema. */
  load(): Value;
  save(value: Value): void;
  clear(): void;
}

export interface StoredRecordOptions<Value> {
  readonly storage: KeyValueStorage;
  readonly key: string;
  readonly schema: ZodType<Value>;
  readonly defaults: Value;
  /** An older key and how to turn its value into this shape; tried when the key is empty. */
  readonly migrateFrom?: { readonly key: string; readonly migrate: (old: unknown) => unknown };
}

function parseJson(text: string | null): unknown {
  if (text === null) return undefined;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return undefined;
  }
}

export function createStoredRecord<Value>({
  storage,
  key,
  schema,
  defaults,
  migrateFrom,
}: StoredRecordOptions<Value>): StoredRecord<Value> {
  const readRaw = (): unknown => {
    const current = parseJson(storage.read(key));
    if (current !== undefined || !migrateFrom) return current;
    const old = parseJson(storage.read(migrateFrom.key));
    return old === undefined ? undefined : migrateFrom.migrate(old);
  };

  return {
    load() {
      const parsed = schema.safeParse(readRaw());
      return parsed.success ? parsed.data : defaults;
    },
    save(value) {
      storage.write(key, JSON.stringify(value));
    },
    clear() {
      storage.remove(key);
    },
  };
}
