# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Node.js TypeScript starter project with Express.js and Sequelize ORM following clean architecture principles. It includes a complete User management feature as a reference implementation.

## Essential Commands

### Development
```bash
npm run dev          # Start development server with hot reload (nodemon + tsx)
npm run build        # Compile TypeScript to dist/
npm start            # Run production build from dist/
npm run clean        # Remove dist directory
```

### Code Quality
```bash
npm run lint         # Run ESLint to check code issues
npm run lint:fix     # Auto-fix ESLint issues
npm run format       # Format code with Prettier
npm run format:check # Check if code is formatted
npm run typecheck    # Run TypeScript type checking
npm run check        # Run all checks (typecheck + lint + format:check)
```

### Testing
```bash
npm test             # Currently not implemented - exits with error
```

## Architecture Overview

### Clean Architecture Layers

1. **Controllers** (`src/controllers/`): Handle HTTP requests/responses
   - Use typed request interfaces for request body/params/query validation
   - Use `asyncHandler<T>` with specific request types for type safety
   - Return standardized `SuccessResponse` or throw custom errors

2. **Services** (`src/services/`): Business logic layer
   - Handle data validation and business rules
   - Use bcryptjs for password hashing
   - Return DTOs without sensitive data (e.g., passwords)

3. **Repositories** (`src/repositories/`): Data access layer using Sequelize
   - Direct Sequelize model usage (no abstract base repository)
   - Advanced querying with Sequelize operators (Op)
   - Built-in pagination with total count

4. **Models** (`src/models/`): Sequelize model definitions
   - TypeScript interfaces for attributes
   - Virtual fields support
   - Configured with timestamps and snake_case

### Request Flow
```
HTTP Request → Express Router → Controller → Service → Repository → Sequelize → Database
                                    ↓            ↓           ↓
HTTP Response ← ErrorHandler ← SuccessResponse/AppError ← Data
```

## Database Setup

### Environment Variables
Add these to your `.env` file:
```env
PORT=3000
NODE_ENV=development
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=nodejs_starter
DB_USER=root
DB_PASSWORD=your_password
DB_SYNC=false  # Set to true for auto-sync in development
```

### Sequelize Configuration
- MySQL database with connection pooling
- Automatic snake_case conversion for table/column names
- Winston logger integration for query logging
- Database sync controlled by `DB_SYNC` environment variable

## Error Handling

### Error Types
```typescript
throw new ValidationError([{ field: 'email', message: 'Email required' }])
throw new BadRequestError('Invalid request')
throw new NotFoundError('User not found')
throw new InternalServerError('Database error')
```

### ValidationError Structure
ValidationError expects an array of field-specific errors:
```typescript
interface ValidationErrorItem {
  field: string;
  message: string;
}
```

## API Endpoints

Base URL: `/api/v1`

### Health & Info
- `GET /info` - API information
- `GET /health` - Comprehensive health check
- `GET /health/ready` - Readiness probe
- `GET /health/live` - Liveness probe

### Users (Reference Implementation)
- `POST /users` - Create user
- `GET /users?page=1&limit=10&search=john&isActive=true` - List users
- `GET /users/:id` - Get user by ID
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user
- `PUT /users/:id/password` - Change password

## Implementation Patterns

### Creating New Features

1. **Model** (`src/models/[entity]-model.ts`):
   ```typescript
   export interface EntityAttributes {
     id: number;
     // other fields
   }
   export class Entity extends Model<EntityAttributes> implements EntityAttributes {
     // implementation
   }
   ```

2. **Repository** (`src/repositories/[entity]-repository.ts`):
   ```typescript
   export class EntityRepository {
     async create(data: EntityCreationAttributes): Promise<Entity>
     async findById(id: number): Promise<Entity | null>
     async findAll(options: FindOptions): Promise<PaginatedResult>
     async update(id: number, data: Partial<EntityAttributes>): Promise<Entity | null>
     async delete(id: number): Promise<boolean>
   }
   ```

3. **Service** (`src/services/[entity]-service.ts`):
   - Business logic and validation
   - Use repository for data access
   - Return DTOs without sensitive data

4. **Controller** (`src/controllers/[entity]-controller.ts`):
   - Define typed request interfaces
   - Use `asyncHandler<RequestType>` for type safety
   - Return `SuccessResponse` with appropriate status codes

5. **Routes** (`src/routes/v1/[entity]-routes.ts`):
   - RESTful route definitions
   - Add to `src/routes/v1/index.ts`

### Naming Conventions
- **Files**: kebab-case (user-model.ts, user-service.ts)
- **Database**: snake_case (auto-converted by Sequelize)
- **Classes**: PascalCase (UserService, UserRepository)
- **Interfaces**: PascalCase with descriptive suffixes (UserAttributes, CreateUserRequest)
- **Routes**: Plural resources (/users, not /user)

### TypeScript Patterns
- Use path aliases (@models, @services, etc.)
- Define request interfaces for controllers
- Use generic types in asyncHandler for request type safety
- Avoid `any` types - use `unknown` or specific types

### Common Gotchas
- ValidationError requires array of objects, not string
- Always hash passwords before storing (bcryptjs)
- Return users without password field
- Use typed asyncHandler: `asyncHandler<YourRequestType>`
- Database sync only in development (DB_SYNC=true)