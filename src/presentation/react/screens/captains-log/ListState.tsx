// What a list shows when it has no rows to show (DA-05): loading, an error with Retry, or empty.
// Every state is a live region, so a screen reader hears the change.
import { GameButton } from '../../ui-kit/GameButton';

export type ListStateProps =
  | { readonly kind: 'loading' }
  | { readonly kind: 'empty'; readonly text: string }
  | { readonly kind: 'error'; readonly text: string; readonly onRetry: () => void };

export function ListState(props: ListStateProps) {
  return (
    <div className="log-state" data-list-state={props.kind}>
      <p role={props.kind === 'error' ? 'alert' : 'status'} className="ui-note">
        {props.kind === 'loading' ? 'Loading…' : props.text}
      </p>
      {props.kind === 'error' && (
        <GameButton variant="secondary" onClick={props.onRetry}>
          Retry
        </GameButton>
      )}
    </div>
  );
}
