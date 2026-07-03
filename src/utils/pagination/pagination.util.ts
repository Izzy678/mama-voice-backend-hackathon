import {
  PAGINATION_DEFAULT_LIMIT,
  PAGINATION_DEFAULT_PAGE,
} from './pagination.constants';
import type { PaginationMeta, PaginationQuery } from './pagination.dto';

export function resolvePagination(query: PaginationQuery = {}): {
  page: number;
  limit: number;
  skip: number;
} {
  const page = query.page ?? PAGINATION_DEFAULT_PAGE;
  const limit = query.limit ?? PAGINATION_DEFAULT_LIMIT;

  return {
    page,
    limit,
    skip: (page - 1) * limit,
  };
}

export function buildPaginationMeta(
  page: number,
  limit: number,
  total: number,
): PaginationMeta {
  const totalPages = total === 0 ? 0 : Math.ceil(total / limit);

  return {
    page,
    limit,
    total,
    totalPages,
    hasMore: page < totalPages,
  };
}
