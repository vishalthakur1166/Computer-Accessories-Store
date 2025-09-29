import React, { useState } from "react";
import "./DisplayCategory.css";

const DisplayCategory = ({ categories, onCategorySelect }) => {
  const [selected, setSelected] = useState(null);

  const handleSelect = (cat) => {
    setSelected(cat.categoryId); // track selected category
    onCategorySelect(cat);
  };

  return (
    <div className="categories-grid">
      {categories.map((cat) => (
        <div
  key={cat.categoryId}
  className={`category-card ${selected === cat.categoryId ? "selected" : ""}`}
  onClick={() => handleSelect(cat)}
>
  <img src={cat.imgUrl} alt={cat.name} className="category-img" />
  <h5 className="category-title">{cat.name}</h5>
  <p className="category-desc">{cat.description}</p>
  <p className="category-items">{cat.items} Items</p>
</div>

      ))}
    </div>
  );
};

export default DisplayCategory;
