import React, { useState, useEffect } from "react";
import {
  fetchCategories,
  addCategory,
  deleteCategory,
} from "../../Service/CategoryService";
import "./ManageCategories.css";

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);

  // 🧠 Form memory
  const [form, setForm] = useState({
    name: "",
    description: "",
    bgcolor: "#000000", // ✅ matches backend
  });

  // ⏰ Load categories from backend
  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const res = await fetchCategories();
      setCategories(res.data);
    } catch (err) {
      console.error("Error fetching categories", err);
    }
  };

  // 📝 Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  // 💾 Save category (sends bgcolor)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addCategory({
        name: form.name,
        description: form.description,
        bgcolor: form.bgcolor, // ✅ send exact field
      });
      loadCategories(); // refresh list
      setForm({ name: "", description: "", bgcolor: "#000000" }); // reset form
    } catch (err) {
      console.error("Error adding category", err);
    }
  };

  // ❌ Delete category
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    try {
      await deleteCategory(id);
      loadCategories();
    } catch (err) {
      console.error("Error deleting category", err);
    }
  };

  return (
    <div className="manage-categories">
      {/* LEFT SIDE - Form */}
      <div className="category-form card">
        <h3>Add Category</h3>
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Category Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Write description here..."
              value={form.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          {/* Background color */}
          <div className="form-group">
            <label>Background color</label>
            <input
              type="color"
              name="bgcolor" // ✅ match backend
              value={form.bgcolor}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-save">Save</button>
        </form>
      </div>

      {/* RIGHT SIDE - List */}
      <div className="category-list card">
        <h3>Category List</h3>
        <ul>
          {categories.length === 0 ? (
            <li>No categories yet</li>
          ) : (
            categories.map((cat) => (
              <li
                key={cat.categoryId}
                className="category-item"
                style={{ backgroundColor: cat.bgcolor }} // ✅ show saved bgcolor
              >
                <div className="category-details">
                  <strong>{cat.name}</strong>
                  <p>{cat.description}</p>
                </div>

                <button
                  className="btn-delete"
                  onClick={() => handleDelete(cat.categoryId)}
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default ManageCategories;
