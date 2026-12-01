// Says on the main menu when the mock API runs a scenario other than the default (MS-09), so a slow
// Captain's Log, or failed requests in the browser console, read as the chosen test condition and
// not as a broken app. Hidden under the default scenario.
import type { NetworkScenarios } from '../../../../application/ports/network-scenarios';

export function MockNetworkNotice({ scenarios }: { readonly scenarios: NetworkScenarios }) {
  if (scenarios.current === scenarios.defaultId) return null;
  const label =
    scenarios.list.find((scenario) => scenario.id === scenarios.current)?.label ??
    scenarios.current;
  return (
    <p className="ui-note menu-panel__network" data-testid="mock-network-notice">
      Mock network: <strong>{label}</strong>. Ranking and history requests may fail on purpose;
      change it in Options.
    </p>
  );
}
