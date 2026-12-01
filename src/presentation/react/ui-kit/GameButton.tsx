// The gold menu button (primary) and the dark one (secondary) from the atlas, with hover, pressed
// and disabled art (SC-13). A real <button>, so focus and keyboard work as usual (UI-05).
import type { ButtonHTMLAttributes } from 'react';

import { useUiSound } from './use-ui-sound';

export interface GameButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  readonly variant?: 'primary' | 'secondary';
  /** Submits its form instead of acting on its own. */
  readonly submit?: boolean;
  /** The cue it plays when pressed. */
  readonly clickSound?: 'click' | 'back';
}

export function GameButton({
  variant = 'primary',
  submit = false,
  clickSound = 'click',
  className,
  onClick,
  ...props
}: GameButtonProps) {
  const playUiSound = useUiSound();
  const classes = ['game-button', `game-button--${variant}`, className].filter(Boolean).join(' ');
  const handleClick: GameButtonProps['onClick'] = (event) => {
    playUiSound(clickSound);
    onClick?.(event);
  };
  return submit ? (
    <button {...props} type="submit" className={classes} onClick={handleClick} />
  ) : (
    <button {...props} type="button" className={classes} onClick={handleClick} />
  );
}
