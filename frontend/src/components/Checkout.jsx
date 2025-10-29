import React, { useState, useEffect } from "react";
import api from "../api";
import { toast } from "react-toastify";

const Checkout = () => {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [form, setForm] = useState({ name: "", email: "" });
  const [receipt, setReceipt] = useState(null);

  // Load cart when page opens
  useEffect(() => {
    api.get("/cart")
      .then((res) => setCart(res.data))
      .catch(() => toast.error("Failed to load cart"));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCheckout = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/checkout");
      setReceipt({
        ...res.data,
        name: form.name,
        email: form.email,
      });
      toast.success("Checkout successful 🎉");
    } catch (err) {
      toast.error("Checkout failed 😢");
    }
  };

  if (receipt) {
    return (
      <div className="receipt-modal">
        <h2>🎉 Checkout Successful!</h2>
        <p><b>Name:</b> {receipt.name}</p>
        <p><b>Email:</b> {receipt.email}</p>
        <p><b>Total:</b> ${receipt.total}</p>
        <p><b>Timestamp:</b> {new Date(receipt.timestamp).toLocaleString()}</p>
      </div>
    );
  }

 return (
  <div className="checkout-container">
    <h2 className="checkout-title">Checkout</h2>
    <form onSubmit={handleCheckout} className="checkout-form">
      <div className="input-group">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          placeholder="Enter your full name"
        />
      </div>

      <div className="input-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          placeholder="example@email.com"
        />
      </div>

      <div className="checkout-summary">
        <h3>Total: ${cart.total.toFixed(2)}</h3>
      </div>

      <button type="submit" className="checkout-btn">
        Confirm Checkout
      </button>
    </form>
  </div>
);

};

export default Checkout;
