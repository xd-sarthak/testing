import { NextFunction,Request,Response } from "express";
import { ApiError } from "../util/APIerror.js";

const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {

  // Handle Mongoose CastError (e.g., invalid ObjectId)
  if (err.name === "CastError") {
    err = new ApiError(400, `Invalid ${err.path}: ${err.value}`);
  }

  // Handle Mongoose duplicate key error (code 11000)
  if (err.code === 11000) {
    const fields = Object.keys(err.keyValue);
    err = new ApiError(409, `Duplicate value for field(s): ${fields.join(", ")}`, [
      err.keyValue,
    ]);
  }

  // Handle JWT invalid signature
  if (err.name === "JsonWebTokenError") {
    err = new ApiError(401, "Invalid token. Please login again.");
  }

  // Handle JWT expired
  if (err.name === "TokenExpiredError") {
    err = new ApiError(401, "Your token has expired. Please login again.");
  }

  // Fallback: if not an ApiError, convert it
  if (!(err instanceof ApiError)) {
    err = new ApiError(500, err.message || "Internal Server Error");
  }

  
  return res.status(err.statusCode).json({
    success: false,
    message: err.message,
    errors: err.errors,
    data: err.data,
    statusCode: err.statusCode,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};

export { errorHandler };