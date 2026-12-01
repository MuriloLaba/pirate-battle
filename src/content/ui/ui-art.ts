// Art of the menus and dialogs, from the UI atlas (SC-13, docs/assets/ASSET_CATALOG.md §5). Frames
// are files under png/<density>/ui/ (true 2× copies exist, D29); slices and the content inset come
// from the atlas metadata in assets/spritesheet/ui_sheet.json, in logical (1×) pixels.

/** A UI frame file, relative to the density folder, without extension. */
export type UiFrame = `ui/${string}`;

export interface NineSlice {
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly left: number;
}

export interface UiArt {
  readonly panel: { readonly frame: UiFrame; readonly slice: NineSlice };
  readonly title: UiFrame;
  readonly primaryButton: Readonly<Record<'normal' | 'hover' | 'pressed' | 'disabled', UiFrame>>;
  readonly secondaryButton: Readonly<Record<'normal' | 'pressed', UiFrame>>;
  /** Corners of the menu buttons kept whole when a button stretches. */
  readonly buttonSlice: NineSlice;
  readonly roundButton: Readonly<Record<'normal' | 'hover' | 'pressed', UiFrame>>;
  readonly icons: Readonly<Record<UiIcon, UiFrame>>;
  /** Files at the root of the served assets. */
  readonly sceneBackground: string;
  readonly studioLogo: string;
}

export type UiIcon =
  'close' | 'home' | 'minus' | 'pause' | 'play' | 'plus' | 'restart' | 'settings';

export const uiArt: UiArt = {
  panel: {
    frame: 'ui/menu/panel_menu',
    // Atlas `borders` of panel_menu.
    slice: { top: 40, right: 32, bottom: 40, left: 32 },
  },
  title: 'ui/menu/title_pirate_battle',
  primaryButton: {
    normal: 'ui/menu/button_primary_normal',
    hover: 'ui/menu/button_primary_hover',
    pressed: 'ui/menu/button_primary_pressed',
    disabled: 'ui/menu/button_primary_disabled',
  },
  secondaryButton: {
    normal: 'ui/menu/button_secondary_normal',
    pressed: 'ui/menu/button_secondary_pressed',
  },
  // Measured on the 256 × 88 art: the brass bolts end about 44 px in, the rims 30 px.
  buttonSlice: { top: 30, right: 44, bottom: 30, left: 44 },
  roundButton: {
    normal: 'ui/controls/button_round_normal',
    hover: 'ui/controls/button_round_hover',
    pressed: 'ui/controls/button_round_pressed',
  },
  icons: {
    close: 'ui/controls/icon_close',
    home: 'ui/controls/icon_home',
    minus: 'ui/controls/icon_minus',
    pause: 'ui/controls/icon_pause',
    play: 'ui/controls/icon_play',
    plus: 'ui/controls/icon_plus',
    restart: 'ui/controls/icon_restart',
    settings: 'ui/controls/icon_settings',
  },
  sceneBackground: 'ui_scene_background.png',
  studioLogo: 'logo_jungle_gaming.svg',
};
