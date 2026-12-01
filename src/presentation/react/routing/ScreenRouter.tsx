// Shows one screen at a time (P4.2, D48). Each screen is an entry of `screens`, keyed by its route;
// a new screen adds a route and an entry, and the router never changes. The match screen is loaded
// lazily, so Pixi is not in the menu's bundle (ARCHITECTURE §3).
import { lazy, Suspense, useState, type ReactNode } from 'react';

import { CaptainsLogScreen } from '../screens/captains-log/CaptainsLogScreen';
import { MainMenuScreen } from '../screens/menu/MainMenuScreen';
import { OptionsScreen } from '../screens/options/OptionsScreen';
import { ResultScreen } from '../screens/result/ResultScreen';
import { usePlay } from './use-play';
import type { Navigate, ScreenId, ScreenRoute } from './screen-route';

const MatchScreen = lazy(() => import('../screens/match/MatchScreen'));

type RouteOf<Id extends ScreenId> = Extract<ScreenRoute, { readonly screen: Id }>;

type ScreenRenderer<Id extends ScreenId> = (route: RouteOf<Id>, navigate: Navigate) => ReactNode;

const toMenu = (navigate: Navigate) => () => {
  navigate({ screen: 'menu' });
};

const screens: { readonly [Id in ScreenId]: ScreenRenderer<Id> } = {
  menu: (_route, navigate) => <MainMenuScreen navigate={navigate} />,
  options: (_route, navigate) => <OptionsScreen onBack={toMenu(navigate)} />,
  'captains-log': (route, navigate) => (
    <CaptainsLogScreen tab={route.tab} navigate={navigate} onBack={toMenu(navigate)} />
  ),
  result: (_route, navigate) => <ResultRoute navigate={navigate} />,
  match: (route, navigate) => (
    <Suspense fallback={<p className="screen-loading">Loading…</p>}>
      <MatchScreen config={route.config} onExit={toMenu(navigate)} />
    </Suspense>
  ),
};

/** Play Again from the last result starts a match with the options saved now. */
function ResultRoute({ navigate }: { readonly navigate: Navigate }) {
  const play = usePlay(navigate);
  return <ResultScreen onPlayAgain={play} onBack={toMenu(navigate)} />;
}

export function ScreenRouter({ initial }: { readonly initial: ScreenRoute }) {
  const [route, setRoute] = useState<ScreenRoute>(initial);
  const render = screens[route.screen] as ScreenRenderer<ScreenId>;
  return render(route, setRoute);
}
