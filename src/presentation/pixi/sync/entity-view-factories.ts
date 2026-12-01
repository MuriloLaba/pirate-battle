// Registry of entity views, tried in order; the first factory that draws an entity owns its view.
import { projectileViewFactory } from '../projectile/projectile-view';
import { shipViewFactory } from '../ship/ship-view';
import type { EntityViewFactory } from './entity-view';

export const entityViewFactories: readonly EntityViewFactory[] = [
  shipViewFactory,
  projectileViewFactory,
];
