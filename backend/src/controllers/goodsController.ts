import { type Request, type Response, type NextFunction } from "express";
import Goods from "../models/goodsModel";
import { BadRequestError } from "../errors/HttpError";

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
    if (
      error instanceof Error &&
      (error as any).code === 11000
    ) {
      return next(error);
    }
    if (error instanceof Error && error.message.includes("E11000")) {
      return next(error);
    }
    if (error instanceof Error) {
      return next(new BadRequestError(error.message));
    }
    return next(error);
  }
};