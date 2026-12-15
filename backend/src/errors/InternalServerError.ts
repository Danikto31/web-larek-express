import { HttpError } from "./HttpError";

export class InternalServerError extends HttpError {
  constructor(message = "Ошибка по умолчанию") {
    super(500, message);
  }
}
