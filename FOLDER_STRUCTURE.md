# Project Folder Structure

This document shows the folder architecture for a TypeScript Node.js application with Express and ORM-agnostic design.

```
nodejs-app/
├── .claude/
│   └── settings.local.json
├── .git/
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
├── FOLDER_STRUCTURE.md (this file)
└── src/
    ├── config/
    │   ├── database-config.ts  # Database configuration (ORM-agnostic)
    │   ├── index.ts            # Config exports
    │   ├── logger-config.ts    # Logger configuration
    │   └── server-config.ts    # Server configuration
    ├── controllers/
    │   ├── index.ts               # Controller exports
    │   ├── info-controller.ts     # Basic info endpoint
    │   └── health-controller.ts   # Health check endpoints
    ├── index.ts                   # Application entry point
    ├── middlewares/
    │   ├── index.ts               # Middleware exports
    │   ├── error-handler.ts       # Global error handler
    │   ├── request-logger.ts      # Request logging
    │   └── not-found-handler.ts   # 404 handler
    ├── models/
    │   └── index.ts               # Model interfaces (ORM-agnostic)
    ├── repositories/
    │   ├── base-repository.ts     # Abstract base repository
    │   └── index.ts               # Repository exports
    ├── routes/
    │   ├── index.ts               # Main router
    │   └── v1/
    │       └── index.ts           # V1 API routes
    ├── services/
    │   ├── base-service.ts        # Base service class
    │   └── index.ts               # Service exports
    ├── types/
    │   └── winston.d.ts           # Type definitions
    └── utils/
        ├── common/
        │   ├── enums.ts              # Enumerations
        │   ├── error-response.ts     # Error response utility
        │   ├── index.ts              # Common utils exports
        │   └── success-response.ts   # Success response utility
        ├── errors/
        │   ├── app-error.ts          # Base application error
        │   ├── bad-request-error.ts  # Bad request error
        │   ├── not-found-error.ts    # Not found error
        │   ├── validation-error.ts   # Validation error
        │   ├── internal-server-error.ts # Server error
        │   └── index.ts              # Error exports
        ├── helpers/
        │   ├── datetime-helpers.ts   # Date/time helpers
        │   ├── validation-helpers.ts # Validation helpers
        │   ├── pagination-helpers.ts # Pagination helpers
        │   └── async-handler.ts      # Async handler wrapper
        ├── constants.ts              # Application constants
        └── index.ts                  # Utils exports

```

## Directory Descriptions

### `/src/config/`
Contains all configuration files including database, logger, and server configurations.

### `/src/controllers/`
HTTP request handlers. Currently only contains the InfoController for basic API information.

### `/src/middlewares/`
Express middleware functions for request processing, authentication, validation, etc.

### `/src/models/`
Sequelize database models. Only the index.js setup file remains.

### `/src/repositories/`
Data access layer with base CRUD operations. Contains the reusable crud-repository base class.

### `/src/routes/`
API route definitions with versioning support (v1).

### `/src/services/`
Business logic layer that handles the core application logic between controllers and repositories.

### `/src/utils/`
Utility functions including:
- Common utilities for error/success responses
- Error handling classes
- Helper functions for date/time operations

## Notes
- This is a clean base architecture for TypeScript Node.js applications
- Uses Express.js for routing and middleware
- ORM-agnostic design - works with any database or ORM
- Follows clean architecture with clear separation of concerns
- TypeScript with ES modules throughout
- Path aliases configured for cleaner imports