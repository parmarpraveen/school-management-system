import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signIn } from "../db/authAPI";
import LoadingSpinner from "../components/LoadingSpinner";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = await signIn(email, password);

    if (data) {
      console.log("Logged in:", data.user);
      navigate('/dashboard');
    }
    setLoading(false);
  };
  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <button disabled={loading}>Login</button>
      </form>
      <p>
        Don't have an account? <a href="/register">Register</a>
      </p>
      {loading && <LoadingSpinner />}
    </div>
  );
}

export default Login;
