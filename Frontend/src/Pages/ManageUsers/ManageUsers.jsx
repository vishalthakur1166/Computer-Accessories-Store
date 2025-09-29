import React, { useState, useEffect } from "react";
import "./ManageUsers.css";
import { getAllUsers, addUser, deleteUser } from "../../Service/UserService";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  // fetch users on load
  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await getAllUsers();
      setUsers(data);
    } catch (err) {
      console.error("Error loading users:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addUser(form);
      setForm({ name: "", email: "", password: "", role: "" });
      loadUsers();
    } catch (err) {
      console.error("Error adding user:", err);
    }
  };

  const handleDelete = async (userId) => {
    try {
      await deleteUser(userId);
      loadUsers();
    } catch (err) {
      console.error("Error deleting user:", err);
    }
  };

  return (
    <div className="manage-users">
      {/* Left side → User Form */}
      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="********"
              required
            />
          </div>

          <div className="form-group">
            <label>Role</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              required
            >
              <option value="">Select Role</option>
              <option value="ROLE_USER">User</option>
              <option value="ROLE_ADMIN">Admin</option>
            </select>
          </div>

          <button type="submit" className="btn-save yellow">
            Save
          </button>
        </form>
      </div>

      {/* Right side → Users List */}
      <div className="card">
        <h3>Users List</h3>
        <ul>
          {users.length === 0 ? (
            <li>No users yet</li>
          ) : (
            users.map((user, index) => (
              <li key={index} className="user-item">
                <strong>{user.name}</strong> <br />
                <small>{user.email}</small> <br />
                <span className="role">{user.role}</span>
                <button
                  onClick={() => handleDelete(user.userId)}
                  className="btn-delete"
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

export default ManageUsers;
