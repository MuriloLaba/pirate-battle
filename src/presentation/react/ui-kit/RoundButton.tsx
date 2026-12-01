// The round brass button with an atlas icon (SC-13), for steppers and small actions. Icon-only, so
// its label is required and becomes the accessible name (UI-06).
import type { ButtonHTMLAttributes, CSSProperties } from 'react';

import { uiArt, type UiIcon } from '../../../content/ui/ui-art';
import { uiFrameImage } from './ui-asset-url';
import { useUiSound } from './use-ui-sound';

export interface RoundButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'type'
> {
  readonly icon: UiIcon;
  readonly label: string;
}

export function RoundButton({ icon, label, className, onClick, ...props }: RoundButtonProps) {
  const playUiSound = useUiSound();
  return (
    <button
      {...props}
      type="button"
      aria-label={label}
      title={label}
      className={['round-button', className].filter(Boolean).join(' ')}
      onClick={(event) => {
        playUiSound('click');
        onClick?.(event);
      }}
    >
      <span
        className="round-button__icon"
        aria-hidden="true"
        style={{ '--icon': uiFrameImage(uiArt.icons[icon]) } as CSSProperties}
      />
    </button>
  );
}
