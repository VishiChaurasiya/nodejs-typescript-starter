import { Request, Response, NextFunction } from 'express';
import { ErrorResponse } from '@utils/common/index.js';
import { AppError } from '@utils/errors/index.js';
import { Logger } from '@config/index.js';
import { StatusCodes } from 'http-status-codes';

// Error handler result type
interface ErrorHandlerResult {
  statusCode: number;
  response: ErrorResponse;
}

// Individual error handlers
const errorHandlers = {
  // Handle custom application errors
  handleAppError(err: AppError): ErrorHandlerResult {
    const errorData: any = { message: err.message };
    
    // Add additional error properties if they exist
    if ('errors' in err) errorData.errors = (err as any).errors;
    if ('propertyName' in err) errorData.property = (err as any).propertyName;
    if ('resource' in err) errorData.resource = (err as any).resource;
    
    return {
      statusCode: err.statusCode,
      response: new ErrorResponse(errorData, err.explanation || err.message)
    };
  },

  // Handle validation errors (generic, not ORM-specific)
  handleValidationError(err: any): ErrorHandlerResult {
    const errors = err.errors || [];
    
    return {
      statusCode: StatusCodes.BAD_REQUEST,
      response: new ErrorResponse({ errors }, 'Validation failed')
    };
  },

  // Handle syntax/parsing errors
  handleSyntaxError(err: SyntaxError): ErrorHandlerResult {
    return {
      statusCode: StatusCodes.BAD_REQUEST,
      response: new ErrorResponse(
        { message: 'Invalid request syntax', details: err.message },
        'Bad request'
      )
    };
  },

  // Handle type errors
  handleTypeError(err: TypeError): ErrorHandlerResult {
    Logger.error('Type error:', err);
    
    return {
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
      response: new ErrorResponse(
        { message: 'An internal error occurred' },
        'Type error'
      )
    };
  },

  // Handle default/unknown errors
  handleDefaultError(err: Error): ErrorHandlerResult {
    // Log unknown errors for debugging
    Logger.error('Unhandled error:', {
      name: err.name,
      message: err.message,
      stack: err.stack
    });

    return {
      statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
      response: new ErrorResponse(
        { message: 'Something went wrong' },
        'Internal server error'
      )
    };
  }
};

// Main error handler middleware
export const errorHandler = (
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): Response => {
  let result: ErrorHandlerResult;

  // Determine error type and handle accordingly
  if (err instanceof AppError) {
    result = errorHandlers.handleAppError(err);
  } else if (err instanceof SyntaxError) {
    result = errorHandlers.handleSyntaxError(err);
  } else if (err instanceof TypeError) {
    result = errorHandlers.handleTypeError(err);
  } else if (err.name === 'ValidationError') {
    result = errorHandlers.handleValidationError(err);
  } else {
    result = errorHandlers.handleDefaultError(err);
  }

  return res.status(result.statusCode).json(result.response);
};