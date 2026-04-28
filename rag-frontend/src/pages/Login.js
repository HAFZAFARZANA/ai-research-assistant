import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const validate = () => {
    if (!email.includes("@")) return "Enter valid email";
    if (password.length < 6) return "Password must be 6+ characters";
    return "";
  };

  const handleLogin = async () => {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("user_id", data.user_id);
        navigate("/dashboard");
      } else {
        setError("Invalid credentials ❌");
      }

    } catch {
      setError("Server error ❌");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1 className="auth-title">Welcome Back 👋</h1>

        {error && <p className="error">{error}</p>}

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <div className="password-box">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <span onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "🙈" : "👁"}
          </span>
        </div>

        <p
          className="forgot"
          onClick={() => alert("Forgot password feature coming soon")}
        >
          Forgot password?
        </p>

        <button className="main-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="auth-footer">
          No account?{" "}
          <span onClick={() => navigate("/signup")}>
            Create one
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;