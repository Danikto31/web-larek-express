import { HttpError } from "./HttpError";

export class BadRequestError extends HttpError {
  constructor(message = "Некорректные данные") {
    super(400, message);
  }
}
