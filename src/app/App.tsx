// The app: the UI kit's theme around the screen router, which opens on the main menu. Routes live in
// memory, so a reload always lands on the menu (D48).
import { ScreenRouter } from '../presentation/react/routing/ScreenRouter';
import { UiTheme } from '../presentation/react/ui-kit/UiTheme';

export function App() {
  return (
    <UiTheme>
      <ScreenRouter initial={{ screen: 'menu' }} />
    </UiTheme>
  );
}
