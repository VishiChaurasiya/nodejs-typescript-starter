import bcrypt from 'bcryptjs';

import { UserCreationAttributes } from '@models/user-model.js';
import userRepository, {
  FindUsersOptions,
  PaginatedUsers,
} from '@repositories/user-repository.js';

import {
  BadRequestError,
  NotFoundError,
  ValidationError,
} from '@utils/errors/index.js';

export interface CreateUserData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface UpdateUserData {
  firstName?: string;
  lastName?: string;
  email?: string;
  isActive?: boolean;
}

export class UserService {
  async createUser(userData: CreateUserData): Promise<UserCreationAttributes> {
    // Validate email uniqueness
    const emailExists = await userRepository.checkEmailExists(userData.email);
    if (emailExists) {
      throw new ValidationError([
        { field: 'email', message: 'Email already exists' },
      ]);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(userData.password, 10);

    // Create user
    const user = await userRepository.create({
      ...userData,
      password: hashedPassword,
    });

    // Return user without password
    const { password, ...userWithoutPassword } = user.toJSON();
    return userWithoutPassword as UserCreationAttributes;
  }

  async getUserById(id: number): Promise<UserCreationAttributes> {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new NotFoundError('User not found');
    }

    const { password, ...userWithoutPassword } = user.toJSON();
    return userWithoutPassword as UserCreationAttributes;
  }

  async getUserByEmail(email: string): Promise<UserCreationAttributes> {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new NotFoundError('User not found');
    }

    const { password, ...userWithoutPassword } = user.toJSON();
    return userWithoutPassword as UserCreationAttributes;
  }

  async getUsers(options: FindUsersOptions): Promise<PaginatedUsers> {
    return await userRepository.findAll(options);
  }

  async updateUser(
    id: number,
    updateData: UpdateUserData
  ): Promise<UserCreationAttributes> {
    // Check if user exists
    const existingUser = await userRepository.findById(id);
    if (!existingUser) {
      throw new NotFoundError('User not found');
    }

    // If email is being updated, check uniqueness
    if (updateData.email && updateData.email !== existingUser.email) {
      const emailExists = await userRepository.checkEmailExists(
        updateData.email,
        id
      );
      if (emailExists) {
        throw new ValidationError([
          { field: 'email', message: 'Email already exists' },
        ]);
      }
    }

    // Update user
    const updatedUser = await userRepository.update(id, updateData);
    if (!updatedUser) {
      throw new BadRequestError('Failed to update user');
    }

    const { password, ...userWithoutPassword } = updatedUser.toJSON();
    return userWithoutPassword as UserCreationAttributes;
  }

  async deleteUser(id: number): Promise<void> {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new NotFoundError('User not found');
    }

    const deleted = await userRepository.delete(id);
    if (!deleted) {
      throw new BadRequestError('Failed to delete user');
    }
  }

  async changePassword(
    id: number,
    currentPassword: string,
    newPassword: string
  ): Promise<void> {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new NotFoundError('User not found');
    }

    // Verify current password
    const isValidPassword = await bcrypt.compare(
      currentPassword,
      user.password
    );
    if (!isValidPassword) {
      throw new ValidationError([
        { field: 'currentPassword', message: 'Current password is incorrect' },
      ]);
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    await userRepository.update(id, { password: hashedPassword });
  }
}

export default new UserService();
