
import React from "react";
import "../styles/Navbar.css";
import { useFinance } from "../context/FinanceContext.jsx";
import { useNavigate } from "react-router-dom";

function Navbar({ onMenuClick }) {
  const { isLoggedIn, user, logoutUser } = useFinance();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  const displayName = user?.name || user?.email || "Guest";
  const avatarLetter = displayName.charAt(0).toUpperCase();

  return (
    <nav className="navbar">

      {/* Left Section */}
      <div className="navbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onMenuClick}
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>
        <h2>
          FinTrack
          <span className="navbar-dot">.</span>
        </h2>
      </div>

      {/* Right Section */}
      <div className="navbar-right">

        {/* Login / Logout */}
        {isLoggedIn ? (
          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        ) : (
          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        )}

        {/* Notifications */}
        <button
          className="notification-btn"
          aria-label="Notifications"
          title="Notifications"
        >
          🔔
        </button>

        {/* User Profile */}
        <div className="profile">

          <div className="profile-avatar">
            {avatarLetter}
          </div>

          <div className="profile-info">
            <span className="profile-name">
              {displayName}
            </span>

            <span className="profile-role">
              Personal Account
            </span>
          </div>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;
