import React, { useState, useEffect } from 'react';
import './App.css';
import FilterPanel from './components/FilterPanel';
import ProductGrid from './components/ProductGrid';
import CartSummary from './components/CartSummary';
import productsData from './products.json';

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState([]);

  // Load products on component mount
  useEffect(() => {
    setProducts(productsData);
    setFilteredProducts(productsData);
  }, []);

  // Filter products when category changes
  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product => product.category === selectedCategory);
      setFilteredProducts(filtered);
    }
  }, [selectedCategory, products]);

  // Get unique categories for filter
  const categories = ['All', ...new Set(products.map(product => product.category))];

  // Add product to cart
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  // Remove product from cart
  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  // Update product quantity in cart
  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === productId
            ? { ...item, quantity }
            : item
        )
      );
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Dynamic Product Dashboard</h1>
        <p>Professional Development & Coaching Services</p>
      </header>
      
      <main className="app-main">
        <div className="dashboard-container">
          <div className="dashboard-layout">
            <FilterPanel
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
            
            <ProductGrid
              products={filteredProducts}
              onAddToCart={addToCart}
            />
            
            <CartSummary
              cart={cart}
              onRemoveFromCart={removeFromCart}
              onUpdateQuantity={updateCartQuantity}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
