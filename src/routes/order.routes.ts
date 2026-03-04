import { Router } from "express";
import { createOrder, getMyOrders } from "../controllers/order.controllers.js";
import  authMiddleware  from "../middlewares/user.middlewares.js";

const router = Router();

router.post("/", authMiddleware, createOrder);
router.get("/my", authMiddleware, getMyOrders);

export default router;