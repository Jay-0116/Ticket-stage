import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="box">
      <h2>Sign Up</h2>

      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />

      <button>Register</button>

      <p onClick={() => navigate("/")}>Back to Login</p>
    </div>
  );
}

export default Signup;