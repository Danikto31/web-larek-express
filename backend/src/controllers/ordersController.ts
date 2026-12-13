import { type Request, type Response, type NextFunction } from "express";
import { faker } from "@faker-js/faker";
import Goods from "../models/goodsModel";
import { BadRequestError } from "../errors/HttpError";

export const postOrder = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { payment, email, phone, address, total, items } = req.body;

    if (!payment || !["card", "online"].includes(payment)) {
      throw new BadRequestError("Неверный способ оплаты");
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new BadRequestError("Неверный email");
    }

    if (!phone || typeof phone !== "string") {
      throw new BadRequestError("Телефон обязателен");
    }

    if (!address || typeof address !== "string") {
      throw new BadRequestError("Адрес обязателен");
    }

    if (typeof total !== "number" || total <= 0) {
      throw new BadRequestError("Неверная сумма заказа");
    }

    if (!Array.isArray(items) || items.length === 0) {
      throw new BadRequestError("Список товаров не может быть пустым");
    }

    const goods = await Goods.find({ _id: { $in: items } });

    if (goods.length !== items.length) {
      throw new BadRequestError("Один или несколько товаров не найдены");
    }

    const goodsWithoutPrice = goods.filter(
      (g) => g.price === null || g.price === undefined
    );
    if (goodsWithoutPrice.length > 0) {
      throw new BadRequestError("Некоторые товары недоступны для продажи");
    }

    const calculatedTotal = goods.reduce((sum, g) => sum + (g.price || 0), 0);
    if (calculatedTotal !== total) {
      throw new BadRequestError(
        "Сумма заказа не совпадает со стоимостью товаров"
      );
    }

    const orderId = faker.string.uuid();
    return res.status(200).send({ id: orderId, total });
  } catch (error) {
    return next(error);
  }
};