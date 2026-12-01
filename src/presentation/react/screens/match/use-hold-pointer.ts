// Turns pointer events on one button into hold and release (GP-06): the button is held while at
// least one pointer is down on it, and released when the last one lifts, is cancelled or loses
// capture. A click without a pointer (keyboard, screen reader) is a tap: hold, then release.
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from 'react';

export interface HoldPointerOptions {
  readonly onHold: () => void;
  readonly onRelease: () => void;
}

export interface HoldPointer {
  readonly held: boolean;
  readonly handlers: {
    readonly onPointerDown: (event: PointerEvent<HTMLElement>) => void;
    readonly onPointerUp: (event: PointerEvent<HTMLElement>) => void;
    readonly onPointerCancel: (event: PointerEvent<HTMLElement>) => void;
    readonly onLostPointerCapture: (event: PointerEvent<HTMLElement>) => void;
    readonly onClick: (event: MouseEvent<HTMLElement>) => void;
    readonly onContextMenu: (event: MouseEvent<HTMLElement>) => void;
  };
}

export function useHoldPointer({ onHold, onRelease }: HoldPointerOptions): HoldPointer {
  const pointers = useRef(new Set<number>());
  const callbacks = useRef({ onHold, onRelease });
  const [held, setHeld] = useState(false);

  useLayoutEffect(() => {
    callbacks.current = { onHold, onRelease };
  }, [onHold, onRelease]);

  // A button that goes away while held lets go.
  useEffect(() => {
    const active = pointers.current;
    return () => {
      if (active.size > 0) callbacks.current.onRelease();
      active.clear();
    };
  }, []);

  const lift = (event: PointerEvent<HTMLElement>) => {
    if (!pointers.current.delete(event.pointerId) || pointers.current.size > 0) return;
    setHeld(false);
    callbacks.current.onRelease();
  };

  return {
    held,
    handlers: {
      onPointerDown(event) {
        event.preventDefault();
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          // A synthetic pointer has nothing to capture; it still holds until it lifts.
        }
        const first = pointers.current.size === 0;
        pointers.current.add(event.pointerId);
        if (!first) return;
        setHeld(true);
        callbacks.current.onHold();
      },
      onPointerUp: lift,
      onPointerCancel: lift,
      onLostPointerCapture: lift,
      onClick(event) {
        // `detail` is 0 for clicks no pointer made.
        if (event.detail !== 0 || pointers.current.size > 0) return;
        callbacks.current.onHold();
        callbacks.current.onRelease();
      },
      onContextMenu(event) {
        event.preventDefault();
      },
    },
  };
}
