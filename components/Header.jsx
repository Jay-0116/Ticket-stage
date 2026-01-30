import React from "react";
import { Link } from "react-router-dom";

function Header() {
  const role = localStorage.getItem("role");

  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/dashboard" style={{ marginRight: "15px" }}>Dashboard</Link>
      {role === "Admin" && <Link to="/users" style={{ marginRight: "15px" }}>Users</Link>}
      <Link to="/tickets">Tickets</Link>
    </nav>
  );
}

export default Header;