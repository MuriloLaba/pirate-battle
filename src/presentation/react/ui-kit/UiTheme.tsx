// Hands the atlas art to the stylesheet as CSS custom properties, once, at the root of the app
// (SC-13). Components then style themselves with plain CSS and real HTML elements, so keyboard
// focus, labels and states work as they do for any button (UI-05, P4.7).
import type { CSSProperties, ReactNode } from 'react';

import { uiArt, type NineSlice } from '../../../content/ui/ui-art';
import { rootAssetUrl, uiFrameImage } from './ui-asset-url';
import './ui-kit.css';

const { panel, primaryButton, secondaryButton, roundButton } = uiArt;

/** `top right bottom left` of a slice, as border-image-slice numbers. */
function sliceNumbers({ top, right, bottom, left }: NineSlice): string {
  return [top, right, bottom, left].map(String).join(' ');
}

const themeVariables = {
  '--ui-panel': uiFrameImage(panel.frame),
  '--ui-panel-slice': sliceNumbers(panel.slice),
  '--ui-button-slice': sliceNumbers(uiArt.buttonSlice),
  '--ui-primary': uiFrameImage(primaryButton.normal),
  '--ui-primary-hover': uiFrameImage(primaryButton.hover),
  '--ui-primary-pressed': uiFrameImage(primaryButton.pressed),
  '--ui-primary-disabled': uiFrameImage(primaryButton.disabled),
  '--ui-secondary': uiFrameImage(secondaryButton.normal),
  '--ui-secondary-pressed': uiFrameImage(secondaryButton.pressed),
  '--ui-round': uiFrameImage(roundButton.normal),
  '--ui-round-hover': uiFrameImage(roundButton.hover),
  '--ui-round-pressed': uiFrameImage(roundButton.pressed),
  '--ui-counter': uiFrameImage(uiArt.hud.counterPanel),
  '--ui-health-frame': uiFrameImage(uiArt.hud.healthFrame),
  '--ui-scene': `url("${rootAssetUrl(uiArt.sceneBackground)}")`,
} as CSSProperties;

export function UiTheme({ children }: { readonly children: ReactNode }) {
  return (
    <div className="ui-theme" style={themeVariables}>
      {children}
    </div>
  );
}
