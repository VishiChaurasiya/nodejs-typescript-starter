import { StatusCodes } from 'http-status-codes';

import { AppError } from '@utils/errors/app-error.js';

export class BadRequestError extends AppError {
  public propertyName?: string;

  constructor(message: string, propertyName?: string) {
    super(message, StatusCodes.BAD_REQUEST);
    this.propertyName = propertyName;
  }
}
