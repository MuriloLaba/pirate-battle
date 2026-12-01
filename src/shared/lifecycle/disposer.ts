// One place where everything a match creates registers its cleanup (AR-07, ARCHITECTURE §6).

export type Cleanup = () => void;

export interface Disposer {
  /**
   * Registers a cleanup; it runs on `dispose()`, in reverse order of registration. Returns the
   * function that drops it unrun, for an owner that cleans up earlier on its own.
   */
  add(cleanup: Cleanup): () => void;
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
        return () => undefined;
      }
      cleanups.push(cleanup);
      return () => {
        const index = cleanups.indexOf(cleanup);
        if (index !== -1) cleanups.splice(index, 1);
      };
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
