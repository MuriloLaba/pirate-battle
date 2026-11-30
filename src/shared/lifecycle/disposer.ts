// One place where everything a match creates registers its cleanup (AR-07, ARCHITECTURE §6).

export type Cleanup = () => void;

export interface Disposer {
  /** Registers a cleanup; it runs on `dispose()`, in reverse order of registration. */
  add(cleanup: Cleanup): void;
  /** Runs every cleanup once. Later calls do nothing; cleanups added afterwards run immediately. */
  dispose(): void;
  readonly disposed: boolean;
}

export function createDisposer(): Disposer {
  const cleanups: Cleanup[] = [];
  let disposed = false;

  return {
    add(cleanup) {
      if (disposed) {
        cleanup();
        return;
      }
      cleanups.push(cleanup);
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      const errors: unknown[] = [];
      for (const cleanup of cleanups.reverse()) {
        try {
          cleanup();
        } catch (error) {
          errors.push(error);
        }
      }
      cleanups.length = 0;
      if (errors.length > 0) throw new AggregateError(errors, 'One or more cleanups failed.');
    },
    get disposed() {
      return disposed;
    },
  };
}
