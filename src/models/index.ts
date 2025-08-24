// This file serves as a central point for model definitions
// You can implement your models using any ORM or database driver
// Examples: TypeORM, Prisma, Mongoose, raw SQL drivers, etc.

export interface BaseModel {
  id?: number | string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Example interface for a User model
export interface UserModel extends BaseModel {
  firstName: string;
  lastName: string;
  email: string;
  password?: string;
  role?: string;
  status?: string;
}

// You can add more model interfaces here as needed
// export interface ProductModel extends BaseModel { ... }
// export interface OrderModel extends BaseModel { ... }

// Export a database connection placeholder
// Replace this with your actual database connection
export const db = {
  // Your database connection and models will go here
  // Example:
  // users: userRepository,
  // products: productRepository,
  // initialize: async () => { ... }
};
