// TEMPORARY: the Captain's Log with its Ranking and Match History tabs (SC-01). The tabs work; their
// content arrives with the ranking and history queries (P5.6, logged in ROADMAP "Known debt").
import { useRef } from 'react';

import { useFocusOnOpen } from '../../hooks/use-focus-on-open';
import type { CaptainsLogTab, Navigate } from '../../routing/screen-route';
import { GameButton } from '../../ui-kit/GameButton';
import { Panel } from '../../ui-kit/Panel';
import { SceneBackdrop } from '../../ui-kit/SceneBackdrop';
import { Tabs, type TabItem } from '../../ui-kit/Tabs';
import './captains-log-screen.css';

const tabs: readonly TabItem<CaptainsLogTab>[] = [
  { id: 'ranking', label: 'Ranking' },
  { id: 'history', label: 'Match History' },
];

const emptyText: Readonly<Record<CaptainsLogTab, string>> = {
  ranking: 'The ranking is not available yet.',
  history: 'Your match history is not available yet.',
};

export interface CaptainsLogScreenProps {
  readonly tab: CaptainsLogTab;
  readonly navigate: Navigate;
  readonly onBack: () => void;
}

export function CaptainsLogScreen({ tab, navigate, onBack }: CaptainsLogScreenProps) {
  const mainRef = useRef<HTMLElement>(null);
  useFocusOnOpen(mainRef);

  return (
    <main ref={mainRef} tabIndex={-1} className="captains-log-screen" aria-labelledby="log-title">
      <SceneBackdrop>
        <Panel className="captains-log-panel">
          <h1 id="log-title" className="screen-title">
            Captain&apos;s Log
          </h1>
          <Tabs
            label="Captain's Log"
            tabs={tabs}
            selected={tab}
            onSelect={(id) => {
              navigate({ screen: 'captains-log', tab: id });
            }}
          >
            <p className="ui-note captains-log__empty">{emptyText[tab]}</p>
          </Tabs>
          <GameButton clickSound="back" onClick={onBack}>
            Main Menu
          </GameButton>
        </Panel>
      </SceneBackdrop>
    </main>
  );
}
