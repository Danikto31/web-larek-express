import { getGoods, postGood } from "../controllers/goodsController";
import { Router } from "express";
import { celebrate, Segments } from "celebrate";
import { createGoodSchema } from "../validators/goodValidator";

const router = Router();

router.get("/product", getGoods);

router.post("/product", celebrate({ [Segments.BODY]: createGoodSchema }), postGood);

export default router;
