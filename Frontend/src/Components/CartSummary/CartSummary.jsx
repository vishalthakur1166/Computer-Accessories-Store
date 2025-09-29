// src/Components/CartSummary/CartSummary.jsx
import React, { useState } from "react";
import "./CartSummary.css";
import ReceiptPopup from "../ReceiptPopup/ReceiptPopup";

const CartSummary = ({ cart = [], customer = null }) => {
  const [showReceipt, setShowReceipt] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState(null);

  const subtotal = cart.reduce(
    (acc, it) => acc + Number(it.price) * (it.quantity || 0),
    0
  );

  const handleCheckout = (method) => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }
    setPaymentMethod(method);
    setShowReceipt(true);
  };

  return (
    <div className="cart-summary">
      <h4>Cart Summary</h4>

      {customer ? (
        <div className="customer-box">
          <div>
            <strong>{customer.name}</strong>
          </div>
          <div className="muted">{customer.mobile}</div>
        </div>
      ) : (
        <div className="muted">No customer info</div>
      )}

      <div className="summary-line" />

      <div className="totals">
        <div className="label">Subtotal</div>
        <div className="value">₹{subtotal.toFixed(2)}</div>
      </div>

      <div className="d-flex gap-3 mt-3">
        <button
          className="btn btn-success flex-grow-1"
          onClick={() => handleCheckout("Cash")}
        >
          Cash
        </button>
        <button
          className="btn btn-primary flex-grow-1"
          onClick={() => handleCheckout("UPI")}
        >
          UPI
        </button>
      </div>

      {showReceipt && (
        <ReceiptPopup
          cart={cart}
          customer={customer}
          subtotal={subtotal}
          paymentMethod={paymentMethod}
          onClose={() => setShowReceipt(false)}
        />
      )}
    </div>
  );
};

export default CartSummary;
