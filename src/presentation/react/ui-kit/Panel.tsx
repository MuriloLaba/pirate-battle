// The wooden 9-slice panel from the atlas (SC-13): it stretches to its content and keeps its
// corners whole. A <section>, labelled by its heading when it has one.
import type { HTMLAttributes } from 'react';

export function Panel({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <section {...props} className={['ui-panel', className].filter(Boolean).join(' ')} />;
}
