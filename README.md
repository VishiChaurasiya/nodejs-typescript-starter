# Node.js TypeScript Starter Project

A modern, ORM-agnostic Node.js starter project with TypeScript and Express following a clean architecture pattern.

## Project Structure

This project follows the structure defined in `FOLDER_STRUCTURE.md` with clear separation of concerns:

- **Controllers**: Handle HTTP requests and responses
- **Services**: Contain business logic
- **Repositories**: Handle data access (ORM-agnostic)
- **Models**: Define data interfaces and types
- **Routes**: Define API endpoints
- **Middlewares**: Request validation and processing
- **Utils**: Common utilities and helpers
- **Config**: Application configuration

## Features

### Core Features
- TypeScript with ES modules
- Express.js web framework
- ORM-agnostic architecture (use any database/ORM)
- Clean architecture with separation of concerns
- RESTful API design
- Path aliases for cleaner imports

### Error Handling
- Custom error types (AppError, NotFoundError, ValidationError, etc.)
- Global error handler middleware
- Consistent error response format
- TypeScript type safety

### Repository Pattern
- Abstract base repository for data access
- ORM-agnostic design
- Support for any database (SQL, NoSQL, etc.)
- Pagination support
- Advanced query filtering
- Full TypeScript typing

### Middleware
- Request/Response logging
- Error handling middleware
- Async handler wrapper for controllers
- 404 Not Found handler
- TypeScript typing for all middleware

### Utilities
- Validation helpers (email, phone, URL, etc.)
- Pagination helpers
- Date/time helpers
- Constants for app-wide configuration
- Full TypeScript support

### Health Monitoring
- Health check endpoint
- Readiness probe
- Liveness probe

### Base Classes
- BaseService for common service operations
- BaseRepository for database operations
- Generic TypeScript types for extensibility

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```
   PORT=3000
   NODE_ENV=development
   
   # Database configuration (example)
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_NAME=nodejs_starter
   DB_USER=root
   DB_PASSWORD=
   ```

## Running the Application

### Development mode with auto-reload:
```bash
npm run dev
```

### Build TypeScript:
```bash
npm run build
```

### Production mode:
```bash
npm run build
npm start
```

### Type checking:
```bash
npm run typecheck
```

## API Endpoints

### Info & Health
- `GET /api/v1/info` - Get API information
- `GET /api/v1/health` - Comprehensive health check
- `GET /api/v1/health/ready` - Readiness probe
- `GET /api/v1/health/live` - Liveness probe

## Database Integration

This project is ORM-agnostic, allowing you to use any database solution:

### Popular Options:
- **SQL**: PostgreSQL, MySQL, SQLite
- **NoSQL**: MongoDB, Redis, DynamoDB
- **ORMs**: Prisma, TypeORM, MikroORM, Mongoose
- **Query Builders**: Knex.js
- **Raw Drivers**: node-postgres, mysql2

### Implementation Steps:
1. Install your preferred database driver/ORM
2. Implement the abstract methods in `BaseRepository`
3. Create model-specific repositories extending your implementation
4. Use the repository pattern in your services

### Example Implementation:
```typescript
// Example with any ORM
export class UserRepository extends BaseRepository<User> {
  constructor() {
    super('User');
  }

  async create(data: Partial<User>): Promise<User> {
    // Your database-specific implementation
  }

  async findById(id: string | number): Promise<User | null> {
    // Your database-specific implementation
  }
  
  // ... implement other abstract methods
}
```

## Query Filtering

The repository pattern supports advanced filtering:
- `field_like`: Partial match
- `field_gte`: Greater than or equal
- `field_lte`: Less than or equal
- `field_gt`: Greater than
- `field_lt`: Less than
- `field_ne`: Not equal
- `field_in`: In array

Example: `GET /api/v1/resources?name_like=john&age_gte=18`

## TypeScript Configuration

The project uses TypeScript with the following features:
- ES modules (import/export)
- Path aliases (@config, @controllers, etc.)
- Strict type checking
- Source maps for debugging

## Dependencies

- express: Web framework
- winston: Logging library
- morgan: HTTP request logger
- dotenv: Environment configuration
- http-status-codes: HTTP status code constants
- typescript: TypeScript language

## Development Dependencies

- @types/express: TypeScript definitions for Express
- @types/morgan: TypeScript definitions for Morgan
- @types/node: TypeScript definitions for Node.js
- nodemon: Auto-reload during development
- tsx: TypeScript execution engine

## Creating New Features

1. Create interfaces in `src/models/` for your data types
2. Create a repository extending `BaseRepository<T>` in `src/repositories/`
3. Create a service extending `BaseService<T>` in `src/services/`
4. Create a controller using `asyncHandler` in `src/controllers/`
5. Add routes in `src/routes/v1/`
6. Add validation middleware if needed in `src/middlewares/`

All files should use TypeScript (.ts) and ES module syntax (import/export).

## Project Philosophy

This starter project follows these principles:

1. **ORM Agnostic**: No lock-in to any specific database or ORM
2. **Clean Architecture**: Clear separation of concerns
3. **Type Safety**: Full TypeScript support throughout
4. **Extensibility**: Easy to extend with new features
5. **Best Practices**: Following Node.js and TypeScript best practices