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

    // ✅ Simple hardcoded validation for testing
    // You can replace this with your backend login API
    if (email === "admin@example.com" && password === "admin123") {
      localStorage.setItem("role", "Admin");
      localStorage.setItem("email", email);
      navigate("/dashboard");
    } else if (email === "agent@example.com" && password === "agent123") {
      localStorage.setItem("role", "Agent");
      localStorage.setItem("email", email);
      navigate("/dashboard");
    } else if (email === "customer@example.com" && password === "customer123") {
      localStorage.setItem("role", "Customer");
      localStorage.setItem("email", email);
      navigate("/dashboard");
    } else {
      setError("Invalid email or password");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "80px auto",
        textAlign: "center",
      }}
    >
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "10px", marginTop: "10px" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "10px", marginTop: "10px" }}
        />

        {/* Forgot password */}
        <div style={{ textAlign: "right", marginTop: "8px" }}>
          <Link to="/forgot-password" style={{ fontSize: "14px" }}>
            Forgot Password?
          </Link>
        </div>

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

      <p style={{ marginTop: "15px" }}>
        New user? <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
}

export default Login;