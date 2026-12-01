// The ranking (SC-05, DA-03): matches played with the setup saved in Options, best first. The
// player's own rows carry a "You" badge.
import { useState, useSyncExternalStore } from 'react';

import { captainsLog } from '../../../../content/ui/captains-log';
import { useLeaderboard } from '../../queries/use-leaderboard';
import { useGameServices } from '../../services/use-game-services';
import { formatPlayedAt, setupText } from './log-text';
import { PagedList } from './PagedList';

export function RankingTab() {
  const { options, player } = useGameServices();
  const setup = useSyncExternalStore(options.subscribe, options.getSnapshot);
  const me = useSyncExternalStore(player.subscribe, player.getSnapshot);
  const [page, setPage] = useState(1);
  const query = useLeaderboard(
    { sessionSeconds: setup.sessionSeconds, spawnIntervalSeconds: setup.spawnIntervalSeconds },
    page,
    captainsLog.pageSize,
  );

  return (
    <>
      <p className="ui-note log-setup">
        {setupText(setup.sessionSeconds, setup.spawnIntervalSeconds)}
      </p>
      <PagedList
        label="Ranking"
        query={query}
        page={page}
        onPage={setPage}
        emptyText="No matches with this setup yet. Be the first captain on the board."
        errorText="The ranking could not be loaded."
      >
        {(entries) => (
          <table className="log-table" data-testid="ranking-table">
            <caption className="visually-hidden">Ranking, page {page}</caption>
            <thead>
              <tr>
                <th scope="col">Rank</th>
                <th scope="col">Captain</th>
                <th scope="col">Points</th>
                <th scope="col">Played</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr
                  key={entry.matchId}
                  className={entry.playerId === me.id ? 'log-table__mine' : undefined}
                >
                  <td>{entry.rank}</td>
                  <th scope="row">
                    {entry.playerName}
                    {entry.playerId === me.id && <span className="log-badge">You</span>}
                  </th>
                  <td>{entry.score}</td>
                  <td>{formatPlayedAt(entry.playedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </PagedList>
    </>
  );
}
