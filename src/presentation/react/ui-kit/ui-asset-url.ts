// URLs of the UI art served from public/game-assets (D24), with the 2× copy for sharp screens (D29).
import { servedAssetsConfig } from '../../../content/assets/served-assets';
import type { UiFrame } from '../../../content/ui/ui-art';

const root = `${import.meta.env.BASE_URL}${servedAssetsConfig.publicPath}`;

export function uiFrameUrl(frame: UiFrame, density: 'default' | 'retina' = 'default'): string {
  return `${root}/${servedAssetsConfig.densities[density]}/${frame}.png`;
}

/** A CSS image that picks the 1× or 2× file by the screen's pixel density. */
export function uiFrameImage(frame: UiFrame): string {
  return `image-set(url("${uiFrameUrl(frame)}") 1x, url("${uiFrameUrl(frame, 'retina')}") 2x)`;
}

/** A file at the root of the served assets. */
export function rootAssetUrl(file: string): string {
  return `${root}/${file}`;
}
