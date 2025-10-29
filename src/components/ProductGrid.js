import React from 'react';
import './ProductGrid.css';

const ProductGrid = ({ products, onAddToCart }) => {
  if (products.length === 0) {
    return (
      <div className="product-grid card">
        <div className="empty-state">
          <div className="empty-state-icon">📦</div>
          <h3 className="empty-state-title">No Products Found</h3>
          <p className="empty-state-description">
            Try selecting a different category to see more products.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="product-grid card">
      <div className="product-grid-header">
        <h3 className="product-grid-title">Products</h3>
        <p className="product-grid-subtitle">
          {products.length} product{products.length !== 1 ? 's' : ''} available
        </p>
      </div>
      
      <div className="product-grid-content">
        <div className="products-container">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const ProductCard = ({ product, onAddToCart }) => {
  const handleAddToCart = () => {
    onAddToCart(product);
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
        <div className="product-category-badge">
          {product.category}
        </div>
      </div>
      
      <div className="product-content">
        <h4 className="product-name">{product.name}</h4>
        {/* <p className="product-description">{product.description}</p> */}
        
        <div className="product-footer">
          <div className="product-price">
            <span className="price-currency">$</span>
            <span className="price-amount">{product.price}</span>
          </div>
          
          <button
            className="btn btn-primary btn-sm add-to-cart-btn"
            onClick={handleAddToCart}
          >
            <span className="btn-icon">+</span>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductGrid;
