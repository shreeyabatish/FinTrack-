
import React from "react";

function GoalCard({
  goalId,
  goalName,
  saved,
  target,
  onAddMoney,
  onEdit,
  onDelete,
}) {
  const savedAmount = Number(saved) || 0;
  const targetAmount = Number(target) || 0;

  const percent =
    targetAmount > 0
      ? Math.round((savedAmount / targetAmount) * 100)
      : 0;

  const remaining = targetAmount - savedAmount;
  const displayPercent = Math.min(Math.max(percent, 0), 100);

  let status = "In progress";
  let statusClass = "progress";

  if (percent >= 100) {
    status = "Completed";
    statusClass = "completed";
  } else if (percent >= 70) {
    status = "Almost there";
    statusClass = "almost";
  }

  const formatMoney = (amount) =>
    Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  return (
    <div className="goal-card">

      {/* Goal heading */}
      <div className="goal-card-header">
        <div className="goal-card-title">
          <div className="goal-card-icon">🎯</div>

          <div>
            <h3>{goalName || "Untitled Goal"}</h3>
            <span>Personal savings goal</span>
          </div>
        </div>

        <span className={`goal-status ${statusClass}`}>
          {status}
        </span>
      </div>

      {/* Savings amount */}
      <div className="goal-amount-row">
        <div>
          <span className="goal-label">SAVED SO FAR</span>
          <strong>₹{formatMoney(savedAmount)}</strong>
        </div>

        <div className="goal-target">
          <span className="goal-label">TARGET</span>
          <strong>₹{formatMoney(targetAmount)}</strong>
        </div>
      </div>

      {/* Progress bar */}
      <div className="goal-progress-info">
        <span>Goal progress</span>
        <strong>{percent}%</strong>
      </div>

      <div className="goal-progress">
        <div
          className={`goal-progress-fill ${statusClass}`}
          style={{ width: `${displayPercent}%` }}
        />
      </div>

      {/* Remaining amount */}
      <div className="goal-bottom">
        {remaining > 0 ? (
          <span>
            ₹{formatMoney(remaining)} remaining
          </span>
        ) : (
          <span className="goal-achieved">
            ✓ Goal achieved!
          </span>
        )}
      </div>

      {/* Actions */}
      <div className="goal-actions">

        {remaining > 0 && (
          <button
            type="button"
            className="goal-add-money-btn"
            onClick={() => onAddMoney?.(goalId)}
          >
            + Add Savings
          </button>
        )}

        <button
          type="button"
          className="goal-edit-btn"
          onClick={() => onEdit?.(goalId)}
        >
          Edit
        </button>

        <button
          type="button"
          className="goal-delete-btn"
          onClick={() => onDelete?.(goalId)}
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default GoalCard;
