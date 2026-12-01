// The Captain's Log (SC-01, SC-05, SC-06, sample_ranking.png): the Ranking and Match History tabs.
// A tab mounts its list when shown, so showing a tab again refreshes it (DA-06).
import { useRef } from 'react';

import { useFocusOnOpen } from '../../hooks/use-focus-on-open';
import type { CaptainsLogTab, Navigate } from '../../routing/screen-route';
import { GameButton } from '../../ui-kit/GameButton';
import { Panel } from '../../ui-kit/Panel';
import { SceneBackdrop } from '../../ui-kit/SceneBackdrop';
import { Tabs, type TabItem } from '../../ui-kit/Tabs';
import { HistoryTab } from './HistoryTab';
import { PendingRecordsNotice } from './PendingRecordsNotice';
import { RankingTab } from './RankingTab';
import './captains-log-screen.css';

const tabs: readonly TabItem<CaptainsLogTab>[] = [
  { id: 'ranking', label: 'Ranking' },
  { id: 'history', label: 'Match History' },
];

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
          <PendingRecordsNotice />
          <Tabs
            label="Captain's Log"
            tabs={tabs}
            selected={tab}
            onSelect={(id) => {
              navigate({ screen: 'captains-log', tab: id });
            }}
          >
            {tab === 'ranking' ? <RankingTab key="ranking" /> : <HistoryTab key="history" />}
          </Tabs>
          <GameButton clickSound="back" onClick={onBack}>
            Main Menu
          </GameButton>
        </Panel>
      </SceneBackdrop>
    </main>
  );
}
