// src/Pages/Explore/Explore.jsx
import React, { useEffect, useState } from "react";
import "./Explore.css";
import DisplayCategory from "../../Components/DisplayCategory/DisplayCategory";
import DisplayItems from "../../Components/DisplayItems/DisplayItems";
import CustomerForm from "../../Components/CustomerForm/CustomerForm";
import CartItems from "../../Components/CartItems/CartItems";
import CartSummary from "../../Components/CartSummary/CartSummary";
import axios from "axios";

const Explore = () => {
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [filteredItems, setFilteredItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    axios.get("http://localhost:8080/category", { headers })
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Error fetching categories:", err));

    axios.get("http://localhost:8080/items", { headers })
      .then((res) => setItems(res.data))
      .catch((err) => console.error("Error fetching items:", err));
  }, []);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  // one global button to view items for selected category
  const handleViewItems = () => {
    if (!selectedCategory) {
      alert("Please select a category first!");
      return;
    }
    const filtered = items.filter(
      (item) =>
        item.categoryId === selectedCategory.categoryId ||
        (item.category && item.category.categoryId === selectedCategory.categoryId)
    );
    setFilteredItems(filtered);
  };

  const handleCustomerSubmit = (customerData) => {
    setCustomer(customerData);
  };

  // ---- CART HANDLERS ----
  const handleAddToCart = (item) => {
    setCart((prev) => {
      const exists = prev.find((c) => c.itemId === item.itemId);
      if (exists) {
        return prev.map((c) =>
          c.itemId === item.itemId ? { ...c, quantity: c.quantity + 1 } : c
        );
      } else {
        // keep item shape and add quantity
        return [...prev, { ...item, quantity: 1 }];
      }
    });
  };

  // change is +1 or -1
  const handleUpdateQuantity = (itemId, change) => {
    setCart((prev) =>
      prev
        .map((c) => (c.itemId === itemId ? { ...c, quantity: Math.max(0, c.quantity + change) } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const handleRemoveFromCart = (itemId) => {
    setCart((prev) => prev.filter((c) => c.itemId !== itemId));
  };

  return (
    <div className="explore-container text-light">
      <div className="left-column">
        <div className="first-row">
          <DisplayCategory
            categories={categories}
            onCategorySelect={handleCategorySelect}
          />
        </div>

        <button className="view-btn" onClick={handleViewItems}>
          View Items
        </button>

        <hr className="horizontal-line" />
        <div className="second-row">
          <DisplayItems items={filteredItems} onAddToCart={handleAddToCart} />
        </div>
      </div>

      <div className="right-column d-flex flex-column">
        <div className="customer-form-container">
          <CustomerForm onCustomerSubmit={handleCustomerSubmit} />
        </div>
        <hr className="horizontal-line" />
        <div className="cart-items-container">
          <CartItems
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveFromCart}
          />
        </div>
        <div className="cart-summary-container">
          <CartSummary cart={cart} customer={customer} />
        </div>
      </div>
    </div>
  );
};

export default Explore;
