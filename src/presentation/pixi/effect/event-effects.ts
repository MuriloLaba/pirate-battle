// Which effects each domain event starts (D08, GP-29, GP-30). A new kind of feedback adds an entry
// here; the rules never know it exists.
import { effectLooks } from '../../../content/effects/effect-looks';
import { shipSheet } from '../../../content/ships/ship-looks';
import type { DomainEventsByType, DomainEventType } from '../../../domain/world/domain-event';
import type { ProjectileExpiry } from '../../../domain/projectile/projectile-expiry';
import type { Unsubscribe } from '../../../shared/events/event-bus';
import { degreesToRadians } from '../../../shared/math/heading';
import type { MatchEvents } from '../../../application/match/match-events';
import { debrisEffect } from './debris-effect';
import type { EffectPlacement } from './effect';
import type { EffectKit } from './effect-kit';
import { flipbookEffect } from './flipbook-effect';
import { ringEffect } from './ring-effect';
import { sinkingEffect } from './sinking-effect';

type EventEffect<Type extends DomainEventType> = (
  event: DomainEventsByType[Type],
  kit: EffectKit,
) => void;

/** Spreads splinters differently per hit without a random source: the golden angle, by id. */
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

function at(kit: EffectKit, x: number, y: number, rotation = 0): EffectPlacement {
  return { x, y, rotation, startSeconds: kit.now() };
}

/** What a ball that ends without hitting a ship leaves behind, by why it ended. */
const expiryEffects: Readonly<Record<ProjectileExpiry, EventEffect<'projectile-expired'>>> = {
  range: ({ position }, kit) => {
    kit.play(
      ringEffect(kit.over, kit.textures, effectLooks.splash, at(kit, position.x, position.y)),
    );
  },
  island: ({ position }, kit) => {
    kit.play(
      flipbookEffect(
        kit.over,
        kit.textures,
        effectLooks.islandDust,
        at(kit, position.x, position.y),
      ),
    );
  },
  // The ball leaves the arena out of sight: nothing to show.
  'arena-edge': () => undefined,
};

export const eventEffects: { readonly [Type in DomainEventType]?: EventEffect<Type> } = {
  'weapon-fired': ({ launches }, kit) => {
    for (const launch of launches) {
      const { x, y } = launch.position;
      kit.play(
        flipbookEffect(
          kit.over,
          kit.textures,
          effectLooks.muzzleFlash,
          at(kit, x, y, launch.heading),
        ),
      );
    }
  },
  'projectile-hit': ({ position, projectileId }, kit) => {
    const { x, y } = position;
    kit.play(flipbookEffect(kit.over, kit.textures, effectLooks.hitBurst, at(kit, x, y)));
    kit.play(
      debrisEffect(
        kit.over,
        kit.textures,
        effectLooks.splinters,
        at(kit, x, y, projectileId * GOLDEN_ANGLE),
      ),
    );
  },
  'projectile-expired': (event, kit) => {
    expiryEffects[event.reason](event, kit);
  },
  'ship-destroyed': ({ position, heading, role }, kit) => {
    const { x, y } = position;
    // The player's wreck stays in the world and its own view fades it (D41).
    if (role.kind === 'enemy') {
      const rotation = heading + degreesToRadians(shipSheet.artRotationDegrees);
      kit.play(
        sinkingEffect(
          kit.under,
          kit.textures.wreck(role),
          effectLooks.sinking,
          at(kit, x, y, rotation),
        ),
      );
    }
    kit.play(flipbookEffect(kit.over, kit.textures, effectLooks.shipExplosion, at(kit, x, y)));
  },
};

/** Starts the effects of every event the match reports, until the returned function is called. */
export function attachEventEffects(events: MatchEvents, kit: EffectKit): Unsubscribe {
  const subscriptions = (Object.keys(eventEffects) as DomainEventType[]).map((type) => {
    const effect = eventEffects[type] as EventEffect<DomainEventType> | undefined;
    return events.on(type, (event) => {
      effect?.(event, kit);
    });
  });
  return () => {
    for (const unsubscribe of subscriptions) unsubscribe();
  };
}
