import mongoose, { Schema, model } from "mongoose";

export interface CartItemType {
  product: mongoose.Types.ObjectId;
  quantity: number;
  price: number; // snapshot price
}

export interface CartType {
  userId: mongoose.Types.ObjectId;
  items: CartItemType[];
  totalAmount: number;
}

const cartItemSchema = new Schema<CartItemType>(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const cartSchema = new Schema<CartType>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // one cart per user
    },
    items: {
      type: [cartItemSchema],
      default: [],
    },
    totalAmount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);



 const Cart = model<CartType>("Cart", cartSchema);
 export default Cart