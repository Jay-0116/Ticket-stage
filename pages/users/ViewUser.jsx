import { useParams } from "react-router-dom";
import { users } from "../../data/users";

function ViewUser() {
  const { id } = useParams();

  // find selected user
  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return <h3>User not found</h3>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Profile</h2>

      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Role:</b> {user.role}</p>
      <p><b>Status:</b> {user.status}</p>
      <p><b>Department:</b> {user.department}</p>
    </div>
  );
}

export default ViewUser;