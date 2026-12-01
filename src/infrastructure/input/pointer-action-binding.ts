// Binds an on-screen button (touch or mouse) to one control action. Each button tracks its own
// pointers, so two thumbs can hold "forward" and "fire" at the same time (GP-06).
import type { ActionSink } from '../../application/ports/action-sink';
import type { ControlAction } from '../../domain/control/control-action';

/** The slice of an HTML element this binding needs; keeps the module testable without a DOM. */
export interface PointerTarget extends EventTarget {
  setPointerCapture?(pointerId: number): void;
}

interface PointerLike extends Event {
  readonly pointerId: number;
}

function pointerIdOf(event: Event): number | undefined {
  return 'pointerId' in event ? (event as PointerLike).pointerId : undefined;
}

/** Starts listening; returns the function that stops listening and releases the action. */
export function bindPointerAction(
  element: PointerTarget,
  action: ControlAction,
  sink: ActionSink,
): () => void {
  const activePointers = new Set<number>();

  const onDown = (event: Event) => {
    const id = pointerIdOf(event);
    if (id === undefined) return;
    event.preventDefault();
    element.setPointerCapture?.(id);
    activePointers.add(id);
    sink.press(action);
  };

  const onUp = (event: Event) => {
    const id = pointerIdOf(event);
    if (id === undefined || !activePointers.delete(id)) return;
    if (activePointers.size === 0) sink.release(action);
  };

  const endEvents = ['pointerup', 'pointercancel', 'lostpointercapture'] as const;
  element.addEventListener('pointerdown', onDown);
  for (const type of endEvents) element.addEventListener(type, onUp);

  return () => {
    element.removeEventListener('pointerdown', onDown);
    for (const type of endEvents) element.removeEventListener(type, onUp);
    if (activePointers.size > 0) sink.release(action);
    activePointers.clear();
  };
}
