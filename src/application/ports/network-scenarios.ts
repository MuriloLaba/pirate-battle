// The mock API's network conditions, as the Options screen controls them (MS-09). The scenarios
// live in src/mocks; app/ hands their controls to the screens, which never import mocks (D22).

export interface NetworkScenarioInfo {
  readonly id: string;
  readonly label: string;
  readonly description: string;
}

export interface NetworkScenarios {
  readonly list: readonly NetworkScenarioInfo[];
  /** The scenario the mock API runs now. */
  readonly current: string;
  /** The scenario a fresh visit or Reset Data starts with; any other one fails or slows on purpose. */
  readonly defaultId: string;
  /** Switches scenario; the page reloads so every request uses it from the start. */
  select(id: string): void;
  /** Back to the seeded data, the default scenario and no pending records; reloads the page. */
  reset(): void;
}
