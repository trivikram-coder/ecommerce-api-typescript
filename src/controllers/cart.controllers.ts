import type { Request, Response } from "express";
import  Cart  from "../models/cart.models.js";
import mongoose from "mongoose";

// GET CART
export const getCart = async (req: Request, res: Response) => {
  const userId = req.user?.id;

  const cart = await Cart.findOne({ userId: new mongoose.Types.ObjectId(userId) }).populate("items.product");

  res.json(cart);
};

// ADD TO CART
export const addToCart = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  const { productId, quantity, price } = req.body;

  let cart = await Cart.findOne({ userId: new mongoose.Types.ObjectId(userId) });

  if (!cart) {
    cart = new Cart({ userId: new mongoose.Types.ObjectId(userId), items: [] });
  }

  const existingItem = cart.items.find(
    (item) => item.product.toString() === productId
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.items.push({
      product: new mongoose.Types.ObjectId(productId),
      quantity,
      price,
    });
  }

  await (cart as any).save();
  res.json(cart);
};

// REMOVE ITEM
export const removeFromCart = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  const { productId } = req.params;

  const cart = await Cart.findOne({ userId: new mongoose.Types.ObjectId(userId) });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId
  );

  await (cart as any).save();
  res.json(cart);
};