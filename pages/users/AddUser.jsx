function AddUser() {
  const role = localStorage.getItem("role");

  // Admin only access
  if (role !== "Admin") {
    return <h3>Unauthorized</h3>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add User</h2>

      <label>Name</label><br />
      <input placeholder="Enter name" /><br /><br />

      <label>Email</label><br />
      <input placeholder="Enter email" /><br /><br />

      <label>Role</label><br />
      <select>
        <option>Admin</option>
        <option>Agent</option>
        <option>Customer</option>
      </select><br /><br />

      <label>Status</label><br />
      <select>
        <option>Active</option>
        <option>Inactive</option>
      </select><br /><br />

      <button>Create User</button>
    </div>
  );
}

export default AddUser;