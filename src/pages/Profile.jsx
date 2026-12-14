
import React from "react";
import { useFinance } from "../context/FinanceContext.jsx";
import "../styles/Profile.css";

export default function Profile() {
  const {
    userName,
    transactions,
    totals,
  } = useFinance();

  const safeTransactions = Array.isArray(transactions)
    ? transactions
    : [];

  const safeTotals = totals || {
    income: 0,
    expense: 0,
    balance: 0,
  };

  const totalIncome = Number(safeTotals.income) || 0;
  const totalExpenses = Number(safeTotals.expense) || 0;
  const balance = Number(safeTotals.balance) || 0;

  const formatCurrency = (amount) =>
    Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  const displayName = userName || "FinTrack User";

  const initial = displayName
    .trim()
    .charAt(0)
    .toUpperCase();

  return (
    <div className="profile-page">

      {/* HEADER */}
      <div className="profile-header">
        <div>
          <p className="page-label">ACCOUNT OVERVIEW</p>
          <h1>My Profile</h1>
          <p className="profile-subtitle">
            Your personal finance space, all in one place.
          </p>
        </div>
      </div>

      {/* PROFILE CARD */}
      <div className="profile-main-card">
        <div className="profile-avatar-large">
          {initial}
        </div>

        <div className="profile-user-details">
          <span className="profile-welcome">
            WELCOME TO FINTRACK
          </span>

          <h2>{displayName}</h2>

          <p>
            <span className="profile-status-dot"></span>
            Your account overview
          </p>
        </div>

        <div className="profile-member-tag">
          <span>✦</span> Member
        </div>
      </div>

      {/* FINANCIAL SUMMARY */}
      <div className="profile-section-heading">
        <div>
          <h2>Financial Overview</h2>
          <p>A snapshot of your recorded financial activity.</p>
        </div>
      </div>

      <div className="profile-stats-grid">

        {/* BALANCE */}
        <div className="profile-stat-card balance-stat">
          <div className="profile-stat-top">
            <span>Current Balance</span>
            <div className="profile-stat-icon">₹</div>
          </div>

          <strong>
            ₹{formatCurrency(balance)}
          </strong>

          <small>Income minus expenses</small>
        </div>

        {/* INCOME */}
        <div className="profile-stat-card income-stat">
          <div className="profile-stat-top">
            <span>Total Income</span>
            <div className="profile-stat-icon">↗</div>
          </div>

          <strong>
            ₹{formatCurrency(totalIncome)}
          </strong>

          <small>Total recorded income</small>
        </div>

        {/* EXPENSE */}
        <div className="profile-stat-card expense-stat">
          <div className="profile-stat-top">
            <span>Total Expenses</span>
            <div className="profile-stat-icon">↘</div>
          </div>

          <strong>
            ₹{formatCurrency(totalExpenses)}
          </strong>

          <small>Total recorded expenses</small>
        </div>

        {/* TRANSACTIONS */}
        <div className="profile-stat-card transaction-stat">
          <div className="profile-stat-top">
            <span>Transactions</span>
            <div className="profile-stat-icon">⇄</div>
          </div>

          <strong>{safeTransactions.length}</strong>

          <small>Transactions logged</small>
        </div>

      </div>

      {/* ACCOUNT INFORMATION */}
      <div className="profile-information-card">
        <div className="profile-section-heading">
          <div>
            <h2>Account Information</h2>
            <p>Your FinTrack account details.</p>
          </div>
        </div>

        <div className="profile-info-row">
          <div className="profile-info-icon">👤</div>

          <div>
            <span>DISPLAY NAME</span>
            <strong>{displayName}</strong>
          </div>
        </div>

        <div className="profile-info-row">
          <div className="profile-info-icon">📊</div>

          <div>
            <span>ACCOUNT ACTIVITY</span>
            <strong>
              {safeTransactions.length} transactions recorded
            </strong>
          </div>
        </div>

        <div className="profile-info-row">
          <div className="profile-info-icon">✦</div>

          <div>
            <span>PLATFORM</span>
            <strong>FinTrack Finance Manager</strong>
          </div>
        </div>
      </div>

    </div>
  );
}
