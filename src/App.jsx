import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  return (
    <div className="app-container">
      <Navbar cart={cart} setShowCart={setShowCart} />
      <main className="main-content">
        {!showCart ? (
          <>
            <header className="hero-section" id="home">
              <div className="hero-content">
                <h1 className="hero-title">Elevate Your Lifestyle</h1>
                <p className="hero-subtitle">Discover premium quality products curated just for you. From fashion to electronics, find everything you need in one place.</p>
                <button onClick={() => { document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); }} className="shop-now-btn">Shop Now</button>
              </div>
            </header>
            <ProductList addToCart={addToCart} />
          </>
        ) : (
          <Cart
            cart={cart}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
            setShowCart={setShowCart}
          />
        )}
      </main>
      <footer className="footer" id="about">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>ABCD</h2>
            <p>Premium quality products at affordable prices.</p>
          </div>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#products">Products</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
