/** Draw order of the arena, back to front. Views add themselves to their layer, never to the stage. */
export const stageLayers = [
  'water',
  'islands',
  'wakes',
  'ships',
  'projectiles',
  'effects',
  'overlay',
] as const;

export type StageLayer = (typeof stageLayers)[number];
