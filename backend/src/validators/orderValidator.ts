import { Joi } from "celebrate";

export const createOrderSchema = Joi.object({
  payment: Joi.string().valid("card", "online").required(),
  email: Joi.string().email().required(),
  phone: Joi.string().required(),
  address: Joi.string().required(),
  total: Joi.number().positive().required(),
  items: Joi.array().items(Joi.string()).min(1).required(),
});