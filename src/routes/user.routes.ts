import express from "express"
import { login, profile, registerUser } from "../controllers/user.controllers.js"
import authMiddleware from "../middlewares/user.middlewares.js"
const router=express.Router()
router.post("/register",registerUser)
router.post("/login",login)
router.get("/profile",authMiddleware,profile)
export default router