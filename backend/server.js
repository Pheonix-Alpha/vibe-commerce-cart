require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error(err));

const cartSchema = new mongoose.Schema({
  user: { type: String, required: true },
  id: Number,
  name: String,
  price: Number,
  image: String,
  qty: Number,
});
const Cart = mongoose.model("Cart", cartSchema);

function calcTotal(items) {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}

// ✅ Get all products
app.get("/api/products", async (req, res) => {
  const { data } = await axios.get("https://fakestoreapi.com/products?limit=10");
  res.json(data);
});

// ✅ Get cart
app.get("/api/cart", async (req, res) => {
  const items = await Cart.find({ user: "demoUser" });
  res.json({ items, total: calcTotal(items) });
});

// ✅ Add/update item
app.post("/api/cart", async (req, res) => {
  const { productId, qty } = req.body;
  const { data: product } = await axios.get(`https://fakestoreapi.com/products/${productId}`);

  let item = await Cart.findOne({ user: "demoUser", id: productId });
  if (item) {
    if (qty < 1) await item.deleteOne();
    else item.qty = qty;
    await item.save();
  } else {
    await Cart.create({
      user: "demoUser",
      id: product.id,
      name: product.title,
      price: product.price,
      image: product.image,
      qty,
    });
  }

  const items = await Cart.find({ user: "demoUser" });
  res.json({ items, total: calcTotal(items) });
});

// ✅ Remove item
app.delete("/api/cart/:id", async (req, res) => {
  await Cart.deleteOne({ user: "demoUser", id: parseInt(req.params.id) });
  const items = await Cart.find({ user: "demoUser" });
  res.json({ items, total: calcTotal(items) });
});

// ✅ Checkout
app.post("/api/checkout", async (req, res) => {
  const items = await Cart.find({ user: "demoUser" });
  const total = calcTotal(items);
  await Cart.deleteMany({ user: "demoUser" });
  res.json({ total, timestamp: new Date().toISOString() });
});

app.listen(process.env.PORT, () =>
  console.log(`✅ Server running on http://localhost:${process.env.PORT}`)
);
