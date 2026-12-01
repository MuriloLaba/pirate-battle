// Owns a resource that takes time to create (a Pixi Application, a loaded scene) and may be released
// before it exists. React Strict Mode mounts, unmounts and mounts again; with this handle the first
// resource is destroyed as soon as it finishes creating, so exactly one survives (AR-08).

export interface AsyncResourceHandle<Resource> {
  /** Resolves with the resource, or with `undefined` if it was released before it was ready. */
  readonly ready: Promise<Resource | undefined>;
  /** Destroys the resource now, or as soon as it is created. Safe to call more than once. */
  release(): void;
}

export function acquireAsyncResource<Resource>(
  create: () => Promise<Resource>,
  destroy: (resource: Resource) => void,
): AsyncResourceHandle<Resource> {
  let released = false;
  let resource: Resource | undefined;

  const ready = create().then(
    (created) => {
      if (released) {
        destroy(created);
        return undefined;
      }
      resource = created;
      return created;
    },
    (error: unknown) => {
      // A failure nobody is waiting for any more is not an error worth reporting.
      if (released) return undefined;
      throw error;
    },
  );

  return {
    ready,
    release() {
      if (released) return;
      released = true;
      if (resource !== undefined) {
        const current = resource;
        resource = undefined;
        destroy(current);
      }
    },
  };
}
