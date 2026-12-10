import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      email === "admin@bareeza.com" &&
      password === "admin123"
    ) {
      localStorage.setItem("bareeza-admin", "true");

      alert("Admin login successful!");

      navigate("/admin/dashboard");
    } else {
      alert("Invalid email or password!");
    }
  };

  return (
    <div className="admin-login-container">
      <form className="admin-login-form" onSubmit={handleSubmit}>
        <h1>Admin Login</h1>

        <p>Bareeza Lawn & Cotton</p>

        <label>Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter admin email"
          required
        />

        <label>Password</label>
        <div className="password-field">
  <input
    type={showPassword ? "text" : "password"}
    value={password}
    onChange={(event) => setPassword(event.target.value)}
    placeholder="Enter password"
    required
  />

 <button
  type="button"
  className="password-toggle"
  onClick={() => setShowPassword(!showPassword)}
>
  {showPassword ? "🙈" : "👁"}
</button>
</div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default AdminLogin;