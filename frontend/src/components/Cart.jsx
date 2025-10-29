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

 const removeItem = async (id) => {
  try {
    await api.delete(`/cart/${id}`);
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
          <div className="cart-item" key={item.id}>
            <span>
              {item.name} (${item.price})
            </span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
              <button onClick={() => removeItem(item.id)}>Remove</button>
            </div>
          </div>
        ))
      )}

      <h3>Total: ${cart.total}</h3>

      {cart.items.length > 0 && (
        <button onClick={onCheckout}>Checkout</button>
      )}
    </div>
  );
};

export default Cart;
