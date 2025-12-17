
class ApiError extends Error {
  statusCode: number;
  data: null;
  success: false;
  errors: any[];

  constructor(
    statusCode: number,
    message: string = "Something went wrong",
    errors: any[] = [],
    stackTr: string = ""
  ) {
    super(message);

    this.statusCode = statusCode;
    this.data = null;
    this.message = message;
    this.success = false;
    this.errors = errors;

    if (stackTr) {
      this.stack = stackTr;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export { ApiError };
