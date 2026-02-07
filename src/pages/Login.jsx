import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if(email === "admin@test.com" && password === "123456"){
      localStorage.setItem("auth","true");
      navigate("/dashboard");
    }else{
      alert("Invalid Login Credentials");
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>WorkSphere Pro</h2>
        <p className="subtext">Admin Portal – Sign in to continue</p>
        <form onSubmit={handleLogin}>
          <input 
            type="email" 
            placeholder="Email" 
            value={email} 
            onChange={e=>setEmail(e.target.value)} 
            required
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={e=>setPassword(e.target.value)} 
            required
          />
          <button type="submit">Sign In</button>
        </form>
        <p className="footer-text">© 2026 WorkSphere Pro. All Rights Reserved.</p>
      </div>
    </div>
  );
}

export default Login;
