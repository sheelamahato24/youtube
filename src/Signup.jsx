import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Signup() {
  const [email, setEmail] = useState("");      // empty by default ✅
  const [password, setPassword] = useState(""); // empty by default ✅
  const navigate = useNavigate();

  const handleSignIn = (e) => {
    e.preventDefault();

    // ✅ only check: both fields must be filled
    if (!email || !password) {
      alert("Email aur Password dono bharna zaruri hai ❌");
      return;
    }

    // ✅ any email & password accepted
    alert("Sign in Successful ✅");

    // optional: login status save
    localStorage.setItem("isLoggedIn", "true");

    // redirect to home
    navigate("/");
  };

  return (
    <div className="signin-wrapper">
      <div className="sign">
        <h2>Sign in</h2>

        <form onSubmit={handleSignIn}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Sign in</button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
