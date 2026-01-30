import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    setLoading(true);
    setError("");

    // ✅ FRONTEND DUMMY LOGIN
    setTimeout(() => {
      // 🔐 set role (change to test)
      localStorage.setItem("role", "Admin");
      localStorage.setItem("isLoggedIn", "true");

      setLoading(false);

      navigate("/dashboard"); // 🔥 THIS WAS MISSING IN REAL FLOW
    }, 800);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "60px auto" }}>
      <h2 style={{ textAlign: "center" }}>Login</h2>

      <form onSubmit={handleSubmit}>
        {/* Email */}
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "10px", marginTop: "8px" }}
        />

        {/* Password */}
        <label style={{ marginTop: "10px", display: "block" }}>
          Password
        </label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "10px", marginTop: "8px" }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "15px",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>{error}</p>
      )}

      <p style={{ marginTop: "15px", textAlign: "center" }}>
        New user? <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
}

export default Login;