// Sound of one match (GP-30): event cues, the start, pause, resume and time-warning cues read from
// the status store, and the sea ambience looped while the match is played. The returned cleanup
// stops all of it; the match screen registers it with the match's disposer (AR-07).
import { ambienceLoop, audioThresholds, soundCues } from '../../content/audio/sound-cues';
import type { SoundCueId } from '../../content/audio/sound-cues';
import type { DomainEventType } from '../../domain/world/domain-event';
import type { Cleanup } from '../../shared/lifecycle/disposer';
import type { MatchSession } from '../match/match-session';
import type { MatchStatus } from '../match/match-status';
import type { SoundLoop, SoundPlayer } from '../ports/sound-player';
import { createCuePlayer, soundsOfCues } from './cue-player';
import { cuesForEvent, eventSounds, type EventSoundContext } from './event-sounds';

/** The cues a change of status plays: start, pause, resume and the time warning. */
export function cuesForStatus(previous: MatchStatus | null, next: MatchStatus): SoundCueId[] {
  const cues: SoundCueId[] = [];
  const wasPlaying = previous?.phase === 'running' && previous.pauseReason === null;
  if (next.phase === 'running' && previous?.phase !== 'running') cues.push('matchStart');
  if (next.phase === 'running' && previous?.phase === 'running') {
    if (next.pauseReason !== null && previous.pauseReason === null) cues.push('matchPause');
    if (next.pauseReason === null && previous.pauseReason !== null) cues.push('matchResume');
  }
  const warning = audioThresholds.timeWarningSeconds;
  if (
    wasPlaying &&
    next.phase === 'running' &&
    next.secondsLeft === warning &&
    previous.secondsLeft > warning
  ) {
    cues.push('timeWarning');
  }
  return cues;
}

export function attachMatchAudio(session: MatchSession, player: SoundPlayer): Cleanup {
  const cues = createCuePlayer(player);
  player.preload([...soundsOfCues(Object.keys(soundCues) as SoundCueId[]), ambienceLoop.sound]);

  const { world } = session;
  const context: EventSoundContext = {
    get playerId() {
      for (const entity of world.entities.values()) {
        if (entity.ship?.role.kind === 'player') return entity.id;
      }
      return undefined;
    },
    maxHealthOf: (entityId) => world.entities.get(entityId)?.health?.max,
  };
  const unsubscribes = (Object.keys(eventSounds) as DomainEventType[]).map((type) =>
    session.events.on(type, (event) => {
      for (const cue of cuesForEvent(event, context)) cues.play(cue);
    }),
  );

  let ambience: SoundLoop | undefined;
  let previous: MatchStatus | null = null;
  const onStatus = () => {
    const next = session.status.getSnapshot();
    for (const cue of cuesForStatus(previous, next)) cues.play(cue);
    const playing = next.phase === 'running' && next.pauseReason === null;
    if (playing && !ambience) ambience = player.loop(ambienceLoop.sound, ambienceLoop.volume);
    if (!playing && ambience) {
      ambience.stop();
      ambience = undefined;
    }
    previous = next;
  };
  const unsubscribeStatus = session.status.subscribe(onStatus);
  onStatus();

  return () => {
    unsubscribeStatus();
    for (const unsubscribe of unsubscribes) unsubscribe();
    ambience?.stop();
    ambience = undefined;
  };
}
