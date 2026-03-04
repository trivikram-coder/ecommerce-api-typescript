import express from "express";
import authRoutes from "./routes/user.routes.js"
import productRoutes from "./routes/product.routes.js"
import cartRoutes from "./routes/cart.routes.js"
import orderRoutes from "./routes/order.routes.js"
import connectDb from "./utils/db.js";
import dotenv from "dotenv"
dotenv.config()
const app = express();
app.use(express.json());
app.use("/api/auth",authRoutes)
app.use("/api/products",productRoutes)
app.use("/api/cart",cartRoutes)
app.use("/api/orders",orderRoutes)
app.get("/", (req, res) => {
   res.send("API Working");
});
connectDb()
const port:number =Number(process.env.PORT) || 3000
app.listen(port, () => {
   console.log("Server running on port",port);
});
