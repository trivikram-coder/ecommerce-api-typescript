import { Router } from "express";
import { getCart, addToCart, removeFromCart } from "../controllers/cart.controllers.js";
import  authMiddleware  from "../middlewares/user.middlewares.js";

const router = Router();

router.get("/", authMiddleware, getCart);
router.post("/", authMiddleware, addToCart);
router.delete("/:productId", authMiddleware, removeFromCart);

export default router;