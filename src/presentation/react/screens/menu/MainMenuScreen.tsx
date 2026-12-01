// The main menu (P4.3, SC-01): Play, Options, the controls, and the Ranking and Match History tabs
// of the Captain's Log. Play snapshots the saved options into the match config (SC-09).
import { useRef } from 'react';

import { defaultGameplayConfig } from '../../../../content/gameplay/default-gameplay-config';
import { createMatchConfig } from '../../../../domain/config/match-config';
import { SoundToggle } from '../../components/SoundToggle';
import { useFocusOnOpen } from '../../hooks/use-focus-on-open';
import type { Navigate } from '../../routing/screen-route';
import { useGameServices } from '../../services/use-game-services';
import { GameButton } from '../../ui-kit/GameButton';
import { Panel } from '../../ui-kit/Panel';
import { SceneBackdrop } from '../../ui-kit/SceneBackdrop';
import { TitleBanner } from '../../ui-kit/TitleBanner';
import { ControlsHelp } from './ControlsHelp';
import './menu-screen.css';

export function MainMenuScreen({ navigate }: { readonly navigate: Navigate }) {
  const { options } = useGameServices();
  const mainRef = useRef<HTMLElement>(null);
  useFocusOnOpen(mainRef);

  const play = () => {
    navigate({
      screen: 'match',
      config: createMatchConfig(defaultGameplayConfig, options.getSnapshot()),
    });
  };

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
            </nav>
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
