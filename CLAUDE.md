# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Node.js TypeScript starter project with Express.js following clean architecture principles. It provides a flexible foundation with an ORM-agnostic repository pattern, allowing integration with any database solution.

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
npm run lint         # Run ESLint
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
   - Receive requests, validate input, call services, format responses
   - Use `asyncHandler` wrapper for error handling
   - Return standardized `SuccessResponse` or throw `AppError`

2. **Services** (`src/services/`): Business logic layer
   - Inherit from `BaseService<T>` 
   - Implement business rules and orchestrate operations
   - Call repositories for data access

3. **Repositories** (`src/repositories/`): Data access layer
   - Inherit from abstract `BaseRepository<T>`
   - ORM-agnostic design - implement abstract methods for your chosen database
   - Advanced filtering with operators: `_like`, `_gte`, `_lte`, `_in`, `_ne`
   - Built-in pagination support

4. **Models** (`src/models/`): Data structures and interfaces
   - TypeScript interfaces for entities
   - Shared types and DTOs

### Request Flow
```
HTTP Request → Express Router → Controller → Service → Repository → Database
                                    ↓            ↓           ↓
HTTP Response ← ErrorHandler ← SuccessResponse/AppError ← Data
```

### Key Design Patterns

1. **Repository Pattern**: Abstract data access behind interfaces
2. **Dependency Injection Ready**: Services receive repositories via constructor
3. **Error Propagation**: Throw `AppError` instances, caught by global handler
4. **Response Standardization**: All responses use `SuccessResponse` or `ErrorResponse`

## Important Configurations

### Path Aliases
The project uses TypeScript path aliases (configured in `tsconfig.json`):
- `@config/*` → `src/config/*`
- `@controllers/*` → `src/controllers/*`
- `@middlewares/*` → `src/middlewares/*`
- `@models/*` → `src/models/*`
- `@repositories/*` → `src/repositories/*`
- `@routes/*` → `src/routes/*`
- `@services/*` → `src/services/*`
- `@utils/*` → `src/utils/*`

### Environment Setup
1. Copy `.env.example` to `.env`
2. Required variables:
   - `PORT`: Server port (default: 3000)
   - `NODE_ENV`: development/production
   - `DB_SYNC`: Database sync flag

### Logging
- Winston logger writes to `logs/` directory
- `logs/error.log`: Error-level logs only
- `logs/combined.log`: All logs
- Console output in development mode

### ESLint and Prettier
- ESLint configured with TypeScript strict rules
- Import ordering enforced
- Prettier integration for consistent formatting
- VS Code shortcuts configured:
  - `Ctrl+S`: Save without formatting
  - `Ctrl+Shift+S`: Format with Prettier + save
  - `Alt+Shift+F`: Prettier + ESLint fix + save

## Database Integration

To integrate a database:

1. Choose your ORM/driver (Prisma, TypeORM, Mongoose, etc.)
2. Implement the abstract methods in `BaseRepository<T>`:
   ```typescript
   abstract create(data: Partial<T>): Promise<T>
   abstract findById(id: string | number): Promise<T | null>
   abstract findOne(filter: FilterQuery<T>): Promise<T | null>
   abstract findAll(filter?: FilterQuery<T>, options?: QueryOptions): Promise<{ data: T[], total: number }>
   abstract update(id: string | number, data: Partial<T>): Promise<T | null>
   abstract delete(id: string | number): Promise<boolean>
   ```
3. Create entity-specific repositories extending your implementation
4. Use the existing filter operators for advanced queries

## API Endpoints

Base URL: `/api/v1`

- `GET /info`: API information
- `GET /health`: Comprehensive health check
- `GET /health/ready`: Readiness probe
- `GET /health/live`: Liveness probe

## Error Handling

All errors should extend `AppError`:
```typescript
throw new BadRequestError('Invalid input')
throw new NotFoundError('Resource not found') 
throw new InternalServerError('Database connection failed')
```

The global error handler will format and return appropriate HTTP responses.

## Testing Approach

**Note**: No testing framework is currently configured. When adding tests:
1. Install test framework (Jest, Vitest, or Mocha)
2. Create `src/__tests__/` or `tests/` directory
3. Add test scripts to package.json
4. Consider testing priorities:
   - Repository implementations
   - Service business logic
   - API endpoint integration tests

## Development Tips

1. **Adding New Features**:
   - Create route in `src/routes/v1/`
   - Add controller method using `asyncHandler`
   - Implement service with business logic
   - Create repository if data access needed

2. **Database Migrations**:
   - `migrations/` directory is ready for migration files
   - `seeders/` directory for seed data
   - Configure based on chosen ORM

3. **Type Safety**:
   - Leverage TypeScript's strict mode
   - Define interfaces for all data structures
   - Use generics in base classes

4. **Performance**:
   - Repository pattern allows easy caching implementation
   - Pagination is built into `findAll` queries
   - Logger doesn't block main thread