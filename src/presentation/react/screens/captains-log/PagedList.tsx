// A paged list of the Captain's Log (DA-05): the table of the page on show, a quiet note while it
// refreshes in the background, its error, empty and loading states, and the pagination.
import type { UseQueryResult } from '@tanstack/react-query';
import type { ReactNode } from 'react';

import type { Page } from '../../../../contracts/page';
import { Pagination } from '../../ui-kit/Pagination';
import { ListState } from './ListState';

export interface PagedListProps<Item> {
  readonly label: string;
  readonly query: UseQueryResult<Page<Item>>;
  readonly page: number;
  readonly onPage: (page: number) => void;
  readonly emptyText: string;
  readonly errorText: string;
  readonly children: (items: readonly Item[]) => ReactNode;
}

export function PagedList<Item>({
  label,
  query,
  page,
  onPage,
  emptyText,
  errorText,
  children,
}: PagedListProps<Item>) {
  const { data } = query;
  const body = query.isError ? (
    <ListState
      kind="error"
      text={errorText}
      onRetry={() => {
        void query.refetch();
      }}
    />
  ) : !data ? (
    <ListState kind="loading" />
  ) : data.totalItems === 0 ? (
    <ListState kind="empty" text={emptyText} />
  ) : (
    children(data.items)
  );
  const refreshing = query.isFetching && data !== undefined && !query.isError;

  return (
    <div className="log-list" aria-busy={query.isFetching}>
      {body}
      <p className="ui-note log-list__refresh" role="status">
        {refreshing ? 'Refreshing…' : ''}
      </p>
      {data && data.totalPages > 1 && !query.isError && (
        <Pagination
          label={`${label} pages`}
          page={page}
          pageCount={data.totalPages}
          onPage={onPage}
        />
      )}
    </div>
  );
}
