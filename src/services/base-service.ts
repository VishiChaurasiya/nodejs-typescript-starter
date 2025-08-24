import { Logger } from "@config/index.js";
import { BaseRepository } from "@repositories/index.js";

export class BaseService<T> {
  protected repository: BaseRepository<T>;

  constructor(repository: BaseRepository<T>) {
    this.repository = repository;
  }

  async create(data: Partial<T>): Promise<T> {
    try {
      const result = await this.repository.create(data);
      return result;
    } catch (error: any) {
      Logger.error(`BaseService: Error creating resource`, error);
      throw error;
    }
  }

  async getById(id: number | string): Promise<T> {
    try {
      const result = await this.repository.get(id);
      return result;
    } catch (error: any) {
      Logger.error(`BaseService: Error getting resource with id ${id}`, error);
      throw error;
    }
  }

  async getAll(filters: Record<string, any> = {}): Promise<T[]> {
    try {
      const result = await this.repository.getAll({ where: filters });
      return result;
    } catch (error: any) {
      Logger.error(`BaseService: Error getting all resources`, error);
      throw error;
    }
  }

  async update(id: number | string, data: Partial<T>): Promise<T | null> {
    try {
      const result = await this.repository.update(id, data);
      return result;
    } catch (error: any) {
      Logger.error(`BaseService: Error updating resource with id ${id}`, error);
      throw error;
    }
  }

  async delete(id: number | string): Promise<boolean> {
    try {
      const result = await this.repository.delete(id);
      return result;
    } catch (error: any) {
      Logger.error(`BaseService: Error deleting resource with id ${id}`, error);
      throw error;
    }
  }
}
