import { StatusCodes } from 'http-status-codes';

import { AppError } from '@utils/errors/app-error.js';

interface ValidationErrorItem {
  field: string;
  message: string;
}

export class ValidationError extends AppError {
  public errors: ValidationErrorItem[];

  constructor(errors: ValidationErrorItem[]) {
    const message = 'Validation failed';
    super(message, StatusCodes.UNPROCESSABLE_ENTITY);
    this.errors = errors;
  }
}
