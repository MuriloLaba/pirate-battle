import { describe, expect, it } from 'vitest';

import { enemyTypeIds } from '../../content/enemies/enemy-types';
import { defaultGameplayConfig } from '../../content/gameplay/default-gameplay-config';
import { weaponIds } from '../../content/weapons/weapons';
import type { WeaponId } from '../../domain/config/gameplay-config';
import { IDLE_INTENTS } from '../../domain/control/player-intents';
import type { EntityId } from '../../domain/world/entity';
import { createManualFrameClock } from '../../testing/manual-frame-clock';
import { createRecordingSoundPlayer } from '../../testing/recording-sound-player';
import { createMatchSession } from '../match/match-session';
import { standardRuleset } from '../match/match-ruleset';
import type { MatchStatus } from '../match/match-status';
import { createCuePlayer } from './cue-player';
import { cuesForEvent, type EventSoundContext } from './event-sounds';
import { attachMatchAudio, cuesForStatus } from './match-audio';
import { createSoundSettings } from './sound-settings';

const id = (value: number) => value as EntityId;
const context: EventSoundContext = { playerId: id(1), maxHealthOf: () => 100 };

describe('cue player', () => {
  it("takes a cue's variants in turn", () => {
    const player = createRecordingSoundPlayer();
    const cues = createCuePlayer(player);
    for (let shot = 0; shot < 4; shot += 1) cues.play('cannonFire');
    expect(player.records.map((record) => record.sound)).toEqual([
      'cannon_fire_1',
      'cannon_fire_2',
      'cannon_fire_3',
      'cannon_fire_1',
    ]);
  });
});

describe('event sounds (GP-30)', () => {
  it('fires each weapon with its own cue', () => {
    const fired = (weaponId: WeaponId) =>
      cuesForEvent(
        { type: 'weapon-fired', entityId: id(1), weaponId, slot: 'main', launches: [] },
        context,
      );
    expect(fired(weaponIds.frontCannon)).toEqual(['cannonFire']);
    expect(fired(weaponIds.broadsideRight)).toEqual(['broadside']);
    expect(fired(weaponIds.shooterCannon)).toEqual(['enemyCannon']);
  });

  it('sounds the low-health alarm once, as the player crosses the line', () => {
    const damaged = (entityId: EntityId, amount: number, remaining: number) =>
      cuesForEvent(
        { type: 'ship-damaged', entityId, amount, remaining, cause: { kind: 'self-destruct' } },
        context,
      );
    expect(damaged(id(1), 20, 40)).toEqual([]);
    expect(damaged(id(1), 15, 25)).toEqual(['healthLow']);
    expect(damaged(id(1), 10, 15)).toEqual([]);
    expect(damaged(id(2), 50, 20)).toEqual([]);
  });

  it("crashes on a ram, scores a kill, and sinks the player's own ship", () => {
    expect(
      cuesForEvent(
        {
          type: 'ship-damaged',
          entityId: id(1),
          amount: 30,
          remaining: 70,
          cause: { kind: 'ram', sourceId: id(2) },
        },
        context,
      ),
    ).toEqual(['ram']);
    const destroyed = (points: number, player: boolean) =>
      cuesForEvent(
        {
          type: 'ship-destroyed',
          entityId: id(2),
          role: player ? { kind: 'player' } : { kind: 'enemy', enemyType: enemyTypeIds.shooter },
          position: { x: 0, y: 0 },
          heading: 0,
          cause: undefined,
          points,
        },
        context,
      );
    expect(destroyed(1, false)).toEqual(['explosion', 'scorePoint']);
    expect(destroyed(0, true)).toEqual(['explosion', 'playerSinking']);
    expect(cuesForEvent({ type: 'match-ended', reason: 'destroyed', score: 3 }, context)).toEqual([
      'shipLost',
    ]);
  });
});

describe('status sounds', () => {
  const status = (patch: Partial<MatchStatus>): MatchStatus => ({
    phase: 'running',
    pauseReason: null,
    score: 0,
    secondsLeft: 60,
    endReason: null,
    health: 100,
    maxHealth: 100,
    ...patch,
  });

  it('starts, pauses, resumes, and warns once when ten seconds are left', () => {
    expect(cuesForStatus(null, status({}))).toEqual(['matchStart']);
    expect(cuesForStatus(status({}), status({ pauseReason: 'blur' }))).toEqual(['matchPause']);
    expect(cuesForStatus(status({ pauseReason: 'blur' }), status({}))).toEqual(['matchResume']);
    expect(cuesForStatus(status({ secondsLeft: 11 }), status({ secondsLeft: 10 }))).toEqual([
      'timeWarning',
    ]);
    expect(
      cuesForStatus(status({ secondsLeft: 10 }), status({ secondsLeft: 10, score: 1 })),
    ).toEqual([]);
  });
});

describe('match audio', () => {
  it('loops the sea while the match is played and stops it on pause and teardown (AR-07)', () => {
    const clock = createManualFrameClock(defaultGameplayConfig.simulation.stepSeconds);
    const session = createMatchSession({
      config: defaultGameplayConfig,
      seed: 1,
      clock,
      ruleset: standardRuleset,
      readIntents: () => ({ ...IDLE_INTENTS, fireFront: true }),
    });
    const player = createRecordingSoundPlayer();
    const detach = attachMatchAudio(session, player);
    session.start();
    clock.advance(100);
    session.pause('manual');
    session.resume();
    detach();
    session.dispose();

    expect(player.preloaded.size).toBeGreaterThan(10);
    expect(player.records.map((record) => `${record.kind} ${record.sound}`)).toEqual([
      'play game_start',
      'loop-start ocean_ambience_loop',
      'play cannon_fire_1',
      'play game_pause',
      'loop-stop ocean_ambience_loop',
      'play game_resume',
      'loop-start ocean_ambience_loop',
      'loop-stop ocean_ambience_loop',
    ]);
  });
});

describe('sound settings', () => {
  it('mutes the player and tells listeners', () => {
    const player = createRecordingSoundPlayer();
    const settings = createSoundSettings(player, { muted: false });
    let changes = 0;
    settings.subscribe(() => {
      changes += 1;
    });
    settings.toggleMuted();
    expect(player.muted).toBe(true);
    expect(settings.getSnapshot()).toEqual({ muted: true });
    expect(changes).toBe(1);
  });
});
