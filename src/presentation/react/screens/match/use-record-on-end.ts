// Records a match the moment it ends (SC-04, DA-09), once per match: the last result is kept and
// the record goes to the outbox. Leaving a running match never gets here (SC-10).
import { useEffect, useRef, useState } from 'react';

import type { MatchSession } from '../../../../application/match/match-session';
import { recordMatchEnd } from '../../../../application/records/record-match-end';
import type { MatchConfig } from '../../../../domain/config/match-config';
import { useGameServices } from '../../services/use-game-services';

/** The ended match's id, once its record exists. */
export function useRecordOnEnd(
  session: MatchSession | undefined,
  ended: boolean,
  config: MatchConfig,
): string | undefined {
  const { player, outbox, lastResult, createMatchId, now } = useGameServices();
  // Kept across StrictMode's second effect run, so a match is never recorded twice.
  const recorded = useRef(new WeakMap<MatchSession, string>());
  const [last, setLast] = useState<{ readonly session: MatchSession; readonly matchId: string }>();

  useEffect(() => {
    if (!session || !ended) return;
    let matchId = recorded.current.get(session);
    if (matchId === undefined) {
      matchId = createMatchId();
      recorded.current.set(session, matchId);
      recordMatchEnd({
        world: session.world,
        config,
        player: player.getSnapshot(),
        matchId,
        endedAt: now(),
        lastResult,
        outbox,
      });
    }
    // Publishing the record's id is the effect's output, not a render-driven update.
    setLast({ session, matchId });
  }, [session, ended, config, player, outbox, lastResult, createMatchId, now]);

  return last && last.session === session ? last.matchId : undefined;
}
