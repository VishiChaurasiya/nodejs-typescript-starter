import { Logger } from "@config/index.js";
import { NotFoundError, InternalServerError } from "@utils/index.js";

export interface QueryOptions {
  where?: Record<string, any>;
  orderBy?: Record<string, "asc" | "desc">;
  limit?: number;
  offset?: number;
  include?: string[];
}

export interface PaginationQuery {
  page?: number | string;
  size?: number | string;
  sortBy?: string;
  sortOrder?: string;
  [key: string]: any;
}

export interface PaginationResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export abstract class BaseRepository<T> {
  protected modelName: string;

  constructor(modelName: string) {
    this.modelName = modelName;
  }

  // Abstract methods that must be implemented by specific database adapters
  abstract create(data: Partial<T>): Promise<T>;
  abstract findById(id: string | number): Promise<T | null>;
  abstract findOne(options: QueryOptions): Promise<T | null>;
  abstract findAll(options?: QueryOptions): Promise<T[]>;
  abstract update(id: string | number, data: Partial<T>): Promise<T | null>;
  abstract delete(id: string | number): Promise<boolean>;
  abstract count(options?: QueryOptions): Promise<number>;
  abstract findWithPagination(
    query: PaginationQuery,
  ): Promise<PaginationResult<T>>;

  // Common methods with error handling
  async get(id: string | number): Promise<T> {
    try {
      const result = await this.findById(id);
      if (!result) {
        throw new NotFoundError(`${this.modelName} not found`, this.modelName);
      }
      return result;
    } catch (error: any) {
      if (error instanceof NotFoundError) throw error;
      Logger.error(
        `BaseRepository: Error getting ${this.modelName} with id ${id}`,
        error,
      );
      throw new InternalServerError(error.message);
    }
  }

  async getAll(options?: QueryOptions): Promise<T[]> {
    try {
      return await this.findAll(options);
    } catch (error: any) {
      Logger.error(
        `BaseRepository: Error getting all ${this.modelName}s`,
        error,
      );
      throw new InternalServerError(error.message);
    }
  }

  async exists(options: QueryOptions): Promise<boolean> {
    try {
      const count = await this.count(options);
      return count > 0;
    } catch (error: any) {
      Logger.error(`BaseRepository: Error checking existence`, error);
      throw new InternalServerError(error.message);
    }
  }

  // Helper method to build filter conditions
  protected buildFilters(filters: Record<string, any>): Record<string, any> {
    const conditions: Record<string, any> = {};

    Object.keys(filters).forEach((key) => {
      const value = filters[key];

      if (value === null || value === undefined || value === "") {
        return;
      }

      if (key.endsWith("_like")) {
        const field = key.replace("_like", "");
        conditions[field] = { $like: `%${value}%` };
      } else if (key.endsWith("_gte")) {
        const field = key.replace("_gte", "");
        conditions[field] = { $gte: value };
      } else if (key.endsWith("_lte")) {
        const field = key.replace("_lte", "");
        conditions[field] = { $lte: value };
      } else if (key.endsWith("_gt")) {
        const field = key.replace("_gt", "");
        conditions[field] = { $gt: value };
      } else if (key.endsWith("_lt")) {
        const field = key.replace("_lt", "");
        conditions[field] = { $lt: value };
      } else if (key.endsWith("_ne")) {
        const field = key.replace("_ne", "");
        conditions[field] = { $ne: value };
      } else if (key.endsWith("_in")) {
        const field = key.replace("_in", "");
        conditions[field] = { $in: Array.isArray(value) ? value : [value] };
      } else {
        conditions[key] = value;
      }
    });

    return conditions;
  }
}
