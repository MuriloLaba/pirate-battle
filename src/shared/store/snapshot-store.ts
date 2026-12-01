// External store for React's useSyncExternalStore. It notifies only when the snapshot changes by
// the given equality, so per-frame updates turn into a few renders per second at most (AR-04, D09).

export type Listener = () => void;

export interface SnapshotStore<Snapshot> {
  getSnapshot(): Snapshot;
  subscribe(listener: Listener): () => void;
  /** Replaces the snapshot; listeners run only if `isEqual(previous, next)` is false. */
  set(next: Snapshot): void;
}

export function createSnapshotStore<Snapshot>(
  initial: Snapshot,
  isEqual: (previous: Snapshot, next: Snapshot) => boolean = Object.is,
): SnapshotStore<Snapshot> {
  let snapshot = initial;
  const listeners = new Set<Listener>();

  return {
    getSnapshot: () => snapshot,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    set(next) {
      if (isEqual(snapshot, next)) return;
      snapshot = next;
      for (const listener of [...listeners]) listener();
    },
  };
}

/** Shallow equality of two plain objects' own enumerable values. */
export function shallowEqual<T extends object>(a: T, b: T): boolean {
  if (a === b) return true;
  const keysA = Object.keys(a) as (keyof T)[];
  if (keysA.length !== Object.keys(b).length) return false;
  return keysA.every((key) => Object.is(a[key], b[key]));
}
