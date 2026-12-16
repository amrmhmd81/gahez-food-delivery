const mongoose = require("mongoose");

// Egyptian mobile number: 11 digits starting with 010, 011, 012, or 015
const EGYPT_PHONE_REGEX = /^01[0125]\d{8}$/;

const orderItemSchema = new mongoose.Schema(
  {
    mealName: {
      type: String,
      required: [true, "Meal name is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Item price is required"],
      min: [0, "Price cannot be negative"],
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [1, "Quantity must be at least 1"],
    },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [
        EGYPT_PHONE_REGEX,
        "Please enter a valid Egyptian mobile number (11 digits starting with 010, 011, 012, or 015)",
      ],
    },
    address: {
      type: String,
      required: [true, "Delivery address is required"],
      trim: true,
    },
    items: {
      type: [orderItemSchema],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: "Order must contain at least one meal",
      },
    },
    totalPrice: {
      type: Number,
      required: [true, "Total price is required"],
      min: [0, "Total price cannot be negative"],
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
