// ─── Standard API envelope ────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  error?: ApiError;
  meta?: PaginationMeta;
}

export interface ApiError {
  code: string;
  details?: unknown;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// ─── Builder helpers ──────────────────────────────────────────────────────────

export const success = <T>(
  message: string,
  data?: T,
  meta?: PaginationMeta
): ApiResponse<T> => ({
  success: true,
  message,
  data,
  meta,
});

export const failure = (
  message: string,
  code = 'INTERNAL_ERROR',
  details?: unknown
): ApiResponse => ({
  success: false,
  message,
  error: { code, details },
});

export const paginate = (
  page: number,
  limit: number,
  total: number
): PaginationMeta => ({
  page,
  limit,
  total,
  totalPages: Math.ceil(total / limit),
  hasNext: page < Math.ceil(total / limit),
  hasPrev: page > 1,
});
