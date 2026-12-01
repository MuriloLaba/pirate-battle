// The main menu (P4.3, SC-01): Play, Options, the controls, and the Ranking and Match History tabs
// of the Captain's Log, and the last result once there is one (SC-11). Play snapshots the saved
// options into the match config (SC-09).
import { useRef } from 'react';

import { SoundToggle } from '../../components/SoundToggle';
import { useFocusOnOpen } from '../../hooks/use-focus-on-open';
import { useLastResult } from '../../records/use-last-result';
import type { Navigate } from '../../routing/screen-route';
import { usePlay } from '../../routing/use-play';
import { useGameServices } from '../../services/use-game-services';
import { GameButton } from '../../ui-kit/GameButton';
import { Panel } from '../../ui-kit/Panel';
import { SceneBackdrop } from '../../ui-kit/SceneBackdrop';
import { TitleBanner } from '../../ui-kit/TitleBanner';
import { ControlsHelp } from './ControlsHelp';
import { MockNetworkNotice } from './MockNetworkNotice';
import './menu-screen.css';

export function MainMenuScreen({ navigate }: { readonly navigate: Navigate }) {
  const lastResult = useLastResult();
  const { networkScenarios } = useGameServices();
  const mainRef = useRef<HTMLElement>(null);
  useFocusOnOpen(mainRef);

  const play = usePlay(navigate);

  return (
    <main ref={mainRef} tabIndex={-1} className="menu-screen" aria-labelledby="menu-title">
      <SceneBackdrop>
        <Panel className="menu-panel">
          <div className="menu-panel__main">
            <div id="menu-title">
              <TitleBanner />
            </div>
            <p className="menu-panel__tagline">Set sail. Take command.</p>
            <nav className="menu-panel__actions" aria-label="Main menu">
              <GameButton onClick={play}>Play</GameButton>
              <GameButton
                onClick={() => {
                  navigate({ screen: 'options' });
                }}
              >
                Options
              </GameButton>
            </nav>
            <p className="ui-note">Navigate the islands. Survive the battle.</p>
            <nav className="menu-panel__log" aria-label="Captain's Log">
              <GameButton
                variant="secondary"
                onClick={() => {
                  navigate({ screen: 'captains-log', tab: 'ranking' });
                }}
              >
                Ranking
              </GameButton>
              <GameButton
                variant="secondary"
                onClick={() => {
                  navigate({ screen: 'captains-log', tab: 'history' });
                }}
              >
                Match History
              </GameButton>
              {lastResult && (
                <GameButton
                  variant="secondary"
                  onClick={() => {
                    navigate({ screen: 'result' });
                  }}
                >
                  Last Result
                </GameButton>
              )}
            </nav>
            {networkScenarios && <MockNetworkNotice scenarios={networkScenarios} />}
          </div>
          <div className="menu-panel__side">
            <ControlsHelp />
            <SoundToggle />
          </div>
        </Panel>
      </SceneBackdrop>
    </main>
  );
}
