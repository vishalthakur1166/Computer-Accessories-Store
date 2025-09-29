// src/services/ItemService.jsx
import axios from "axios";

const API_BASE_URL = "http://localhost:8080";

// ✅ Attach token for admin routes
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// ✅ Add item (multipart with image + JSON)
export const addItem = async (item, file) => {
  const formData = new FormData();
  formData.append("item", JSON.stringify(item));
  if (file) {
    formData.append("file", file);
  }

  const response = await axios.post(`${API_BASE_URL}/admin/items`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      ...getAuthHeaders(),
    },
  });

  return response.data;
};

// ✅ Fetch all items
export const fetchItems = async () => {
  const response = await axios.get(`${API_BASE_URL}/items`, {
    headers: {
      ...getAuthHeaders(),   // ⬅️ this attaches your ADMIN token
    },
  });
  return response.data;
};

// ✅ Delete item
export const deleteItem = async (itemId) => {
  await axios.delete(`${API_BASE_URL}/admin/items/${itemId}`, {
    headers: getAuthHeaders(),
  });
};
