import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header"; // Add header component

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // clear auth data
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    // redirect to login
    navigate("/");
  };

  return (
    <div>
      {/* Header / Navigation */}
      <Header />

      <div
        style={{
          maxWidth: "600px",
          margin: "40px auto",
          textAlign: "center",
        }}
      >
        <h2>Dashboard</h2>
        <p>Welcome 🎉 You are successfully logged in.</p>

        {/* Quick Stats Section */}
        <div style={{ margin: "20px 0" }}>
          <p>Total Users: 10</p> {/* placeholder, later fetch from API */}
          <p>Total Tickets: 25</p> {/* placeholder */}
        </div>

        {/* Navigation Buttons for Module 2 */}
        <div style={{ marginBottom: "20px" }}>
          <button
            onClick={() => navigate("/users")}
            style={{
              marginRight: "10px",
              padding: "10px 20px",
              cursor: "pointer",
            }}
          >
            Manage Users
          </button>

          <button
            onClick={() => navigate("/tickets")}
            style={{
              padding: "10px 20px",
              cursor: "pointer",
            }}
          >
            View Tickets
          </button>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            cursor: "pointer",
            background: "#f44336",
            color: "#fff",
            border: "none",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;