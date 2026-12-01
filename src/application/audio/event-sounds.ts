// Which cues each domain event plays (D08, GP-30). A new event or feedback rule adds an entry here;
// the rules never know a sound exists.
import { weaponSounds, type SoundCueId } from '../../content/audio/sound-cues';
import { matchAlerts } from '../../content/match/match-alerts';
import type { ProjectileExpiry } from '../../domain/projectile/projectile-expiry';
import type { DomainEventsByType, DomainEventType } from '../../domain/world/domain-event';
import type { EntityId } from '../../domain/world/entity';

/** What a rule may ask about the match beyond the event itself. */
export interface EventSoundContext {
  readonly playerId: EntityId | undefined;
  /** Maximum health of a ship still in the world. */
  maxHealthOf(entityId: EntityId): number | undefined;
}

type EventSound<Type extends DomainEventType> = (
  event: DomainEventsByType[Type],
  context: EventSoundContext,
) => readonly SoundCueId[];

const expirySounds: Readonly<Record<ProjectileExpiry, readonly SoundCueId[]>> = {
  range: ['waterSplash'],
  // The ball thuds into sand and stone: the burst of dust is enough.
  island: [],
  'arena-edge': [],
};

export const eventSounds: { readonly [Type in DomainEventType]?: EventSound<Type> } = {
  'weapon-fired': ({ weaponId }) => {
    const cue = Object.hasOwn(weaponSounds, weaponId) ? weaponSounds[weaponId] : undefined;
    return cue ? [cue] : [];
  },
  'projectile-hit': () => ['woodHit'],
  'projectile-expired': ({ reason }) => expirySounds[reason],
  'ship-damaged': ({ entityId, amount, remaining, cause }, context) => {
    const cues: SoundCueId[] = cause.kind === 'ram' ? ['ram'] : [];
    const max = context.maxHealthOf(entityId);
    if (entityId === context.playerId && max !== undefined && remaining > 0) {
      const alarm = matchAlerts.lowHealthFraction * max;
      // Once, as health crosses the line, never again on every later hit.
      if (remaining <= alarm && remaining + amount > alarm) cues.push('healthLow');
    }
    return cues;
  },
  'ship-destroyed': ({ role, points }) => [
    'explosion',
    ...(points > 0 ? (['scorePoint'] as const) : []),
    ...(role.kind === 'player' ? (['playerSinking'] as const) : []),
  ],
  'match-ended': ({ reason }) => [reason === 'time-up' ? 'timeUp' : 'shipLost'],
};

/** The cues an event plays. */
export function cuesForEvent(
  event: DomainEventsByType[DomainEventType],
  context: EventSoundContext,
): readonly SoundCueId[] {
  const rule = eventSounds[event.type] as EventSound<DomainEventType> | undefined;
  return rule ? rule(event, context) : [];
}
