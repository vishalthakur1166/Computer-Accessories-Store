// src/Pages/Dashboard/Dashboard.jsx
import React from "react";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <main className="content">
        <h2>Welcome to the Computer Accessories Store 🎉</h2>
        <p>
          At our store, we provide top-quality computer accessories including
          keyboards, mice, headphones, and cables. Our mission is to make your
          computing experience smoother, faster, and more enjoyable with the
          best accessories at affordable prices.
        </p>
        <p>
          Whether you’re a gamer, a professional, or a casual user, you’ll find
          accessories tailored to your needs. Start your journey by creating an
          account or logging in below.
        </p>

        <div className="auth-buttons">
          <button className="btn login-btn">🔑 Login</button>
          <button className="btn register-btn">📝 Register</button>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
