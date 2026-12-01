// Keyboard input for combat. It is attached only while the match is being played and detached on
// pause, result or exit, so game keys are never captured elsewhere (UI-08).
import type { ActionSink } from '../../application/ports/action-sink';
import type { ControlAction, GameCommand } from '../../domain/control/control-action';
import type { KeyBindings } from '../../domain/control/key-bindings';

export interface KeyboardDeviceOptions {
  /** Usually `window`; any EventTarget delivering keydown, keyup and blur works. */
  readonly target: EventTarget;
  readonly bindings: KeyBindings;
  readonly sink: ActionSink;
  readonly onCommand: (command: GameCommand) => void;
}

export class DuplicateKeyBindingError extends Error {
  constructor(code: string) {
    super(`Key "${code}" is bound to more than one action or command.`);
    this.name = 'DuplicateKeyBindingError';
  }
}

type Binding =
  | { readonly kind: 'action'; readonly action: ControlAction }
  | {
      readonly kind: 'command';
      readonly command: GameCommand;
    };

function indexBindings(bindings: KeyBindings): ReadonlyMap<string, Binding> {
  const byCode = new Map<string, Binding>();
  const add = (code: string, binding: Binding) => {
    if (byCode.has(code)) throw new DuplicateKeyBindingError(code);
    byCode.set(code, binding);
  };
  for (const [action, codes] of Object.entries(bindings.actions) as [ControlAction, string[]][]) {
    for (const code of codes) add(code, { kind: 'action', action });
  }
  for (const [command, codes] of Object.entries(bindings.commands) as [GameCommand, string[]][]) {
    for (const code of codes) add(code, { kind: 'command', command });
  }
  return byCode;
}

function isKeyboardEvent(event: Event): event is KeyboardEvent {
  return 'code' in event;
}

/** Starts listening; returns the function that stops listening and releases every key. */
export function attachKeyboardDevice({
  target,
  bindings,
  sink,
  onCommand,
}: KeyboardDeviceOptions): () => void {
  const byCode = indexBindings(bindings);

  const bindingOf = (event: Event): Binding | undefined => {
    if (!isKeyboardEvent(event)) return undefined;
    // Leave browser and OS shortcuts (Ctrl+R, Cmd+Q...) alone.
    if (event.ctrlKey || event.metaKey || event.altKey) return undefined;
    return byCode.get(event.code);
  };

  const onKeyDown = (event: Event) => {
    const binding = bindingOf(event);
    if (!binding) return;
    // Only bound keys are swallowed, so Space does not scroll and Tab still moves focus.
    event.preventDefault();
    if ((event as KeyboardEvent).repeat) return;
    if (binding.kind === 'action') sink.press(binding.action);
    else onCommand(binding.command);
  };

  const onKeyUp = (event: Event) => {
    const binding = bindingOf(event);
    if (binding?.kind !== 'action') return;
    event.preventDefault();
    sink.release(binding.action);
  };

  const onBlur = () => {
    sink.releaseAll();
  };

  target.addEventListener('keydown', onKeyDown);
  target.addEventListener('keyup', onKeyUp);
  target.addEventListener('blur', onBlur);

  return () => {
    target.removeEventListener('keydown', onKeyDown);
    target.removeEventListener('keyup', onKeyUp);
    target.removeEventListener('blur', onBlur);
    sink.releaseAll();
  };
}
