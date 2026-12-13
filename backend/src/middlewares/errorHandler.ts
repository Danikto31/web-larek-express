import { type Request, type Response, type NextFunction } from "express";
import { Error as MongooseError } from "mongoose";
import { HttpError } from "../errors/HttpError";

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (error instanceof HttpError) {
    return res.status(error.statusCode).send({ message: error.message });
  }

  if (error instanceof MongooseError.ValidationError) {
    return res.status(400).send({ message: error.message });
  }

  if (
    error instanceof Error &&
    (error as any).code === 11000
  ) {
    return res.status(409).send({ message: "Товар с таким названием уже существует" });
  }

  if (error instanceof Error && error.message.includes("E11000")) {
    return res.status(409).send({ message: "Товар с таким названием уже существует" });
  }

  return res.status(500).send({ message: "Ошибка по умолчанию" });
};