// Touch buttons for the helm and the guns (GP-06, UI-02), shown on touch screens only (CSS
// `pointer: coarse`). They feed the same action sink as the keyboard and exist only while the match
// is played (UI-08). Every finger is tracked on its own, so holding forward while firing works.
import type { CSSProperties } from 'react';

import type { ActionSink } from '../../../../application/ports/action-sink';
import { actionLabels } from '../../../../content/input/control-labels';
import { touchLayout } from '../../../../content/input/touch-layout';
import { uiArt } from '../../../../content/ui/ui-art';
import { uiFrameImage } from '../../ui-kit/ui-asset-url';
import { useHoldPointer } from './use-hold-pointer';

function TouchButton({
  sink,
  button,
}: {
  readonly sink: ActionSink;
  readonly button: (typeof touchLayout)[number]['buttons'][number];
}) {
  const { action, icon, slot } = button;
  const { held, handlers } = useHoldPointer({
    onHold: () => {
      sink.press(action);
    },
    onRelease: () => {
      sink.release(action);
    },
  });
  return (
    <button
      type="button"
      className={`touch-button touch-button--${slot}${held ? ' touch-button--held' : ''}`}
      aria-label={actionLabels[action]}
      aria-pressed={held}
      data-action={action}
      style={{ '--icon': uiFrameImage(uiArt.icons[icon]) } as CSSProperties}
      {...handlers}
    />
  );
}

export function TouchControls({ sink }: { readonly sink: ActionSink | undefined }) {
  if (!sink) return null;
  return (
    <div className="touch-controls">
      {touchLayout.map((cluster) => (
        <div
          key={cluster.id}
          role="group"
          aria-label={cluster.label}
          className={`touch-controls__cluster touch-controls__cluster--${cluster.id}`}
        >
          {cluster.buttons.map((button) => (
            <TouchButton key={button.action} sink={sink} button={button} />
          ))}
        </div>
      ))}
    </div>
  );
}
