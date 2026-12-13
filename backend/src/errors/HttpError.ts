export class HttpError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

export class BadRequestError extends HttpError {
  constructor(message = "Некорректные данные") {
    super(400, message);
  }
}

export class NotFoundError extends HttpError {
  constructor(message = "Маршрут не найден") {
    super(404, message);
  }
}

export class ConflictError extends HttpError {
  constructor(message = "Конфликт данных") {
    super(409, message);
  }
}

export class InternalServerError extends HttpError {
  constructor(message = "Ошибка по умолчанию") {
    super(500, message);
  }
}