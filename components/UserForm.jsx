function UserForm({ title, buttonText }) {
  return (
    <div>
      <h2>{title}</h2>

      <input placeholder="Name" /><br /><br />
      <input placeholder="Email" /><br /><br />

      <select>
        <option>Admin</option>
        <option>Agent</option>
        <option>Customer</option>
      </select><br /><br />

      <button>{buttonText}</button>
    </div>
  );
}

export default UserForm;