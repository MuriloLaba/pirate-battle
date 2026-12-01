// How the screens name the ways a match ends (SC-04, SC-06): the result title and the short reason
// shown on the result and in the match history. A new end reason fails to compile until named.
import type { EndReason } from '../../../domain/match/match-state';

export const endTitle: Readonly<Record<EndReason, string>> = {
  'time-up': 'Battle complete',
  destroyed: 'Your ship was sunk',
};

export const endReasonText: Readonly<Record<EndReason, string>> = {
  'time-up': 'Time up',
  destroyed: 'Ship sunk',
};
