// What the game sounds like (GP-30): each cue is one or more variants, played in turn so repeated
// shots never sound identical, and its volume. Which event plays which cue is in
// application/audio/event-sounds.ts; the numbers are tuned here only.
import type { WeaponId } from '../../domain/config/gameplay-config';
import { weaponIds } from '../weapons/weapons';
import type { SoundId } from './sound-files';

export interface SoundCue {
  readonly sounds: readonly SoundId[];
  /** 0 to 1, before the master mute. */
  readonly volume: number;
}

export const soundCues = {
  cannonFire: { sounds: ['cannon_fire_1', 'cannon_fire_2', 'cannon_fire_3'], volume: 0.4 },
  broadside: { sounds: ['cannon_broadside'], volume: 0.5 },
  enemyCannon: { sounds: ['cannon_fire_2', 'cannon_fire_3'], volume: 0.25 },
  waterSplash: { sounds: ['cannonball_water_hit_1', 'cannonball_water_hit_2'], volume: 0.25 },
  woodHit: { sounds: ['ship_wood_hit_1', 'ship_wood_hit_2'], volume: 0.45 },
  ram: { sounds: ['ship_collision'], volume: 0.6 },
  explosion: { sounds: ['ship_explosion_1', 'ship_explosion_2'], volume: 0.55 },
  scorePoint: { sounds: ['score_point'], volume: 0.35 },
  playerSinking: { sounds: ['ship_sinking'], volume: 0.6 },
  matchStart: { sounds: ['game_start'], volume: 0.5 },
  matchPause: { sounds: ['game_pause'], volume: 0.5 },
  matchResume: { sounds: ['game_resume'], volume: 0.5 },
  timeUp: { sounds: ['game_complete'], volume: 0.6 },
  shipLost: { sounds: ['game_over'], volume: 0.6 },
  timeWarning: { sounds: ['time_warning'], volume: 0.5 },
  healthLow: { sounds: ['health_low'], volume: 0.5 },
  uiClick: { sounds: ['ui_click'], volume: 0.5 },
  uiBack: { sounds: ['ui_back'], volume: 0.5 },
} as const satisfies Record<string, SoundCue>;

export type SoundCueId = keyof typeof soundCues;

/** The cue each weapon fires with; a new weapon adds its line here. */
export const weaponSounds: Readonly<Record<WeaponId, SoundCueId>> = {
  [weaponIds.frontCannon]: 'cannonFire',
  [weaponIds.broadsideLeft]: 'broadside',
  [weaponIds.broadsideRight]: 'broadside',
  [weaponIds.shooterCannon]: 'enemyCannon',
};

/** The sea under the whole match, looped while it is played. */
export const ambienceLoop = { sound: 'ocean_ambience_loop', volume: 0.3 } as const satisfies {
  readonly sound: SoundId;
  readonly volume: number;
};

export interface AudioThresholds {
  /** The warning plays once when the time left drops to this, seconds. */
  readonly timeWarningSeconds: number;
  /** The low-health alarm plays once when the player's health drops to this fraction. */
  readonly lowHealthFraction: number;
}

export const audioThresholds: AudioThresholds = { timeWarningSeconds: 10, lowHealthFraction: 0.33 };

/** The menus' cues, loaded when the app starts so the first click is heard. */
export const menuCues = ['uiClick', 'uiBack'] as const satisfies readonly SoundCueId[];
