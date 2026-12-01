// One page of a list (DA-01): its items and where it sits in the whole list. Pages are 1-based.
import { z, type ZodType } from 'zod';

export const pageQuerySchema = z.object({
  page: z.coerce.number().int().min(1),
  pageSize: z.coerce.number().int().min(1).max(50),
});

export type PageQuery = z.infer<typeof pageQuerySchema>;

export function pageSchema<Item extends ZodType>(item: Item) {
  return z.object({
    items: z.array(item),
    page: z.number().int().min(1),
    pageSize: z.number().int().min(1),
    totalItems: z.number().int().nonnegative(),
    totalPages: z.number().int().nonnegative(),
  });
}

export interface Page<Item> {
  readonly items: readonly Item[];
  readonly page: number;
  readonly pageSize: number;
  readonly totalItems: number;
  readonly totalPages: number;
}

/** Cuts one page out of a whole, sorted list. */
export function paginate<Item>(all: readonly Item[], { page, pageSize }: PageQuery): Page<Item> {
  const start = (page - 1) * pageSize;
  return {
    items: all.slice(start, start + pageSize),
    page,
    pageSize,
    totalItems: all.length,
    totalPages: Math.ceil(all.length / pageSize),
  };
}
