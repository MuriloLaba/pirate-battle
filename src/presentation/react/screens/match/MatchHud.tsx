// The HUD over the stage (GP-25, SC-03), drawn from the atlas as in assets/sample.png: the
// player's health top left; score, time and the pause button top right. Values sit in description
// lists, so a screen reader can read them on demand; changes are announced by MatchAnnouncer, not
// here (UI-07).
import type { CSSProperties } from 'react';

import type { MatchStatus } from '../../../../application/match/match-status';
import { uiArt, type UiIcon } from '../../../../content/ui/ui-art';
import { healthFraction } from '../../../../domain/health/damage-stage';
import { RoundButton } from '../../ui-kit/RoundButton';
import { uiFrameImage } from '../../ui-kit/ui-asset-url';
import { formatClock } from '../../text/format-clock';

const { hud } = uiArt;

/** The fill frame for a health fraction: the first whose threshold the fraction is above. */
function healthFill(fraction: number) {
  return (hud.healthFills.find((fill) => fraction > fill.above) ?? hud.healthFills.at(-1))?.frame;
}

/** CSS `inset()` showing `fraction` of the fill rectangle, clipped from the right. */
function fillClip(fraction: number): string {
  const { x, y, width, height } = hud.healthFillRect;
  const { width: frameWidth, height: frameHeight } = hud.frameSize;
  const percent = (value: number, total: number) => `${String((value / total) * 100)}%`;
  return `inset(${percent(y, frameHeight)} ${percent(frameWidth - x - width * fraction, frameWidth)} ${percent(frameHeight - y - height, frameHeight)} ${percent(x, frameWidth)})`;
}

function Term({ label, icon }: { readonly label: string; readonly icon: UiIcon }) {
  return (
    <dt className="match-hud__term">
      <span
        className="match-hud__icon"
        aria-hidden="true"
        style={{ '--icon': uiFrameImage(uiArt.icons[icon]) } as CSSProperties}
      />
      <span className="visually-hidden">{label}</span>
    </dt>
  );
}

export interface MatchHudProps {
  readonly status: MatchStatus;
  /** Shown while the match is played. */
  readonly onPause: (() => void) | undefined;
}

export function MatchHud({ status, onPause }: MatchHudProps) {
  const fraction = healthFraction(status.health, status.maxHealth);
  const fill = healthFill(fraction);
  const healthStyle = {
    '--fill': fill ? uiFrameImage(fill) : 'none',
    '--fill-clip': fillClip(fraction),
  } as CSSProperties;

  return (
    <section className="match-hud" aria-label="Match status">
      <dl className="match-hud__group">
        <div className="match-hud__health">
          <Term label="Health" icon="heart" />
          <dd className="match-hud__gauge" style={healthStyle} data-testid="hud-health">
            {status.health} / {status.maxHealth}
          </dd>
        </div>
      </dl>
      <div className="match-hud__right">
        <dl className="match-hud__group">
          <div className="match-hud__counter">
            <Term label="Score" icon="score" />
            <dd data-testid="hud-score">{status.score}</dd>
          </div>
          <div className="match-hud__counter">
            <Term label="Time left" icon="time" />
            <dd data-testid="hud-time">{formatClock(status.secondsLeft)}</dd>
          </div>
        </dl>
        {onPause && (
          <RoundButton icon="pause" label="Pause" className="match-hud__pause" onClick={onPause} />
        )}
      </div>
    </section>
  );
}
