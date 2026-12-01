// A ship that damages enemy ships by touching them and explodes doing so (Chaser, GDD §7). Any
// entity with this component rams; the contact damage system applies it (GP-07).

export interface Ram {
  /** Damage dealt to the ship it touches, once. */
  readonly damage: number;
}
