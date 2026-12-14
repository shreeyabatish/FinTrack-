
import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

import { useFinance } from "../context/FinanceContext.jsx";
import "../styles/Analytics.css";

const COLORS = [
  "#10B981",
  "#60A5FA",
  "#FBBF24",
  "#FB7185",
  "#A78BFA",
  "#38BDF8",
  "#F97316",
];

export default function Analytics() {
  const {
    transactions,
    totals,
    spentByCategory,
  } = useFinance();

  const safeTransactions = Array.isArray(transactions)
    ? transactions
    : [];

  const safeTotals = totals || {
    income: 0,
    expense: 0,
    balance: 0,
  };

  const safeCategoryData =
    spentByCategory && typeof spentByCategory === "object"
      ? spentByCategory
      : {};

  // Income vs Expense
  const incomeVsExpense = [
    {
      name: "Income",
      value: Number(safeTotals.income) || 0,
    },
    {
      name: "Expense",
      value: Number(safeTotals.expense) || 0,
    },
  ];

  // Category breakdown
  const categoryData = Object.entries(safeCategoryData).map(
    ([name, value]) => ({
      name,
      value: Number(value) || 0,
    })
  );

  // Daily net calculation
  const dailyMap = {};

  safeTransactions.forEach((transaction) => {
    const dateValue =
      transaction.date || transaction.createdAt;

    if (!dateValue) return;

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return;

    const dateKey = date.toLocaleDateString("en-IN");

    if (!dailyMap[dateKey]) {
      dailyMap[dateKey] = {
        date: dateKey,
        timestamp: date.getTime(),
        net: 0,
      };
    }

    const amount = Number(transaction.amount) || 0;

    dailyMap[dateKey].net +=
      String(transaction.type).toLowerCase() === "income"
        ? amount
        : -amount;
  });

  const dailyTrend = Object.values(dailyMap).sort(
    (a, b) => a.timestamp - b.timestamp
  );

  // Financial insights
  const income = Number(safeTotals.income) || 0;
  const expense = Number(safeTotals.expense) || 0;
  const balance = Number(safeTotals.balance) || 0;

  const savingsRate =
    income > 0
      ? Math.round((balance / income) * 100)
      : 0;

  const sortedCategories = [...categoryData].sort(
    (a, b) => b.value - a.value
  );

  const topCategory = sortedCategories[0];

  const formatCurrency = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN")}`;

  const hasTransactions = safeTransactions.length > 0;

  return (
    <div className="analytics-page">

      {/* HEADER */}
      <div className="analytics-header">
        <div>
          <p className="page-label">FINANCIAL OVERVIEW</p>
          <h1>Analytics</h1>
          <p className="analytics-subtitle">
            Understand your spending patterns and financial progress.
          </p>
        </div>
      </div>

      {/* CHART GRID */}
      <div className="chart-grid">

        {/* INCOME VS EXPENSE */}
        <div className="chart-box">
          <div className="chart-heading">
            <div>
              <h3>Income vs Expenses</h3>
              <p>Compare your money inflow and outflow</p>
            </div>
            <span className="chart-icon">↕</span>
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={incomeVsExpense}
              margin={{ top: 15, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#26343D"
                vertical={false}
              />

              <XAxis
                dataKey="name"
                stroke="#64748B"
                tick={{ fill: "#94A3B8", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                stroke="#64748B"
                tick={{ fill: "#94A3B8", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) =>
                  value >= 1000
                    ? `₹${value / 1000}k`
                    : `₹${value}`
                }
              />

              <Tooltip
                formatter={(value) => [
                  formatCurrency(value),
                  "Amount",
                ]}
                contentStyle={{
                  background: "#151E27",
                  border: "1px solid #26343D",
                  borderRadius: "10px",
                  color: "#F8FAFC",
                }}
              />

              <Bar
                dataKey="value"
                radius={[7, 7, 0, 0]}
                maxBarSize={65}
              >
                {incomeVsExpense.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={index === 0 ? "#34D399" : "#FB7185"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* CATEGORY BREAKDOWN */}
        <div className="chart-box">
          <div className="chart-heading">
            <div>
              <h3>Category Breakdown</h3>
              <p>See where your money is going</p>
            </div>
            <span className="chart-icon">◉</span>
          </div>

          {categoryData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    stroke="none"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{
                      background: "#151E27",
                      border: "1px solid #26343D",
                      borderRadius: "10px",
                      color: "#F8FAFC",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>

              <div className="category-legend">
                {categoryData.map((item, index) => (
                  <div className="legend-item" key={item.name}>
                    <span
                      className="legend-dot"
                      style={{
                        background: COLORS[index % COLORS.length],
                      }}
                    />
                    <span className="legend-name">{item.name}</span>
                    <strong>{formatCurrency(item.value)}</strong>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="analytics-empty">
              <span>◉</span>
              <p>No category spending data available yet.</p>
            </div>
          )}
        </div>
      </div>

      {/* DAILY NET TREND */}
      <div className="chart-box trend-chart">
        <div className="chart-heading">
          <div>
            <h3>Daily Net Trend</h3>
            <p>Income minus expenses over time</p>
          </div>
          <span className="chart-icon">↗</span>
        </div>

        {dailyTrend.length > 0 ? (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart
              data={dailyTrend}
              margin={{ top: 15, right: 15, left: 0, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#26343D"
                vertical={false}
              />

              <XAxis
                dataKey="date"
                stroke="#64748B"
                tick={{ fill: "#94A3B8", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                stroke="#64748B"
                tick={{ fill: "#94A3B8", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) =>
                  value >= 1000 || value <= -1000
                    ? `₹${value / 1000}k`
                    : `₹${value}`
                }
              />

              <Tooltip
                formatter={(value) => [
                  formatCurrency(value),
                  "Daily Net",
                ]}
                contentStyle={{
                  background: "#151E27",
                  border: "1px solid #26343D",
                  borderRadius: "10px",
                  color: "#F8FAFC",
                }}
              />

              <Line
                type="monotone"
                dataKey="net"
                stroke="#10B981"
                strokeWidth={3}
                dot={{ fill: "#34D399", r: 4 }}
                activeDot={{ r: 7, fill: "#10B981" }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="analytics-empty">
            <span>↗</span>
            <p>Add transactions to see your daily financial trend.</p>
          </div>
        )}
      </div>

      {/* FINANCIAL INSIGHTS */}
      <div className="chart-box insights-box">
        <div className="chart-heading">
          <div>
            <h3>Financial Insights</h3>
            <p>A quick summary of your financial activity</p>
          </div>
          <span className="chart-icon">✦</span>
        </div>

        <div className="insights-grid">
          <div className="insight-card">
            <span className="insight-symbol">%</span>
            <div>
              <small>SAVINGS RATE</small>
              <strong>{savingsRate}%</strong>
              <p>Balance compared to income</p>
            </div>
          </div>

          <div className="insight-card">
            <span className="insight-symbol">↘</span>
            <div>
              <small>TOP EXPENSE</small>
              <strong>
                {topCategory ? topCategory.name : "No data"}
              </strong>
              <p>
                {topCategory
                  ? formatCurrency(topCategory.value)
                  : "No spending recorded"}
              </p>
            </div>
          </div>

          <div className="insight-card">
            <span className="insight-symbol">₹</span>
            <div>
              <small>CURRENT BALANCE</small>
              <strong>{formatCurrency(balance)}</strong>
              <p>Income minus expenses</p>
            </div>
          </div>

          <div className="insight-card">
            <span className="insight-symbol">#</span>
            <div>
              <small>TRANSACTIONS</small>
              <strong>{safeTransactions.length}</strong>
              <p>Total recorded transactions</p>
            </div>
          </div>
        </div>

        {!hasTransactions && (
          <p className="insights-note">
            Your insights will become more meaningful as you record transactions.
          </p>
        )}
      </div>

    </div>
  );
}
