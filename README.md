# Node.js TypeScript Starter Project

A modern Node.js starter project with TypeScript, Express, and Sequelize ORM following a clean architecture pattern.

## Project Structure

This project follows the structure defined in `ARCHITECTURE.md` with clear separation of concerns:

- **Controllers**: Handle HTTP requests and responses
- **Services**: Contain business logic
- **Repositories**: Handle data access using Sequelize
- **Models**: Define data interfaces and types
- **Routes**: Define API endpoints
- **Middlewares**: Request validation and processing
- **Utils**: Common utilities and helpers
- **Config**: Application configuration

## Features

### Core Features
- TypeScript with ES modules
- Express.js web framework
- Sequelize ORM for database operations
- Clean architecture with separation of concerns
- RESTful API design
- Path aliases for cleaner imports

### Error Handling
- Custom error types (AppError, NotFoundError, ValidationError, etc.)
- Global error handler middleware
- Consistent error response format
- TypeScript type safety

### Repository Pattern
- Repository pattern for data access using Sequelize
- Support for SQL databases through Sequelize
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

### Service Layer
- Services for business logic
- Clear separation from data access layer
- TypeScript types for extensibility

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

This project is designed to work with Sequelize ORM for SQL databases:

### Supported Databases:
- PostgreSQL
- MySQL
- MariaDB
- SQLite
- Microsoft SQL Server

### Production Setup (Using Migrations):
1. Configure database connection in `.env`
2. Create the database: `npm run db:create`
3. Run migrations: `npm run db:migrate`
4. (Optional) Seed data: `npm run db:seed`

### Quick Setup:
```bash
npm run db:setup  # Creates database, runs migrations, and seeds data
```

### Migration Commands:
```bash
npm run db:migrate         # Run pending migrations
npm run db:migrate:undo    # Undo last migration
npm run db:migrate:status  # Check migration status
npm run db:seed           # Run seeders
npm run db:seed:undo      # Undo seeders
```

### Creating New Migrations:
```bash
# Generate a new migration
npx sequelize-cli migration:generate --name add-phone-to-users

# Generate model with migration
npx sequelize-cli model:generate --name Product --attributes name:string,price:decimal,stock:integer

# Generate a seeder
npx sequelize-cli seed:generate --name demo-products
```

### Important Notes:
- **Never use `sequelize.sync()` in production** - always use migrations
- Model changes require new migrations
- Test migrations locally before deploying
- Keep migrations small and focused
- Name migrations descriptively

## Query Filtering

Query filtering will be implemented using Sequelize operators:
- LIKE for partial matches
- Comparison operators (>=, <=, >, <, !=)
- IN for array values
- And more Sequelize operators

Example: `GET /api/v1/resources?name=john&age=18`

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