import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import api from "../../services/api"; // ✅ correct file

function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  // ✅ Hooks ALWAYS at top
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    role: "Customer",
    status: "Active",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const role = localStorage.getItem("role");

  // ----------------- Fetch User Data -----------------
  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/users/${id}`); // ✅ app.js axios
        setUserData(res.data);
      } catch (err) {
        setError("User not found");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  // ----------------- Admin Only UI -----------------
  if (role !== "Admin") {
    return (
      <div>
        <Header />
        <h3 style={{ textAlign: "center", marginTop: "40px" }}>
          Access Denied
        </h3>
      </div>
    );
  }

  // ----------------- Handle Input Change -----------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  // ----------------- Handle Submit -----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userData.name || !userData.email) {
      setError("Name and email are required");
      return;
    }

    try {
      setLoading(true);
      await api.put(`/users/${id}`, userData); // ✅ update
      navigate("/users");
    } catch (err) {
      setError("Update failed");
    } finally {
      setLoading(false);
    }
  };

  // ----------------- Render -----------------
  return (
    <div>
      <Header />

      <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
        <h2>Edit User</h2>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {loading ? (
          <p>Loading...</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <label>Name</label><br />
            <input
              name="name"
              value={userData.name}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
            /><br /><br />

            <label>Email</label><br />
            <input
              name="email"
              value={userData.email}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
            /><br /><br />

            <label>Role</label><br />
            <select
              name="role"
              value={userData.role}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
            >
              <option>Admin</option>
              <option>Agent</option>
              <option>Customer</option>
            </select><br /><br />

            <label>Status</label><br />
            <select
              name="status"
              value={userData.status}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select><br /><br />

            <button
              type="submit"
              disabled={loading}
              style={{ padding: "10px 20px", cursor: "pointer" }}
            >
              {loading ? "Updating..." : "Update User"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default EditUser;