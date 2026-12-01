// A modal dialog on the wooden panel over a dimmed backdrop (P4.1, UI-05). Focus moves to the
// panel when it opens (not to a button, so a key still held from play activates nothing) and Tab
// stays inside until it closes.
import { useRef, type ReactNode } from 'react';

import { useFocusOnOpen } from '../hooks/use-focus-on-open';
import { useFocusTrap } from '../hooks/use-focus-trap';
import { Panel } from './Panel';

export interface ModalDialogProps {
  /** Id of the heading that names the dialog. */
  readonly labelledBy: string;
  readonly describedBy?: string;
  /** `alertdialog` for errors that need an answer. */
  readonly role?: 'dialog' | 'alertdialog';
  readonly className?: string;
  readonly children: ReactNode;
}

export function ModalDialog({
  labelledBy,
  describedBy,
  role = 'dialog',
  className,
  children,
}: ModalDialogProps) {
  const panel = useRef<HTMLElement>(null);
  useFocusOnOpen(panel);
  useFocusTrap(panel);
  return (
    <div className="modal-backdrop">
      <Panel
        ref={panel}
        tabIndex={-1}
        role={role}
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        className={['modal-dialog', className].filter(Boolean).join(' ')}
      >
        {children}
      </Panel>
    </div>
  );
}
