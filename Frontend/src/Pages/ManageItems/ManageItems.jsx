import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ManageItems.css";

const ManageItems = () => {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]); // ✅ store categories
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    categoryId: "",
    file: null,
  });

  const token = localStorage.getItem("token");
  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  // 📌 Load items
  useEffect(() => {
    axios
      .get("http://localhost:8080/items", { headers })
      .then((res) => setItems(res.data))
      .catch((err) => console.error("Error loading items:", err));
  }, []);

  // 📌 Load categories (so we don’t type IDs manually)
  useEffect(() => {
    axios
      .get("http://localhost:8080/category", { headers })
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Error loading categories:", err));
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "file") {
      setForm({ ...form, file: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      const itemDto = {
        name: form.name,
        description: form.description,
        price: form.price,
        categoryId: form.categoryId, // ✅ chosen from dropdown
      };

      formData.append(
        "item",
        new Blob([JSON.stringify(itemDto)], { type: "application/json" })
      );
      if (form.file) formData.append("file", form.file);

      await axios.post("http://localhost:8080/admin/items", formData, {
        headers: { ...headers, "Content-Type": "multipart/form-data" },
      });

      // refresh items
      const res = await axios.get("http://localhost:8080/items", { headers });
      setItems(res.data);

      setForm({ name: "", description: "", price: "", categoryId: "", file: null });
    } catch (error) {
      console.error("Error adding item:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/admin/items/${id}`, { headers });
      setItems(items.filter((i) => i.itemId !== id));
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  return (
    <div className="manage-items-container">
      {/* ➕ Add Item Form */}
      <form className="add-item-form" onSubmit={handleSubmit}>
        <h2>Add Item</h2>

        <input type="file" name="file" onChange={handleChange} />

        <input
          type="text"
          name="name"
          placeholder="Item Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        {/* ✅ Category dropdown instead of typing UUID */}
        <select
          name="categoryId"
          value={form.categoryId}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Category --</option>
          {categories.map((cat) => (
            <option key={cat.categoryId} value={cat.categoryId}>
              {cat.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <button type="submit">Add Item</button>
      </form>

      {/* 📜 Item List */}
      <div className="item-list">
        <h2>Item List</h2>
        {items.map((item) => (
          <div className="item-card" key={item.itemId}>
            {item.imgUrl && <img src={item.imgUrl} alt={item.name} />}
            <div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p>₹ {item.price}</p>
              <p>Category: {item.categoryName}</p>
            </div>
            <button onClick={() => handleDelete(item.itemId)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageItems;
