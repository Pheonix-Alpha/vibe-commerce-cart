import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import api from "./api";
import "./App.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="brand">
           <span className="brand-name">🛍️ MiniStore</span>
        </Link>
      </div>

      <div className="navbar-right">
        {location.pathname === "/" && (
          <Link to="/cart" className="cart-btn">
             Cart
          </Link>
        )}
        {location.pathname === "/cart" && (
          <Link to="/" className="cart-btn">
             Home
          </Link>
        )}
        {location.pathname === "/checkout" && (
          <Link to="/" className="cart-btn">
             Home
          </Link>
        )}
      </div>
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

      <main className="main-container">
        <Routes>
          <Route path="/" element={<ProductList onAddToCart={handleAddToCart} />} />
          <Route path="/cart" element={<Cart onCheckout={() => (window.location = "/checkout")} />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </main>

      <ToastContainer position="top-right" autoClose={2500} />
    </Router>
  );
}

export default App;
