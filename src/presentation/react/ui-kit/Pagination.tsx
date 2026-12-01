// Previous and next page around "Page 1 of 3" (P4.1, sample_ranking.png). The page text is a live
// region, so a screen reader hears the new page after a press.
import { RoundButton } from './RoundButton';

export interface PaginationProps {
  /** Names what is paged, e.g. "Ranking pages". */
  readonly label: string;
  /** 1-based. */
  readonly page: number;
  readonly pageCount: number;
  readonly onPage: (page: number) => void;
}

export function Pagination({ label, page, pageCount, onPage }: PaginationProps) {
  const last = Math.max(1, pageCount);
  return (
    <nav className="ui-pagination" aria-label={label}>
      <RoundButton
        icon="turn-left"
        label="Previous page"
        className="ui-pagination__button"
        disabled={page <= 1}
        onClick={() => {
          onPage(page - 1);
        }}
      />
      <p className="ui-pagination__text" aria-live="polite">
        Page {page} of {last}
      </p>
      <RoundButton
        icon="turn-right"
        label="Next page"
        className="ui-pagination__button"
        disabled={page >= last}
        onClick={() => {
          onPage(page + 1);
        }}
      />
    </nav>
  );
}
