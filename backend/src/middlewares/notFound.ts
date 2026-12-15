import { type Request, type Response, type NextFunction } from "express";
import { NotFoundError } from "../errors/NotFoundError";

export const notFound = (_req: Request, _res: Response, next: NextFunction) => {
  next(new NotFoundError("Маршрут не найден"));
};