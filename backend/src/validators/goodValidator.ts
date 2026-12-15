import { Joi } from "celebrate";

export const createGoodSchema = Joi.object({
  title: Joi.string().min(2).max(30).required(),
  category: Joi.string().required(),
  description: Joi.string().optional(),
  price: Joi.number().optional().allow(null),
  image: Joi.object({
    fileName: Joi.string().required(),
    originalName: Joi.string().required(),
  }).required(),
});