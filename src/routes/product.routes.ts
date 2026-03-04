import express from "express"
import authMiddleware from "../middlewares/user.middlewares.js";
import { addProduct, deleteProductById, getProductById, getProducts, updateProductById } from "../controllers/product.controllers.js";
const router=express.Router();
router.get("/",getProducts)
router.get("/:id",getProductById)
router.post("/",authMiddleware,addProduct)
router.put("/:id",authMiddleware,updateProductById)
router.delete("/:id",authMiddleware,deleteProductById)
export default router