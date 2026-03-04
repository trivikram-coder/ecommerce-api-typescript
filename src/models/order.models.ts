import mongoose, { Schema, model } from "mongoose";

export type OrderStatus = "processing" | "shipped" | "delivered" | "cancelled";

export interface OrderItemType {
  product: mongoose.Types.ObjectId;
  name: string;
  quantity: number;
  price: number;
}

export interface OrderType {
  userId: mongoose.Types.ObjectId;
  items: OrderItemType[];
  totalAmount: number;
  orderStatus: OrderStatus;
}

const orderItemSchema = new Schema<OrderItemType>(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    name: { type: String, required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
  },
  { _id: false }
);

const orderSchema = new Schema<OrderType>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [orderItemSchema],
    totalAmount: {
      type: Number,
      required: true,
    },
    orderStatus: {
      type: String,
      enum: ["processing", "shipped", "delivered", "cancelled"],
      default: "processing",
    },
  },
  { timestamps: true }
);

const Order = model<OrderType>("Order", orderSchema);
export default Order