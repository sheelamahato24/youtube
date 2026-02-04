import React, { useState } from 'react';
import './Nav.css';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ toggleSidebar, onSearch }) {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const userEmail = localStorage.getItem("userEmail");
  const firstLetter = userEmail ? userEmail.charAt(0).toUpperCase() : "";
  const [showLogout, setShowLogout] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/signup");
    window.location.reload();
  };

  const handleSearch = () => {
    onSearch(searchText);   // 🔥 send search text
    navigate("/");          // go to home/products page
  };

  return (
    <nav className="navbar">
      <span className="treeline" onClick={toggleSidebar}>☰</span>

      <Link to="/" className="logo">
        <span className="icon">▶</span>
        <span className="youtube">YouTube</span>
      </Link>

      <div className="search">
        <input
          type="text"
          className="search-bar"
          placeholder="Search..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button className="mics" onClick={handleSearch}>🔍</button>
      </div>

      <button className="mic">🎤</button>

      <div className="right-actions">
        {isLoggedIn ? (
          <>
            <button className="create">＋ Create</button>
            <span className="ico">🔔</span>

            <div
              className="profile"
              onClick={() => setShowLogout(!showLogout)}
            >
              {firstLetter}
              {showLogout && (
                <div className="logout-box" onClick={handleLogout}>
                  Logout
                </div>
              )}
            </div>
          </>
        ) : (
          <Link to="/signup">
            <button className="btn">Sign in</button>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
