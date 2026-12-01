// Every sound the game plays, by file name in assets/sounds/ (WAV, docs/assets/ASSET_CATALOG.md §6).
// A unit test checks that each one exists upstream and is served.
export const soundFiles = [
  'cannon_broadside',
  'cannon_fire_1',
  'cannon_fire_2',
  'cannon_fire_3',
  'cannonball_water_hit_1',
  'cannonball_water_hit_2',
  'game_complete',
  'game_over',
  'game_pause',
  'game_resume',
  'game_start',
  'health_low',
  'ocean_ambience_loop',
  'score_point',
  'ship_collision',
  'ship_explosion_1',
  'ship_explosion_2',
  'ship_sailing_loop',
  'ship_sinking',
  'ship_wood_hit_1',
  'ship_wood_hit_2',
  'time_warning',
  'ui_back',
  'ui_click',
  'ui_close',
  'ui_hover',
  'ui_open',
] as const;

export type SoundId = (typeof soundFiles)[number];

/** Folder of the sounds, relative to the served assets root (content/assets/served-assets.json). */
export const soundFolder = 'sounds';
export const soundExtension = '.wav';
