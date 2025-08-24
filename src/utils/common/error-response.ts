export class ErrorResponse {
  public success: boolean;
  public message: string;
  public error: any;
  public data: object;

  constructor(error: any, message: string) {
    this.success = false;
    this.message = message;
    this.error = error;
    this.data = {};
  }
}
