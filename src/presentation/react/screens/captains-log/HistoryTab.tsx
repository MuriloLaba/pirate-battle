// The player's match history (SC-06): date, points, duration and how each match ended, newest first.
import { useState, useSyncExternalStore } from 'react';

import { captainsLog } from '../../../../content/ui/captains-log';
import { useMatchHistory } from '../../queries/use-match-history';
import { useGameServices } from '../../services/use-game-services';
import { endReasonText } from '../../text/end-reason-text';
import { formatDuration, formatPlayedAt, setupText } from './log-text';
import { PagedList } from './PagedList';

export function HistoryTab() {
  const { player } = useGameServices();
  const me = useSyncExternalStore(player.subscribe, player.getSnapshot);
  const [page, setPage] = useState(1);
  const query = useMatchHistory(me.id, page, captainsLog.pageSize);

  return (
    <>
      <p className="ui-note log-setup">Matches of {me.name} on this device</p>
      <PagedList
        label="Match history"
        query={query}
        page={page}
        onPage={setPage}
        emptyText="No recorded matches yet. Finish a match and it shows here."
        errorText="Your match history could not be loaded."
      >
        {(matches) => (
          <table className="log-table" data-testid="history-table">
            <caption className="visually-hidden">Match history, page {page}</caption>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Points</th>
                <th scope="col">Duration</th>
                <th scope="col">Result</th>
                <th scope="col">Setup</th>
              </tr>
            </thead>
            <tbody>
              {matches.map((match) => (
                <tr key={match.matchId}>
                  <th scope="row">{formatPlayedAt(match.playedAt)}</th>
                  <td>{match.score}</td>
                  <td>{formatDuration(match.durationSeconds)}</td>
                  <td>{endReasonText[match.endReason]}</td>
                  <td>
                    <span className="visually-hidden">
                      {setupText(match.setup.sessionSeconds, match.setup.spawnIntervalSeconds)}
                    </span>
                    <span aria-hidden="true">
                      {match.setup.sessionSeconds}s / {match.setup.spawnIntervalSeconds}s
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </PagedList>
    </>
  );
}
