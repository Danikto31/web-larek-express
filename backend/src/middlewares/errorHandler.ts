import { type Request, type Response, type NextFunction } from "express";
import { type HttpError } from "../errors/HttpError";

export const errorHandler = (
  error: Partial<HttpError>,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  const { statusCode = 500, message } = error;

  return res
    .status(statusCode)
    .send({ message: statusCode === 500 ? "Ошибка по умолчанию" : message });
};
