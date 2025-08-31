import { Op } from 'sequelize';

import {
  User,
  UserAttributes,
  UserCreationAttributes,
} from '@models/user-model.js';

export interface FindUsersOptions {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
}

export interface PaginatedUsers {
  users: User[];
  total: number;
  page: number;
  totalPages: number;
}

export class UserRepository {
  async create(userData: UserCreationAttributes): Promise<User> {
    const user = await User.create(userData);
    return user;
  }

  async findById(id: number): Promise<User | null> {
    const user = await User.findByPk(id);
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await User.findOne({
      where: { email },
    });
    return user;
  }

  async findAll(options: FindUsersOptions = {}): Promise<PaginatedUsers> {
    const { page = 1, limit = 10, search, isActive } = options;
    const offset = (page - 1) * limit;

    const where: Record<string | symbol, any> = {};

    if (search) {
      where[Op.or] = [
        { firstName: { [Op.like]: `%${search}%` } },
        { lastName: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ];
    }

    if (typeof isActive === 'boolean') {
      where.isActive = isActive;
    }

    const { count, rows } = await User.findAndCountAll({
      where,
      limit,
      offset,
      order: [['createdAt', 'DESC']],
    });

    return {
      users: rows,
      total: count,
      page,
      totalPages: Math.ceil(count / limit),
    };
  }

  async update(
    id: number,
    userData: Partial<UserAttributes>
  ): Promise<User | null> {
    const [updatedRows, [updatedUser]] = await User.update(userData, {
      where: { id },
      returning: true,
    });

    if (updatedRows === 0) {
      return null;
    }

    return updatedUser;
  }

  async delete(id: number): Promise<boolean> {
    const deletedRows = await User.destroy({
      where: { id },
    });

    return deletedRows > 0;
  }

  async checkEmailExists(email: string, excludeId?: number): Promise<boolean> {
    const where: Record<string | symbol, any> = { email };

    if (excludeId) {
      where.id = { [Op.ne]: excludeId };
    }

    const count = await User.count({ where });
    return count > 0;
  }
}

export default new UserRepository();
