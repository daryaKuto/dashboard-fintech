export class CustomError extends Error {
  statusCode: number;
  body: string;
  constructor(statusCode: number, body: any) {
    super();
    this.statusCode = statusCode;
    this.body = JSON.stringify(body);
  }
}
