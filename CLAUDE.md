# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Node.js TypeScript starter project with Express.js following clean architecture principles. It's designed to work with Sequelize ORM for database operations.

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
   - Implement business rules and orchestrate operations
   - Call repositories for data access

3. **Repositories** (`src/repositories/`): Data access layer
   - Will contain Sequelize model repositories
   - Handle database operations using Sequelize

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

1. **Repository Pattern**: Data access layer using Sequelize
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

The project is designed to work with Sequelize ORM:

1. Define your Sequelize models in `src/models/`
2. Create repositories in `src/repositories/` that use Sequelize models
3. Implement services in `src/services/` that use the repositories
4. Use Sequelize's query capabilities for database operations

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