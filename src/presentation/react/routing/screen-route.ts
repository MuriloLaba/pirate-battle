// Where the player is in the app (P4.2, D48). Screens are kept in memory, not in the URL: a reload
// always opens the main menu, which also ends any match in progress (SC-10).
import type { MatchConfig } from '../../../domain/config/match-config';

export type CaptainsLogTab = 'ranking' | 'history';

export type ScreenRoute =
  | { readonly screen: 'menu' }
  | { readonly screen: 'options' }
  | { readonly screen: 'captains-log'; readonly tab: CaptainsLogTab }
  /** The last completed match, kept on this device (SC-11). */
  | { readonly screen: 'result' }
  /** A match runs on the config snapshot taken when Play was pressed (SC-09). */
  | { readonly screen: 'match'; readonly config: MatchConfig };

export type ScreenId = ScreenRoute['screen'];

export type Navigate = (route: ScreenRoute) => void;
