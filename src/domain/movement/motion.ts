/** How fast a ship moves along its heading. Ships never sail backwards. */
export interface Motion {
  /** px/s, from 0 to the ship's max speed. */
  speed: number;
}
