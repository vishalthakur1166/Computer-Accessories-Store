import React, { useState } from "react";
import "./CustomerForm.css";

const CustomerForm = ({ onCustomerSubmit }) => {
  const [customer, setCustomer] = useState({
    name: "",
    mobile: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer({ ...customer, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onCustomerSubmit) {
      onCustomerSubmit(customer);
    }
    console.log("Customer Submitted:", customer);
  };

  return (
    <div className="customer-form">
      <h4>Customer Form</h4>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Customer Name</label>
          <input
            type="text"
            name="name"
            value={customer.name}
            onChange={handleChange}
            placeholder="Enter customer name"
            required
          />
        </div>

        <div className="form-group">
          <label>Mobile Number</label>
          <input
            type="text"
            name="mobile"
            value={customer.mobile}
            onChange={handleChange}
            placeholder="Enter mobile number"
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Save
        </button>
      </form>
    </div>
  );
};

export default CustomerForm;
