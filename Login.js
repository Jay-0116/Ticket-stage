import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="box">
      <h2>Login</h2>

      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />

      <button onClick={() => navigate("/dashboard")}>
        Login
      </button>

      <p>
        New user?
        <span onClick={() => navigate("/signup")}> Sign Up</span>
      </p>
    </div>
  );
}

export default Login;