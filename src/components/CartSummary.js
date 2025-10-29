import React from 'react';
import './CartSummary.css';

const CartSummary = ({ cart, onRemoveFromCart, onUpdateQuantity }) => {
  // Calculate totals
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const discount = subtotal < 500 ? subtotal * 0.1 : 0;
  const total = subtotal - discount;
  const itemCount = cart.reduce((count, item) => count + item.quantity, 0);

  const handleQuantityChange = (productId, newQuantity) => {
    onUpdateQuantity(productId, parseInt(newQuantity));
  };

  const handleRemoveItem = (productId) => {
    onRemoveFromCart(productId);
  };

  if (cart.length === 0) {
    return (
      <div className="cart-summary card">
        <div className="cart-header">
          <h3 className="cart-title">Shopping Cart</h3>
          <div className="cart-count">0 items</div>
        </div>
        
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h4 className="empty-cart-title">Your cart is empty</h4>
          <p className="empty-cart-description">
            Add some products to get started!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-summary card">
      <div className="cart-header">
        <h3 className="cart-title">Shopping Cart</h3>
        <div className="cart-count">{itemCount} item{itemCount !== 1 ? 's' : ''}</div>
      </div>
      
      <div className="cart-content">
        <div className="cart-items">
          {cart.map(item => (
            <CartItem
              key={item.id}
              item={item}
              onQuantityChange={handleQuantityChange}
              onRemove={handleRemoveItem}
            />
          ))}
        </div>
        
        <div className="cart-summary-section">
          <div className="summary-row">
            <span className="summary-label">Subtotal:</span>
            <span className="summary-value">${subtotal.toFixed(2)}</span>
          </div>
          
          {discount > 0 && (
            <div className="summary-row discount-row">
              <span className="summary-label">
                Discount (10% off under $500):
              </span>
              <span className="summary-value discount-value">
                -${discount.toFixed(2)}
              </span>
            </div>
          )}
          
          <div className="summary-row total-row">
            <span className="summary-label">Total:</span>
            <span className="summary-value total-value">${total.toFixed(2)}</span>
          </div>
          
          {discount > 0 && (
            <div className="discount-notice">
              🎉 You saved ${discount.toFixed(2)} with our discount!
            </div>
          )}
        </div>
        
        <button className="btn btn-primary checkout-btn">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

const CartItem = ({ item, onQuantityChange, onRemove }) => {
  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={item.image} alt={item.name} />
      </div>
      
      <div className="cart-item-details">
        <h5 className="cart-item-name">{item.name}</h5>
        <p className="cart-item-category">{item.category}</p>
        <div className="cart-item-price">${item.price}</div>
      </div>
      
      <div className="cart-item-controls">
        <div className="quantity-controls">
          <button
            className="quantity-btn"
            onClick={() => onQuantityChange(item.id, item.quantity - 1)}
          >
            -
          </button>
          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) => onQuantityChange(item.id, e.target.value)}
            className="quantity-input"
          />
          <button
            className="quantity-btn"
            onClick={() => onQuantityChange(item.id, item.quantity + 1)}
          >
            +
          </button>
        </div>
        
        <button
          className="remove-btn"
          onClick={() => onRemove(item.id)}
          title="Remove item"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default CartSummary;
