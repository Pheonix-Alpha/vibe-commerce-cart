import React, { useEffect, useState } from "react";
import api from "../api";
import { toast } from "react-toastify";


const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  // Load products and cart
useEffect(() => {
  const loadData = async () => {
    try {
      const [pRes, cRes] = await Promise.all([api.get("/products"), api.get("/cart")]);
      setProducts(pRes.data);
      setCart(cRes.data.items);
    } catch (err) {
      toast.error("Failed to load products or cart 😢");
    }
  };
  loadData();
}, []);

  // Find quantity in cart
  const getQty = (id) => {
    const item = cart.find((i) => i.id === id);
    return item ? item.qty : 0;
  };

  const updateQty = async (productId, newQty) => {
  try {
    await api.post("/cart", { productId, qty: newQty });
    const updatedCart = await api.get("/cart");
    setCart(updatedCart.data.items);
    toast.success("Cart updated 🛒");
  } catch (err) {
    toast.error("Could not update cart 😞");
  }
};


  return (
    <div className="product-grid">
    {products.map((p) => {
        const qty = getQty(p.id);
        return (
          <div className="product-card" key={p.id}>
            <img src={p.image} alt={p.title} style={{ width: "100px", height: "100px" }} />
            <h3>{p.title}</h3>
            <p>${p.price}</p>
            {qty === 0 ? (
              <button onClick={() => updateQty(p.id, 1)}>Add to Cart</button>
            ) : (
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px" }}>
                <button onClick={() => updateQty(p.id, qty - 1)}>-</button>
                <span>{qty}</span>
                <button onClick={() => updateQty(p.id, qty + 1)}>+</button>
              </div>
            )}
          </div>
        );
      })}

    </div>
  );
};

export default ProductList;
