import axios from "axios";

// Base URL for backend API
const BASE_URL = "http://localhost:8080";

// ✅ Helper to attach token
const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// ✅ Add Category (POST /admin/categories)
export const addCategory = async (category) => {
  return await axios.post(`${BASE_URL}/admin/categories`, category, getAuthHeader());
};

// ✅ Delete Category (DELETE /admin/categories/{categoryId})
export const deleteCategory = async (categoryId) => {
  return await axios.delete(`${BASE_URL}/admin/categories/${categoryId}`, getAuthHeader());
};

// ✅ Fetch Categories (GET /category)
export const fetchCategories = async () => {
  return await axios.get(`${BASE_URL}/category`, getAuthHeader());
};
