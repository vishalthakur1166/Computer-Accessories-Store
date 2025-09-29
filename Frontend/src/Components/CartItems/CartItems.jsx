// src/Components/CartItems/CartItems.jsx
import React from "react";
import "./CartItems.css";

const CartItems = ({ cart = [], onUpdateQuantity, onRemoveItem }) => {
  return (
    <div className="cart-items">
      <h4>Cart Items</h4>

      {cart.length === 0 ? (
        <p className="empty-cart">No items in cart</p>
      ) : (
        cart.map((item) => (
          <div className="cart-item-card" key={item.itemId}>
            <div className="left">
              <div className="cart-name">{item.name}</div>
              <div className="cart-price">₹{Number(item.price)}</div>
            </div>

            <div className="right">
              <div className="qty-controls">
                <button
                  className="qty-btn"
                  onClick={() => onUpdateQuantity(item.itemId, -1)}
                >
                  −
                </button>
                <span className="qty">{item.quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => onUpdateQuantity(item.itemId, 1)}
                >
                  +
                </button>
              </div>

              <button className="remove-btn" onClick={() => onRemoveItem(item.itemId)}>
                🗑
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default CartItems;
