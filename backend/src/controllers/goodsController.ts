import { type Request, type Response, type NextFunction } from "express";
import { Error as MongooseError } from "mongoose";
import Goods from "../models/goodsModel";
import { BadRequestError } from "../errors/BadRequestError";
import { ConflictError } from "../errors/ConflictError";

export const getGoods = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const goods = await Goods.find({});
    return res.status(200).send({ items: goods, total: goods.length});
  } catch (error) {
    return next(error);
  }
};

export const postGood = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { description, image, title, category, price } = req.body;
    const createdGood = await Goods.create({
      title,
      image,
      category,
      description,
      price,
    });
    return res.status(201).send(createdGood);
  } catch (error) {
    if (error instanceof MongooseError.ValidationError) {
      return next(new BadRequestError(error.message));
    }
    if (error instanceof Error && error.message.includes("E11000")) {
      return next(new ConflictError("Товар с таким названием уже существует"));
    }
    return next(error);
  }
};