// What the screen reader hears during a match (UI-07): the start, a resume, little time left and a
// badly damaged hull, each once, when it happens; never the ticking clock or every frame. Pauses
// and the end open dialogs, which announce themselves.
import type { MatchStatus } from '../../../../application/match/match-status';
import { matchAlerts } from '../../../../content/match/match-alerts';
import { healthFraction } from '../../../../domain/health/damage-stage';

const isPlayed = (status: MatchStatus | null) =>
  status?.phase === 'running' && status.pauseReason === null;

export function announcementFor(previous: MatchStatus | null, next: MatchStatus): string | null {
  if (next.phase !== 'running') return null;
  if (previous?.phase !== 'running') return 'The battle has begun.';
  if (next.pauseReason === null && previous.pauseReason !== null) return 'Battle resumed.';
  if (!isPlayed(previous) || !isPlayed(next)) return null;

  const warning = matchAlerts.timeWarningSeconds;
  if (next.secondsLeft === warning && previous.secondsLeft > warning) {
    return `${String(warning)} seconds left.`;
  }
  const low = matchAlerts.lowHealthFraction;
  if (
    healthFraction(next.health, next.maxHealth) <= low &&
    healthFraction(previous.health, previous.maxHealth) > low
  ) {
    return 'Your hull is badly damaged.';
  }
  return null;
}
