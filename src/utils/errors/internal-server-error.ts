import { AppError } from '@utils/errors/app-error.js';
import { StatusCodes } from 'http-status-codes';

export class InternalServerError extends AppError {
  constructor(message?: string) {
    super(message || 'Something went wrong', StatusCodes.INTERNAL_SERVER_ERROR);
  }
}
