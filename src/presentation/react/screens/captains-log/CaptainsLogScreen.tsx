// TEMPORARY: the Captain's Log with its Ranking and Match History tabs (SC-01). The tabs work; their
// content arrives with the ranking and history queries (P5.6, logged in ROADMAP "Known debt").
import { useRef, type KeyboardEvent } from 'react';

import { useFocusOnOpen } from '../../hooks/use-focus-on-open';
import type { CaptainsLogTab, Navigate } from '../../routing/screen-route';
import { GameButton } from '../../ui-kit/GameButton';
import { Panel } from '../../ui-kit/Panel';
import { SceneBackdrop } from '../../ui-kit/SceneBackdrop';
import './captains-log-screen.css';

const tabs: readonly {
  readonly id: CaptainsLogTab;
  readonly label: string;
  readonly empty: string;
}[] = [
  { id: 'ranking', label: 'Ranking', empty: 'The ranking is not available yet.' },
  { id: 'history', label: 'Match History', empty: 'Your match history is not available yet.' },
];

export interface CaptainsLogScreenProps {
  readonly tab: CaptainsLogTab;
  readonly navigate: Navigate;
  readonly onBack: () => void;
}

export function CaptainsLogScreen({ tab, navigate, onBack }: CaptainsLogScreenProps) {
  const mainRef = useRef<HTMLElement>(null);
  const tabRefs = useRef(new Map<CaptainsLogTab, HTMLButtonElement>());
  useFocusOnOpen(mainRef);
  const current = tabs.find((entry) => entry.id === tab) ?? tabs[0];

  const select = (id: CaptainsLogTab) => {
    navigate({ screen: 'captains-log', tab: id });
    tabRefs.current.get(id)?.focus();
  };
  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const index = tabs.findIndex((entry) => entry.id === tab);
    const offset = event.key === 'ArrowRight' ? 1 : -1;
    const next = tabs[(index + offset + tabs.length) % tabs.length];
    if (next) select(next.id);
  };

  return (
    <main ref={mainRef} tabIndex={-1} className="captains-log-screen" aria-labelledby="log-title">
      <SceneBackdrop>
        <Panel className="captains-log-panel">
          <h1 id="log-title" className="screen-title">
            Captain&apos;s Log
          </h1>
          <div className="captains-log__tabs" role="tablist" aria-label="Captain's Log">
            {tabs.map((entry) => (
              <button
                key={entry.id}
                ref={(element) => {
                  if (element) tabRefs.current.set(entry.id, element);
                  else tabRefs.current.delete(entry.id);
                }}
                type="button"
                role="tab"
                id={`log-tab-${entry.id}`}
                aria-selected={entry.id === tab}
                aria-controls="log-panel"
                tabIndex={entry.id === tab ? 0 : -1}
                className="captains-log__tab"
                onClick={() => {
                  select(entry.id);
                }}
                onKeyDown={onKeyDown}
              >
                {entry.label}
              </button>
            ))}
          </div>
          <div
            id="log-panel"
            role="tabpanel"
            aria-labelledby={`log-tab-${tab}`}
            className="captains-log__panel"
          >
            <p className="ui-note">{current?.empty}</p>
          </div>
          <GameButton variant="secondary" clickSound="back" onClick={onBack}>
            Main Menu
          </GameButton>
        </Panel>
      </SceneBackdrop>
    </main>
  );
}
