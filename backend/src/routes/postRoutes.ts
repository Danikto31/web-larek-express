import { Router } from "express";
import { celebrate, Segments } from "celebrate";
import { postOrder } from "../controllers/ordersController";
import { createOrderSchema } from "../validators/orderValidator";

const router = Router();

router.post(
  "/order",
  celebrate({ [Segments.BODY]: createOrderSchema }),
  postOrder
);

export default router;