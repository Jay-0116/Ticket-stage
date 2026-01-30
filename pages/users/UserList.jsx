import React from "react";
import { users } from "../../data/users";
import { Link } from "react-router-dom";
import Header from "../../components/Header"; // Added Header

function UserList() {
  const userRole = localStorage.getItem("role"); // Admin / Agent / Customer

  // Customer cannot access user list
  if (userRole === "Customer") {
    return (
      <div>
        <Header />
        <h3 style={{ textAlign: "center", marginTop: "40px" }}>Access Denied</h3>
      </div>
    );
  }

  return (
    <div>
      {/* Header / Navigation */}
      <Header />

      <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
        <h2>User Management</h2>

        {/* Admin only – Add User button */}
        {userRole === "Admin" && (
          <Link to="/add-user">
            <button
              style={{
                marginBottom: "10px",
                padding: "8px 15px",
                cursor: "pointer",
              }}
            >
              ➕ Add User
            </button>
          </Link>
        )}

        {/* Users Table */}
        <table
          border="1"
          cellPadding="10"
          width="100%"
          style={{ borderCollapse: "collapse" }}
        >
          <thead style={{ background: "#f2f2f2" }}>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.status}</td>
                <td>
                  <Link to={`/view-user/${user.id}`}>View</Link>

                  {userRole === "Admin" && (
                    <>
                      {" | "}
                      <Link to={`/edit-user/${user.id}`}>Edit</Link>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserList;