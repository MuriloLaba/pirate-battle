declare const brandTag: unique symbol;

/**
 * Nominal type over a primitive, so an `EntityId` cannot be passed where a `WeaponId` is expected
 * even though both are plain values at runtime.
 */
export type Brand<Value, Name extends string> = Value & { readonly [brandTag]: Name };
