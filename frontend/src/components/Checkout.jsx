import React, { useState, useEffect } from "react";
import api from "../api";

const Checkout = () => {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [form, setForm] = useState({ name: "", email: "" });
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    api.get("/cart").then((res) => setCart(res.data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    const res = await api.post("/checkout", {
      ...form,
      cartItems: cart.items,
    });
    setReceipt(res.data);
  };

  if (receipt) {
    return (
      <div className="receipt-modal">
        <h2>🎉 Checkout Successful!</h2>
        <p><b>Name:</b> {form.name}</p>
        <p><b>Email:</b> {form.email}</p>
        <p><b>Total:</b> ${receipt.total}</p>
        <p><b>Timestamp:</b> {new Date(receipt.timestamp).toLocaleString()}</p>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <form onSubmit={handleCheckout}>
        <label>Name:</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <button type="submit">Confirm Checkout (${cart.total})</button>
      </form>
    </div>
  );
};

export default Checkout;
