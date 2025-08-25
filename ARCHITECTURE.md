# Project Architecture

This document describes the architecture and folder structure of this TypeScript Node.js starter project with Express.js and ORM-agnostic design.

```
nodejs-starter/
├── .claude/                    # Claude AI configuration
│   └── settings.local.json     # Local Claude settings
├── .vscode/                    # VS Code configuration
│   ├── extensions.json         # Recommended extensions
│   ├── keybindings.json        # Custom keybindings
│   └── settings.json           # Workspace settings
├── src/                        # Source code directory
│   ├── config/                 # Configuration files
│   │   ├── database-config.ts  # Database configuration (ORM-agnostic)
│   │   ├── index.ts            # Config exports
│   │   ├── logger-config.ts    # Winston logger configuration
│   │   └── server-config.ts    # Express server configuration
│   ├── controllers/            # Request handlers
│   │   ├── health-controller.ts   # Health check endpoints
│   │   ├── index.ts               # Controller exports
│   │   └── info-controller.ts     # Basic info endpoint
│   ├── middlewares/            # Express middleware
│   │   ├── error-handler.ts       # Global error handler
│   │   ├── index.ts               # Middleware exports
│   │   ├── not-found-handler.ts   # 404 handler
│   │   └── request-logger.ts      # Request logging middleware
│   ├── migrations/             # Database migrations (empty)
│   ├── models/                 # Data models
│   │   └── index.ts               # Model interfaces (ORM-agnostic)
│   ├── repositories/           # Data access layer
│   │   ├── base-repository.ts     # Abstract base repository with CRUD
│   │   └── index.ts               # Repository exports
│   ├── routes/                 # API routes
│   │   ├── index.ts               # Main router
│   │   └── v1/                    # API v1 routes
│   │       └── index.ts           # V1 endpoints
│   ├── seeders/                # Database seeders (empty)
│   ├── services/               # Business logic layer
│   │   ├── base-service.ts        # Base service class with CRUD
│   │   └── index.ts               # Service exports
│   ├── types/                  # TypeScript type definitions
│   │   └── winston.d.ts           # Winston logger types
│   ├── utils/                  # Utility functions
│   │   ├── common/                # Common utilities
│   │   │   ├── enums.ts              # Application enums
│   │   │   ├── error-response.ts     # Error response formatter
│   │   │   ├── index.ts              # Common utils exports
│   │   │   └── success-response.ts   # Success response formatter
│   │   ├── errors/                # Error classes
│   │   │   ├── app-error.ts          # Base application error
│   │   │   ├── bad-request-error.ts  # 400 error
│   │   │   ├── index.ts              # Error exports
│   │   │   ├── internal-server-error.ts # 500 error
│   │   │   ├── not-found-error.ts    # 404 error
│   │   │   └── validation-error.ts   # Validation error
│   │   ├── helpers/               # Helper functions
│   │   │   └── async-handler.ts      # Async route handler wrapper
│   │   ├── constants.ts              # Application constants
│   │   └── index.ts                  # Utils exports
│   └── index.ts                # Application entry point
├── .env.example                # Environment variables template
├── .gitignore                  # Git ignore file
├── .prettierignore             # Prettier ignore file
├── .prettierrc.json            # Prettier configuration
├── CLAUDE.md                   # Claude AI project instructions
├── eslint.config.mjs           # ESLint configuration
├── ARCHITECTURE.md             # Project architecture documentation (this file)
├── nodemon.json                # Nodemon configuration
├── package-lock.json           # NPM lock file
├── package.json                # NPM package configuration
├── README.md                   # Project documentation
└── tsconfig.json               # TypeScript configuration

```

## Directory Descriptions

### Root Configuration Files
- **`.claude/`**: Claude AI configuration for the project
- **`.vscode/`**: VS Code workspace settings, recommended extensions, and custom keybindings
- **`eslint.config.mjs`**: ESLint configuration for code quality
- **`.prettierrc.json`**: Prettier configuration for code formatting
- **`tsconfig.json`**: TypeScript compiler configuration with path aliases
- **`nodemon.json`**: Nodemon configuration for development hot reload

### `/src/config/`
Configuration modules for different aspects of the application:
- Database configuration (ORM-agnostic)
- Winston logger setup
- Express server settings and environment variables

### `/src/controllers/`
HTTP request handlers following clean architecture:
- **`health-controller.ts`**: Health check endpoints for monitoring
- **`info-controller.ts`**: Basic API information endpoint

### `/src/middlewares/`
Express middleware for cross-cutting concerns:
- Global error handling
- Request logging with Winston
- 404 not found handler

### `/src/models/`
Data model interfaces and types (ORM-agnostic). Currently contains only the index file for future model definitions.

### `/src/repositories/`
Data access layer with abstract base repository:
- **`base-repository.ts`**: Abstract CRUD operations with advanced filtering
- Supports operators: `_like`, `_gte`, `_lte`, `_in`, `_ne`
- Built-in pagination support

### `/src/routes/`
API route definitions with versioning:
- Main router setup
- Version 1 API routes under `/api/v1`

### `/src/services/`
Business logic layer:
- **`base-service.ts`**: Base service class with CRUD operations
- Inherits from repositories for data access

### `/src/types/`
TypeScript type definitions:
- Winston logger type augmentations

### `/src/utils/`
Utility functions and helpers:
- **`common/`**: Response formatters and enums
- **`errors/`**: Custom error classes extending `AppError`
- **`helpers/`**: Async handler wrapper for Express routes
- **`constants.ts`**: Application-wide constants

### Empty Directories
- **`/src/migrations/`**: Ready for database migration files
- **`/src/seeders/`**: Ready for database seed files

## Architecture Principles

### Clean Architecture
The project follows clean architecture principles with clear separation between:
- **Controllers**: Handle HTTP concerns (request/response)
- **Services**: Business logic and orchestration
- **Repositories**: Data access abstraction
- **Models**: Data structures and interfaces

### Key Design Patterns
1. **Repository Pattern**: Abstract data access behind interfaces
2. **Dependency Injection**: Services receive repositories via constructor
3. **Error Propagation**: Custom error classes with global error handler
4. **Response Standardization**: Consistent API responses

## Technical Stack
- Clean architecture with clear separation of concerns
- ORM-agnostic design - integrate any database solution
- TypeScript with strict mode and ES modules
- Path aliases configured for cleaner imports (@config, @controllers, etc.)
- Comprehensive error handling with custom error classes
- Standardized response formats (SuccessResponse/ErrorResponse)
- Winston logger integration with file and console transports
- Ready for Test-Driven Development (no testing framework pre-installed)