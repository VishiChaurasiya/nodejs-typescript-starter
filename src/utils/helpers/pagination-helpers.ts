interface PaginationQuery {
  page?: number | string;
  size?: number | string;
  sortBy?: string;
  sortOrder?: 'ASC' | 'DESC';
  [key: string]: any;
}

interface PaginationResult {
  limit: number;
  offset: number;
}

interface PaginationData<T> {
  items: T[];
  pagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    itemsPerPage: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    nextPage: number | null;
    previousPage: number | null;
  };
}

interface SequelizeCountAndRows<T> {
  count: number;
  rows: T[];
}

export const getPagination = (page?: number | string, size?: number | string): PaginationResult => {
  const limit = size ? +size : 10;
  const offset = page ? (+page - 1) * limit : 0;
  return { limit, offset };
};

export const getPaginationData = <T>(
  data: SequelizeCountAndRows<T>, 
  page?: number | string, 
  limit?: number
): PaginationData<T> => {
  const { count: totalItems, rows: items } = data;
  const currentPage = page ? +page : 1;
  const itemsPerPage = limit || 10;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const hasNextPage = currentPage < totalPages;
  const hasPreviousPage = currentPage > 1;

  return {
    items,
    pagination: {
      totalItems,
      totalPages,
      currentPage,
      itemsPerPage,
      hasNextPage,
      hasPreviousPage,
      nextPage: hasNextPage ? currentPage + 1 : null,
      previousPage: hasPreviousPage ? currentPage - 1 : null
    }
  };
};

export const buildPaginationQuery = (query: PaginationQuery = {}) => {
  const { page = 1, size = 10, sortBy = 'createdAt', sortOrder = 'DESC', ...filters } = query;
  
  const { limit, offset } = getPagination(page, size);
  
  const order: Array<[string, string]> = sortBy ? [[sortBy, sortOrder.toUpperCase()]] : [];
  
  return {
    where: filters,
    limit,
    offset,
    order,
    distinct: true
  };
};