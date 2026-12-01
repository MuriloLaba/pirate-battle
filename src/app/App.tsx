// The app: the UI kit's theme around the screen router, which opens on the main menu. Routes live in
// memory, so a reload always lands on the menu (D48). The outbox runner sends finished matches
// whatever screen is open (DA-09).
import { RecordOutboxRunner } from '../presentation/react/records/RecordOutboxRunner';
import { ScreenRouter } from '../presentation/react/routing/ScreenRouter';
import { UiTheme } from '../presentation/react/ui-kit/UiTheme';

export function App() {
  return (
    <UiTheme>
      <RecordOutboxRunner />
      <ScreenRouter initial={{ screen: 'menu' }} />
    </UiTheme>
  );
}
