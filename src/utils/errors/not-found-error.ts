import { AppError } from '@utils/errors/app-error.js';
import { StatusCodes } from 'http-status-codes';

export class NotFoundError extends AppError {
  public resource?: string;

  constructor(message?: string, resource?: string) {
    super(message || `${resource} not found`, StatusCodes.NOT_FOUND);
    this.resource = resource;
  }
}
