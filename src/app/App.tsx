// TEMPORARY: a two-state shell (title ↔ match) until screen routing lands in P4.2 (logged in
// ROADMAP "Known debt"). It uses the default config until Options (P4.4) builds the match snapshot.
import { lazy, Suspense, useState } from 'react';

import { defaultGameplayConfig } from '../content/gameplay/default-gameplay-config';
import { createMatchConfig, optionsFromConfig } from '../domain/config/match-config';

const MatchScreen = lazy(() => import('../presentation/react/screens/match/MatchScreen'));

const matchConfig = createMatchConfig(
  defaultGameplayConfig,
  optionsFromConfig(defaultGameplayConfig),
);

export function App() {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <Suspense fallback={<p className="app-shell">Loading…</p>}>
        <MatchScreen
          config={matchConfig}
          onExit={() => {
            setPlaying(false);
          }}
        />
      </Suspense>
    );
  }

  return (
    <main className="app-shell">
      <h1>Pirate Battle</h1>
      <button
        type="button"
        className="app-shell__play"
        onClick={() => {
          setPlaying(true);
        }}
      >
        Play
      </button>
    </main>
  );
}
