import axios from "axios";

const API_URL = "http://localhost:8080/admin";

// Attach JWT token if available
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// ✅ Get all users
export const getAllUsers = async () => {
  const response = await axios.get(`${API_URL}/users`, {
    headers: getAuthHeaders(),
  });
  return response.data;
};

// ✅ Add new user
export const addUser = async (user) => {
  const response = await axios.post(`${API_URL}/register`, user, {
    headers: { ...getAuthHeaders(), "Content-Type": "application/json" },
  });
  return response.data;
};

// ✅ Delete user
export const deleteUser = async (userId) => {
  await axios.delete(`${API_URL}/users/${userId}`, {
    headers: getAuthHeaders(),
  });
};
