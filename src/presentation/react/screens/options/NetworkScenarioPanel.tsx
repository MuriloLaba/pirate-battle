// The mock API's network scenario (MS-09): pick how the Captain's Log server behaves, or reset it to
// its first state. Both reload the page, so every request runs under the new scenario.
import { useId, useState } from 'react';

import type { NetworkScenarios } from '../../../../application/ports/network-scenarios';
import { GameButton } from '../../ui-kit/GameButton';

export function NetworkScenarioPanel({ scenarios }: { readonly scenarios: NetworkScenarios }) {
  const [selected, setSelected] = useState(scenarios.current);
  const id = useId();
  const description = scenarios.list.find((scenario) => scenario.id === selected)?.description;

  return (
    <section className="network-panel" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="network-panel__title">
        Mock network
      </h2>
      <div className="option-field">
        <label className="option-field__label" htmlFor={id}>
          Scenario
        </label>
        <select
          id={id}
          className="network-panel__select"
          value={selected}
          aria-describedby={`${id}-description`}
          onChange={(event) => {
            setSelected(event.target.value);
          }}
        >
          {scenarios.list.map((scenario) => (
            <option key={scenario.id} value={scenario.id}>
              {scenario.label}
            </option>
          ))}
        </select>
        <p id={`${id}-description`} className="ui-note">
          {description}
        </p>
      </div>
      <div className="options-form__actions">
        <GameButton
          variant="secondary"
          disabled={selected === scenarios.current}
          onClick={() => {
            scenarios.select(selected);
          }}
        >
          Apply Scenario
        </GameButton>
        <GameButton
          variant="secondary"
          onClick={() => {
            scenarios.reset();
          }}
        >
          Reset Data
        </GameButton>
      </div>
    </section>
  );
}
