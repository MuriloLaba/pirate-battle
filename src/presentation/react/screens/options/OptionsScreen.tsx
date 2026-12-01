// Options (P4.4, SC-02, SC-08, SC-11): game session time and enemy spawn time, checked as they are
// typed, saved on this device, and used by every match started afterwards (SC-09); the captain's
// name; and the mock network scenario (MS-09).
import { useId, useRef } from 'react';

import { useFocusOnOpen } from '../../hooks/use-focus-on-open';
import { useGameServices } from '../../services/use-game-services';
import { GameButton } from '../../ui-kit/GameButton';
import { Panel } from '../../ui-kit/Panel';
import { SceneBackdrop } from '../../ui-kit/SceneBackdrop';
import { CaptainNameForm } from './CaptainNameForm';
import { NetworkScenarioPanel } from './NetworkScenarioPanel';
import { OptionField } from './OptionField';
import { useOptionsForm } from './use-options-form';
import './options-screen.css';

export function OptionsScreen({ onBack }: { readonly onBack: () => void }) {
  const { options, networkScenarios } = useGameServices();
  const form = useOptionsForm(options);
  const mainRef = useRef<HTMLElement>(null);
  const saveBlockedId = useId();
  useFocusOnOpen(mainRef);

  return (
    <main ref={mainRef} tabIndex={-1} className="options-screen" aria-labelledby="options-title">
      <SceneBackdrop>
        <Panel className="options-panel">
          <h1 id="options-title" className="screen-title">
            Options
          </h1>
          <form
            className="options-form"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              form.save();
            }}
          >
            <OptionField
              label="Game session time"
              text={form.texts.sessionSeconds}
              limit={options.limits.sessionSeconds}
              error={form.errors.sessionSeconds}
              onText={(text) => {
                form.setText('sessionSeconds', text);
              }}
              onStep={(direction) => {
                form.step('sessionSeconds', direction);
              }}
            />
            <OptionField
              label="Enemy spawn time"
              text={form.texts.spawnIntervalSeconds}
              limit={options.limits.spawnIntervalSeconds}
              error={form.errors.spawnIntervalSeconds}
              onText={(text) => {
                form.setText('spawnIntervalSeconds', text);
              }}
              onStep={(direction) => {
                form.step('spawnIntervalSeconds', direction);
              }}
            />
            <p className="ui-note options-form__status" role="status">
              {form.saveState === 'saved' ? 'Options saved. New matches use them.' : ''}
            </p>
            <div className="options-form__actions">
              <GameButton
                submit
                disabled={!form.valid}
                aria-describedby={form.valid ? undefined : saveBlockedId}
              >
                Save
              </GameButton>
            </div>
            {!form.valid && (
              <p id={saveBlockedId} className="ui-note">
                Save turns on once both values are allowed.
              </p>
            )}
          </form>
          <CaptainNameForm />
          {networkScenarios && <NetworkScenarioPanel scenarios={networkScenarios} />}
          <GameButton clickSound="back" className="options-panel__back" onClick={onBack}>
            Main Menu
          </GameButton>
        </Panel>
      </SceneBackdrop>
    </main>
  );
}
