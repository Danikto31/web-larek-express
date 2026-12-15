import { type Request, type Response, type NextFunction } from "express";
import { isValidObjectId, Types } from "mongoose";
import { faker } from "@faker-js/faker";
import Goods from "../models/goodsModel";
import { BadRequestError } from "../errors/BadRequestError";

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

    if (!items.every((item) => isValidObjectId(item))) {
      throw new BadRequestError("Некорректный идентификатор товара");
    }

    // Один и тот же товар может встречаться в заказе несколько раз
    const itemIds = items.map((item) => new Types.ObjectId(item).toString());
    const uniqueIds = [...new Set(itemIds)];
    const goods = await Goods.find({ _id: { $in: uniqueIds } });

    if (goods.length !== uniqueIds.length) {
      throw new BadRequestError("Один или несколько товаров не найдены");
    }

    const goodsWithoutPrice = goods.filter(
      (g) => g.price === null || g.price === undefined
    );
    if (goodsWithoutPrice.length > 0) {
      throw new BadRequestError("Некоторые товары недоступны для продажи");
    }

    const prices = new Map(goods.map((g) => [g.id, g.price || 0]));
    const calculatedTotal = itemIds.reduce(
      (sum, id) => sum + (prices.get(id) || 0),
      0
    );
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