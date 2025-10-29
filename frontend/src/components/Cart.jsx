import React, { useEffect, useState } from "react";
import api from "../api";
import { toast } from "react-toastify";

const Cart = ({ onCheckout }) => {
  const [cart, setCart] = useState({ items: [], total: 0 });

  // Load cart data from backend
  const loadCart = async () => {
    try {
      const res = await api.get("/cart");
      setCart(res.data);
    } catch (err) {
      toast.error("Error loading cart 😢");
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const removeItem = async (productId) => {
    try {
      await api.delete(`/cart/${productId}`);
      toast.info("Item removed 🗑️");
      loadCart();
    } catch (err) {
      toast.error("Failed to remove item");
    }
  };

  const updateQty = async (productId, newQty) => {
    try {
      if (newQty < 1) {
        await removeItem(productId);
        return;
      }
      await api.post("/cart", { productId, qty: newQty });
      loadCart();
      toast.success("Quantity updated ✅");
    } catch (err) {
      toast.error("Failed to update quantity");
    }
  };

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {cart.items.length === 0 ? (
        <p>Your cart is empty 🛒</p>
      ) : (
        cart.items.map((item) => (
          <div
            className="cart-item"
            key={item.productId}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid #ccc",
              padding: "10px 0",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <img
                src={item.image}
                alt={item.name}
                style={{ width: "50px", height: "50px", objectFit: "contain" }}
              />
              <span>
                {item.name} (${item.price.toFixed(2)})
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <button onClick={() => updateQty(item.productId, item.qty - 1)}>
                -
              </button>
              <span>{item.qty}</span>
              <button onClick={() => updateQty(item.productId, item.qty + 1)}>
                +
              </button>
              <button onClick={() => removeItem(item.productId)}>Remove</button>
            </div>
          </div>
        ))
      )}

      <h3 style={{ marginTop: "20px" }}>Total: ${cart.total.toFixed(2)}</h3>

      {cart.items.length > 0 && (
        <button onClick={onCheckout} className="checkout-btn">
          Checkout
        </button>
      )}
    </div>
  );
};

export default Cart;
