import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import api from "./api";
import "./App.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// ✅ Navbar Component (conditionally shows links)
const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      {location.pathname === "/" && <Link to="/cart">Cart</Link>}
      {location.pathname === "/cart" && <Link to="/">Home</Link>}
      {location.pathname === "/checkout" && <Link to="/">Home</Link>}
    </nav>
  );
};

function App() {
  const [reload, setReload] = useState(false);

  const handleAddToCart = async (id) => {
    try {
      await api.post("/cart", { productId: id, qty: 1 });
      toast.success("Added to cart 🛒");
      setReload(!reload);
    } catch (err) {
      toast.error("Failed to add item 😢");
    }
  };

  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<ProductList onAddToCart={handleAddToCart} />} />
        <Route path="/cart" element={<Cart onCheckout={() => (window.location = "/checkout")} />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>

      {/* 🔔 Toasts for all notifications */}
      <ToastContainer position="top-right" autoClose={2500} />
    </Router>
  );
}

export default App;
