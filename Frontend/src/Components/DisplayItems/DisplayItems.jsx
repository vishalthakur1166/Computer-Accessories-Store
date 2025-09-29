// src/Components/DisplayItems/DisplayItems.jsx
import React from "react";
import "./DisplayItems.css";

const DisplayItems = ({ items = [], onAddToCart }) => {
  return (
    <div className="display-items">
      <h4>Display Items</h4>
      {items.length === 0 ? (
        <p className="no-items">No items available</p>
      ) : (
        <div className="items-grid">
          {items.map((item) => (
            <div className="item-card" key={item.itemId}>
              <div className="item-image-wrap">
                <img
                  src={item.imgUrl || "/placeholder.png"}
                  alt={item.name}
                  className="item-image"
                />
              </div>

              <div className="item-body">
                <h5 className="item-name">{item.name}</h5>
                <p className="item-desc">{item.description}</p>
                <div className="item-bottom">
                  <span className="item-price">₹{Number(item.price)}</span>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => onAddToCart(item)}
                  >
                    🛒
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DisplayItems;
