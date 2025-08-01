export interface BaseResponse {
  status?: string;
  message?: string;
}

export interface GenericResponse<T> extends BaseResponse {
  data: T;
}

export interface PaginationMeta {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  nextPage: number | null;
  prevPage: number | null;
  lastPage: 9;
}

// export interface GenericPaginatedResponse<T> extends GenericResponse {
//   data: Array<T>;
//   paginationData: PaginationMeta;
// }

export type GenericPaginatedResponse<T> = GenericResponse<{
  data: Array<T>;
  paginationData: PaginationMeta;
}>;

export interface GenericErrorResponse {
  message?: string;
  error?: {
    name: string;
    message: string;
  };
}

export interface RateLimitErrorResponse extends GenericErrorResponse {
  meta?: {
    retryAfter?: number;
    code?: string;
  };
}

export type GenericSortQuery = 'asc' | 'desc';

export interface GenericQuery {
  [key: string]: any;
  page?: number;
  limit?: string;
  q?: string;
  sort?: GenericSortQuery;
}
