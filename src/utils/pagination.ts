import { Request } from 'express';

export interface ParsedPagination {
  page: number;
  limit: number;
  skip: number;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

export const parsePagination = (
  req: Request,
  defaultSortBy = 'createdAt',
  maxLimit = 50
): ParsedPagination => {
  const page = Math.max(1, parseInt(req.query['page'] as string, 10) || 1);
  const limit = Math.min(
    maxLimit,
    Math.max(1, parseInt(req.query['limit'] as string, 10) || 12)
  );
  const skip = (page - 1) * limit;
  const sortBy = (req.query['sortBy'] as string) || defaultSortBy;
  const sortOrder: 'asc' | 'desc' =
    req.query['sortOrder'] === 'asc' ? 'asc' : 'desc';

  return { page, limit, skip, sortBy, sortOrder };
};
