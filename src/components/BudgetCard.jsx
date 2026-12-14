
function BudgetCard({ category, spent, budget }) {
  const safeSpent = Number(spent) || 0;
  const safeBudget = Number(budget) || 0;

  const percent =
    safeBudget > 0
      ? Math.round((safeSpent / safeBudget) * 100)
      : 0;

  const remaining = safeBudget - safeSpent;

  // Status logic
  let status = "On track";
  let statusClass = "good";

  if (percent >= 100) {
    status = "Over budget";
    statusClass = "danger";
  } else if (percent >= 80) {
    status = "Almost there";
    statusClass = "warning";
  }

  const displayPercent = Math.min(Math.max(percent, 0), 100);

  // Category icon logic
  const getIcon = (cat) => {
    switch (String(cat || "").trim().toLowerCase()) {
      case "food":
      case "groceries":
        return "🍽️";

      case "travel":
      case "transport":
        return "✈️";

      case "shopping":
        return "🛍️";

      case "health":
      case "medical":
        return "🏥";

      case "education":
        return "📚";

      case "entertainment":
        return "🎬";

      case "bills":
        return "🧾";

      case "rent":
        return "🏠";

      default:
        return "💰";
    }
  };

  const formatCurrency = (value) =>
    value.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  return (
    <div className="budget-card">
      <div className="budget-card-header">
        <div className="budget-category">
          <div className="budget-icon">
            {getIcon(category)}
          </div>

          <div>
            <h3>{category || "Uncategorized"}</h3>
            <span>Monthly budget</span>
          </div>
        </div>

        <span className={`budget-status ${statusClass}`}>
          {status}
        </span>
      </div>

      <div className="budget-amount">
        <div>
          <span className="spent-label">Spent</span>
          <strong>₹{formatCurrency(safeSpent)}</strong>
        </div>

        <div className="budget-total">
          <span>of</span>
          <strong>₹{formatCurrency(safeBudget)}</strong>
        </div>
      </div>

      <div className="budget-progress">
        <div
          className={`budget-progress-fill ${statusClass}`}
          style={{ width: `${displayPercent}%` }}
        />
      </div>

      <div className="budget-footer">
        <span>{percent}% used</span>

        <span className={remaining < 0 ? "over-budget" : ""}>
          {remaining >= 0
            ? `₹${formatCurrency(remaining)} remaining`
            : `₹${formatCurrency(Math.abs(remaining))} over`}
        </span>
      </div>
    </div>
  );
}

export default BudgetCard;
