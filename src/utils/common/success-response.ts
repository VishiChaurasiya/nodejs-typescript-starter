export class SuccessResponse {
  public success: boolean;
  public message: string;
  public error: object;
  public data: any;

  constructor(data: any, message: string) {
    this.success = true;
    this.message = message;
    this.error = {};
    this.data = data;
  }
}
