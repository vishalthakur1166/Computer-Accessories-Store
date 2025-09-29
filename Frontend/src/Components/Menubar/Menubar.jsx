import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Menubar.css";
import logo from "../../assets/logo.webp";
import userIcon from "../../assets/images.png"; // ✅ avatar image

const Menubar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role"); // ROLE_USER / ROLE_ADMIN

  // ✅ Handle logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {/* Brand with Logo */}
      <NavLink to="/dashboard" className="navbar-brand">
        <img src={logo} alt="Billing Software Logo" className="brand-logo" />
        <span>Computer Accessories Store</span>
      </NavLink>

      {/* Toggler Button (Mobile) */}
      <button className="navbar-toggler" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>

      {/* Menu */}
      <div className={`navbar-menu ${isOpen ? "active" : ""}`}>
        <ul className="navbar-links">
          {/* Always visible */}
          <li>
            <NavLink to="/dashboard" className="nav-link">
              Dashboard
            </NavLink>
          </li>

          {/* If not logged in → show login & register */}
          {!token && (
            <>
              <li>
                <NavLink to="/login" className="nav-link">
                  Login
                </NavLink>
              </li>
              <li>
                <NavLink to="/register" className="nav-link">
                  Register
                </NavLink>
              </li>
            </>
          )}

          {/* If logged in */}
          {token && (
            <>
              <li>
                <NavLink to="/explore" className="nav-link">
                  Explore
                </NavLink>
              </li>

              {/* Admin only */}
              {role === "ROLE_ADMIN" && (
                <>
                  <li>
                    <NavLink to="/items" className="nav-link">
                      Manage Items
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/category" className="nav-link">
                      Manage Categories
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/users" className="nav-link">
                      Manage Users
                    </NavLink>
                  </li>
                </>
              )}
            </>
          )}
        </ul>
      </div>

      {/* User Avatar + Dropdown (only when logged in) */}
      {token && (
        <div
          className="user-dropdown"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          <img src={userIcon} alt="User Avatar" className="user-avatar" />
          {dropdownOpen && (
            <div className="dropdown-menu">
              <button onClick={() => navigate("/settings")}>Settings</button>
              <button onClick={() => navigate("/activity")}>Activity log</button>
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Menubar;
