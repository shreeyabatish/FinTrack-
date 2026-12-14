
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFinance } from "../context/FinanceContext.jsx";
import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const {
    user,
    rewards,
    fetchRewards,
    transactions,
    fetchTransactions,
    budgets,
    fetchBudgets,
    spentByCategory,
    currency,
  } = useFinance();

  // Safely handle transaction and budget arrays
  const safeTransactions = Array.isArray(transactions)
    ? transactions
    : [];

  const safeBudgets = Array.isArray(budgets)
    ? budgets
    : [];

  // Calculate total budget
  const totalBudget = safeBudgets.reduce(
    (sum, budget) => sum + Number(budget.amount || 0),
    0
  );

  // Calculate total income
  const totalIncome = safeTransactions
    .filter(
      (transaction) =>
        String(transaction.type).toLowerCase() === "income"
    )
    .reduce(
      (sum, transaction) =>
        sum + Number(transaction.amount || 0),
      0
    );

  // Calculate total expenses
  const totalExpenses = safeTransactions
    .filter(
      (transaction) =>
        String(transaction.type).toLowerCase() === "expense"
    )
    .reduce(
      (sum, transaction) =>
        sum + Number(transaction.amount || 0),
      0
    );

  // Available balance = Income - Expenses
  const availableBalance = totalIncome - totalExpenses;

  // Percentage of income remaining after expenses
  const remainingPercentage =
    totalIncome > 0
      ? Math.round((availableBalance / totalIncome) * 100)
      : 0;

  // Fetch latest data
  useEffect(() => {
    if (user) {
      fetchRewards();
      fetchTransactions();

      if (typeof fetchBudgets === "function") {
        fetchBudgets();
      }
    }
  }, [user, fetchRewards, fetchTransactions, fetchBudgets]);

  // Currency formatter
  const formatCurrency = (value) => {
    const selectedCurrency = currency || "INR";

    const locale =
      selectedCurrency === "INR" ? "en-IN" : "en-US";

    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: selectedCurrency,
      maximumFractionDigits: 2,
    }).format(Number(value) || 0);
  };

  // Transaction ID
  const getTransactionId = (transaction) =>
    transaction._id || transaction.id;

  // Category spending
  const categorySpending =
    spentByCategory &&
    typeof spentByCategory === "object"
      ? Object.entries(spentByCategory)
      : [];

  return (
    <main className="dashboard-main">

      {/* WELCOME SECTION */}
      <section className="dashboard-welcome">
        <div>
          <p className="dashboard-eyebrow">
            FINANCIAL OVERVIEW
          </p>

          <h1>Good evening 👋</h1>

          <p className="dashboard-description">
            Here's what's happening with your money today.
          </p>
        </div>

        <div className="dashboard-date">
          {new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </div>
      </section>

      {/* AVAILABLE BALANCE */}
      <section className="balance-section">
        <div>
          <p>AVAILABLE BALANCE</p>

          <h2>{formatCurrency(availableBalance)}</h2>

          <span>
            Total income minus recorded expenses
          </span>
        </div>

        <div className="balance-symbol">
          {currency === "INR"
            ? "₹"
            : currency === "USD"
            ? "$"
            : currency === "EUR"
            ? "€"
            : "£"}
        </div>
      </section>

      {/* SUMMARY CARDS */}
      <section className="summary-grid">

        {/* INCOME */}
        <div className="summary-card">
          <div className="summary-top">
            <span>Total Income</span>

            <div className="summary-icon income-icon">
              ↗
            </div>
          </div>

          <h3>{formatCurrency(totalIncome)}</h3>

          <p>Money received</p>
        </div>

        {/* EXPENSES */}
        <div className="summary-card">
          <div className="summary-top">
            <span>Total Expenses</span>

            <div className="summary-icon expense-icon">
              ↘
            </div>
          </div>

          <h3>{formatCurrency(totalExpenses)}</h3>

          <p>Money spent</p>
        </div>

        {/* REMAINING INCOME */}
        <div className="summary-card">
          <div className="summary-top">
            <span>Remaining Income</span>

            <div className="summary-icon saving-icon">
              %
            </div>
          </div>

          <h3>{remainingPercentage}%</h3>

          <p>Income remaining after expenses</p>
        </div>

      </section>

      {/* LOWER DASHBOARD GRID */}
      <section className="dashboard-grid">

        {/* RECENT TRANSACTIONS */}
        <div className="dashboard-card-large">

          <div className="section-heading">
            <div>
              <span>ACTIVITY</span>
              <h2>Recent Transactions</h2>
            </div>

            <button
              onClick={() => navigate("/transactions")}
            >
              View all →
            </button>
          </div>

          {safeTransactions.length === 0 ? (
            <div className="dashboard-empty">
              <span>↔</span>
              <h3>No transactions yet</h3>
              <p>
                Add your first transaction to start tracking
                your finances.
              </p>
            </div>
          ) : (
            safeTransactions
              .slice(-4)
              .reverse()
              .map((transaction) => {

                const isIncome =
                  String(transaction.type).toLowerCase() ===
                  "income";

                return (
                  <div
                    className="transaction"
                    key={getTransactionId(transaction)}
                  >

                    <div
                      className={`transaction-circle ${
                        isIncome
                          ? "income-circle"
                          : "expense-circle"
                      }`}
                    >
                      {isIncome ? "↗" : "↘"}
                    </div>

                    <div className="transaction-info">
                      <strong>
                        {transaction.title ||
                          transaction.category}
                      </strong>

                      <span>
                        {transaction.category}
                      </span>
                    </div>

                    <div className="transaction-date">
                      {transaction.date ||
                      transaction.createdAt
                        ? new Date(
                            transaction.date ||
                              transaction.createdAt
                          ).toLocaleDateString("en-IN", {
                            month: "short",
                            day: "numeric",
                          })
                        : "—"}
                    </div>

                    <strong
                      className={
                        isIncome
                          ? "transaction-income"
                          : "transaction-expense"
                      }
                    >
                      {isIncome ? "+" : "-"}
                      {formatCurrency(transaction.amount)}
                    </strong>

                  </div>
                );
              })
          )}

        </div>

        {/* SPENDING BY CATEGORY */}
        <div className="dashboard-card-large">

          <div className="section-heading">
            <div>
              <span>SPENDING</span>
              <h2>Where Your Money Goes</h2>
            </div>
          </div>

          {categorySpending.length === 0 ? (
            <div className="dashboard-empty">
              <span>◎</span>
              <h3>No spending recorded</h3>
              <p>
                Your category-wise spending will appear here.
              </p>
            </div>
          ) : (
            categorySpending.map(([category, amount]) => {

              const percentage =
                totalExpenses > 0
                  ? Math.round(
                      (Number(amount || 0) /
                        totalExpenses) *
                        100
                    )
                  : 0;

              return (
                <div
                  className="spending-item"
                  key={category}
                >

                  <div className="spending-heading">
                    <span>{category}</span>

                    <strong>
                      {formatCurrency(amount)}
                    </strong>
                  </div>

                  <div className="progress">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(0, percentage)
                        )}%`,
                      }}
                    />
                  </div>

                  <small>
                    {percentage}% of total expenses
                  </small>

                </div>
              );
            })
          )}

        </div>

      </section>

      {/* FINANCIAL INSIGHT */}
      <section className="dashboard-insight">

        <div className="insight-symbol">
          ✦
        </div>

        <div>
          <span>FINANCIAL INSIGHT</span>

          <h2>
            {availableBalance >= 0
              ? "Keep working toward your financial goals"
              : "Your expenses have exceeded your income"}
          </h2>

          <p>
            Your current income minus recorded expenses is{" "}
            {formatCurrency(availableBalance)}.
            Keep tracking your financial activity.
          </p>
        </div>

        <div className="insight-value">
          <span>AVAILABLE BALANCE</span>

          <strong>
            {formatCurrency(availableBalance)}
          </strong>
        </div>

      </section>

      {/* GAMIFICATION REWARDS */}
      {user && (
        <section className="dashboard-rewards">

          <div className="section-heading">
            <div>
              <span>YOUR PROGRESS</span>
              <h2>Gamification Rewards</h2>
            </div>
          </div>

          <div className="rewards-grid">

            <div className="reward-item">
              <span>🏆</span>
              <div>
                <small>POINTS</small>
                <strong>
                  {rewards?.points ?? 0}
                </strong>
              </div>
            </div>

            <div className="reward-item">
              <span>⚡</span>
              <div>
                <small>EXPERIENCE</small>
                <strong>
                  {rewards?.xp ?? 0} XP
                </strong>
              </div>
            </div>

            <div className="reward-item">
              <span>🎯</span>
              <div>
                <small>CURRENT LEVEL</small>
                <strong>
                  {rewards?.level ?? 1}
                </strong>
              </div>
            </div>

          </div>

        </section>
      )}

    </main>
  );
}

export default Dashboard;
