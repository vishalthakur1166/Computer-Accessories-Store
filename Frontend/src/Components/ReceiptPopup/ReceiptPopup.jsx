// src/Components/ReceiptPopup/ReceiptPopup.jsx
import React from "react";
import "./ReceiptPopup.css"; // custom styling

const ReceiptPopup = ({ cart = [], customer, subtotal = 0, paymentMethod, onClose }) => {
  const handlePlaceOrder = () => {
    // You can extend this later: send to backend, clear cart, etc.
    alert("✅ Order placed successfully!");
    onClose();
  };

  return (
    <div className="popup-overlay">
      <div className="popup-box">
        <h3>Receipt</h3>

        {customer && (
          <div className="customer-info">
            <p><strong>Name:</strong> {customer.name}</p>
            <p><strong>Mobile:</strong> {customer.mobile}</p>
          </div>
        )}

        <div className="cart-details">
          {cart.map((it, idx) => (
            <div key={idx} className="cart-row">
              <span>{it.name}  {it.quantity}</span>
              <span>₹{(it.price * it.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="summary-line" />

        <div className="totals">
          <div className="label">Payment Method:</div>
          <div className="value">{paymentMethod}</div>
        </div>

        <div className="totals">
          <div className="label"><strong>Total:</strong></div>
          <div className="value"><strong>₹{subtotal.toFixed(2)}</strong></div>
        </div>

        <div className="popup-actions d-flex gap-2 mt-3">
          <button className="btn btn-success flex-grow-1" onClick={handlePlaceOrder}>
            Place Order
          </button>
          <button className="btn btn-secondary flex-grow-1" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptPopup;
