// The blurred battle scene behind every menu (GDD §11) and the studio logo in the corner.
import type { ReactNode } from 'react';

import { uiArt } from '../../../content/ui/ui-art';
import { rootAssetUrl } from './ui-asset-url';

export function SceneBackdrop({ children }: { readonly children: ReactNode }) {
  return (
    <div className="scene-backdrop">
      <div className="scene-backdrop__art" aria-hidden="true" />
      <div className="scene-backdrop__content">{children}</div>
      <img
        className="scene-backdrop__logo"
        src={rootAssetUrl(uiArt.studioLogo)}
        alt="Jungle Gaming"
        width={128}
        height={64}
      />
    </div>
  );
}
