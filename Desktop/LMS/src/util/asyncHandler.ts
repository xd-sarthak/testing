
import { Request, Response, NextFunction, RequestHandler } from "express";

const asyncHandler = (reqHandler: (req: Request, res: Response, next: NextFunction) => Promise<any>): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(reqHandler(req, res, next)).catch(next);
  };
};

export { asyncHandler };
