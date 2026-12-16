
import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/Sidebar.css";
import { useFinance } from "../context/FinanceContext.jsx";

function Sidebar({ isOpen = false, onClose }) {
  const { user } = useFinance();

  const displayName = user?.name || user?.email || "Guest";
  const avatarLetter = displayName.charAt(0).toUpperCase();

  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>

      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">F</div>
        <h2>FinTrack</h2>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav" onClick={() => onClose && onClose()}>

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `sidebar-item ${isActive ? "active" : ""}`
          }
        >
          <span>⌂</span>
          Dashboard
        </NavLink>

        <NavLink
          to="/transactions"
          className={({ isActive }) =>
            `sidebar-item ${isActive ? "active" : ""}`
          }
        >
          <span>↔</span>
          Transactions
        </NavLink>

        <NavLink
          to="/budgets"
          className={({ isActive }) =>
            `sidebar-item ${isActive ? "active" : ""}`
          }
        >
          <span>◎</span>
          Budgets
        </NavLink>

        <NavLink
          to="/analytics"
          className={({ isActive }) =>
            `sidebar-item ${isActive ? "active" : ""}`
          }
        >
          <span>▣</span>
          Analytics
        </NavLink>

        <NavLink
          to="/goals"
          className={({ isActive }) =>
            `sidebar-item ${isActive ? "active" : ""}`
          }
        >
          <span>◉</span>
          Goals
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `sidebar-item ${isActive ? "active" : ""}`
          }
        >
          <span>⚙</span>
          Settings
        </NavLink>

      </nav>

      {/* User Profile */}
      <div className="sidebar-user">
        <div className="user-avatar">
          {avatarLetter}
        </div>

        <div>
          <strong>{displayName}</strong>
          <small>Personal Account</small>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
