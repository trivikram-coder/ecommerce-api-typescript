import type { Request, Response } from "express";
import  Order  from "../models/order.models.js";
import  Cart  from "../models/cart.models.js";
import { Types } from "mongoose";

// CREATE ORDER
export const createOrder = async (req: Request, res: Response) => {
  const userId = new Types.ObjectId(req.user?.id);

  const cart = await Cart.findOne({ userId }).populate("items.product");

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const orderItems = cart.items.map((item: any) => ({
    product: item.product._id,
    name: item.product.name,
    quantity: item.quantity,
    price: item.price,
  }));

  const order = await Order.create({
    userId,
    items: orderItems,
    totalAmount: cart.totalAmount,
  });

  // clear cart
  cart.items = [];
  await cart.save();

  res.status(201).json(order);
};

// GET MY ORDERS
export const getMyOrders = async (req: Request, res: Response) => {
  const userId = new Types.ObjectId(req.user?.id);

  const orders = await Order.find({ userId }).sort({ createdAt: -1 });

  res.json(orders);
};