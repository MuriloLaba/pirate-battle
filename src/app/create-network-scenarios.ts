// The Options screen's network scenario controls (MS-09) on the running mock API. Every change
// reloads the page, so each request after it runs under the new scenario from the start.
import type { NetworkScenarios } from '../application/ports/network-scenarios';
import type { KeyValueStorage } from '../application/ports/key-value-storage';
import { storageKeys } from '../application/storage/storage-keys';
import type { MockServerControl } from '../mocks/start-mock-server';

export function createNetworkScenarios(
  control: MockServerControl,
  storage: KeyValueStorage,
  reload: () => void,
): NetworkScenarios {
  return {
    list: control.scenarios,
    current: control.current(),
    defaultId: control.defaultId,
    select(id) {
      control.select(id);
      reload();
    },
    reset() {
      control.reset();
      storage.remove(storageKeys.pendingRecords);
      storage.remove(storageKeys.lastResult);
      reload();
    },
  };
}
