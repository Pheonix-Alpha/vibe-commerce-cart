require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// 🧍 Mock user (temporary until auth is added)
app.use((req, res, next) => {
  req.user = { id: "mock-user-123" }; // fake user ID
  next();
});

// ✅ MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error(err));

// ✅ Cart Schema
const cartItemSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  name: String,
  price: Number,
  image: String,
  qty: { type: Number, default: 1 },
});

const cartSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: [cartItemSchema],
  total: { type: Number, default: 0 },
});

const Cart = mongoose.model("Cart", cartSchema);


// 🧾 Order Schema
const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: [
    {
      productId: String,
      name: String,
      price: Number,
      qty: Number,
      image: String,
    },
  ],
  total: Number,
  createdAt: { type: Date, default: Date.now },
});

const Order = mongoose.model("Order", orderSchema);






// ✅ Helper: calculate total
function calcTotal(items) {
  return items.reduce((sum, i) => {
    const price = Number(i.price) || 0;
    const qty = Number(i.qty) || 0;
    return sum + price * qty;
  }, 0);
}


// ✅ Get all products
app.get("/api/products", async (req, res) => {
  const { data } = await axios.get("https://fakestoreapi.com/products?limit=10");
  res.json(data);
});

// ✅ Get current user's cart
app.get("/api/cart", async (req, res) => {
  let cart = await Cart.findOne({ userId: req.user.id });
  if (!cart) cart = await Cart.create({ userId: req.user.id, items: [], total: 0 });
  res.json(cart);
});

// ✅ Add / Update item in cart
app.post("/api/cart", async (req, res) => {
  const { productId, qty } = req.body;

  let cart = await Cart.findOne({ userId: req.user.id });
  if (!cart) cart = await Cart.create({ userId: req.user.id, items: [], total: 0 });

  const productRes = await axios.get(`https://fakestoreapi.com/products/${productId}`);
  const product = productRes.data;

  const existingItem = cart.items.find((i) => i.productId === String(product.id));

  if (existingItem) {
    existingItem.qty = qty;
  } else {
    cart.items.push({
      productId: String(product.id),
      name: product.title,
      price: product.price,
      image: product.image,
      qty,
    });
  }

  cart.total = calcTotal(cart.items);
  await cart.save();
  res.json(cart);
});

// ✅ Remove item from cart
app.delete("/api/cart/:id", async (req, res) => {
  let cart = await Cart.findOne({ userId: req.user.id });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = cart.items.filter((i) => i.productId !== req.params.id);
  cart.total = calcTotal(cart.items);
  await cart.save();

  res.json(cart);
});

// ✅ Checkout (save order + clear cart)
app.post("/api/checkout", async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user.id });
  if (!cart || cart.items.length === 0)
    return res.status(400).json({ message: "Cart is empty" });

  // Create new order
  const order = await Order.create({
    userId: req.user.id,
    items: cart.items,
    total: cart.total,
  });

  // Clear cart
  await Cart.deleteOne({ userId: req.user.id });

  res.json({
    message: "✅ Checkout successful!",
    orderId: order._id,
    total: order.total,
    timestamp: order.createdAt,
  });
});

// 🧾 Get all orders for user
app.get("/api/orders", async (req, res) => {
  const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
});


app.use((err, req, res, next) => {
  console.error("🔥 Server error:", err);
  res.status(500).json({ message: "Internal Server Error" });
});



// ✅ Start server
app.listen(process.env.PORT, () =>
  console.log(`✅ Server running on http://localhost:${process.env.PORT}`)
);
