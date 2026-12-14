
import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useFinance } from "../context/FinanceContext.jsx";

import "../styles/TransactionDetail.css";
import "../styles/Receipt.css";

export default function TransactionDetail() {
  const { id } = useParams();
  const { transactions, deleteTransaction, user } = useFinance();
  const navigate = useNavigate();

  const [deleting, setDeleting] = useState(false);

  // Find transaction using MongoDB _id or id
  const tx = transactions.find(
    (transaction) =>
      String(transaction._id || transaction.id) === String(id)
  );

  // Format currency
  const formatCurrency = (amount) =>
    Number(amount || 0).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    });

  // Format date
  const formatDate = (transaction) => {
    const dateValue = transaction.date || transaction.createdAt;

    if (!dateValue) return "—";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  // Print or save receipt as PDF
  function handlePrintReceipt() {
    if (!tx) {
      toast.error("Transaction details are unavailable.");
      return;
    }

    toast.success("Opening your transaction receipt...");
    window.print();
  }

  // Delete transaction
  async function handleDelete() {
    const transactionId = tx?._id || tx?.id;

    if (!transactionId) {
      toast.error("Transaction ID is missing.");
      return;
    }

    if (
      !window.confirm(
        "Are you sure you want to delete this transaction?"
      )
    ) {
      return;
    }

    try {
      setDeleting(true);

      await deleteTransaction(transactionId);

      toast.success("Transaction deleted successfully!");
      navigate("/transactions");
    } catch (error) {
      console.error("Delete transaction failed:", error);

      toast.error(
        error.response?.data?.error ||
          error.message ||
          "Could not delete transaction. Please try again."
      );
    } finally {
      setDeleting(false);
    }
  }

  // Transaction not found
  if (!tx) {
    return (
      <div className="transaction-detail-page">
        <div className="transaction-not-found">
          <h2>Transaction Not Found</h2>

          <p>
            We couldn't find this transaction. It may have been deleted
            or may no longer be available.
          </p>

          <Link to="/transactions" className="detail-back-btn">
            ← Back to Transactions
          </Link>
        </div>
      </div>
    );
  }

  const isIncome = String(tx.type).toLowerCase() === "income";

  const transactionId = tx._id || tx.id;

  return (
    <div className="transaction-detail-page">

      {/* HEADER */}
      <div className="detail-page-header no-print">
        <button
          type="button"
          className="detail-back-btn"
          onClick={() => navigate("/transactions")}
        >
          ← Back to Transactions
        </button>
      </div>

      {/* TRANSACTION CARD */}
      <div className="transaction-detail-card">

        {/* TOP SECTION */}
        <div className="detail-card-top">
          <p className="detail-eyebrow">TRANSACTION DETAILS</p>

          <div className="detail-title-row">
            <div className="detail-category-icon">
              {isIncome ? "↗" : "↘"}
            </div>

            <div>
              <h1>{tx.title || tx.category || "Untitled Transaction"}</h1>
              <p>{tx.category || "Uncategorized"}</p>
            </div>
          </div>

          <div className="detail-amount-box">
            <span>TRANSACTION AMOUNT</span>

            <h2 className={isIncome ? "income" : "expense"}>
              {isIncome ? "+" : "-"}₹
              {Number(tx.amount || 0).toLocaleString("en-IN", {
                maximumFractionDigits: 2,
              })}
            </h2>
          </div>
        </div>

        {/* INFORMATION SECTION */}
        <div className="detail-information">
          <h2 className="detail-section-title">
            Transaction Information
          </h2>

          <div className="detail-info-grid">

            <div className="detail-info-item">
              <span>Transaction Type</span>

              <strong>
                <span
                  className={`detail-type-badge ${
                    isIncome ? "income" : "expense"
                  }`}
                >
                  {tx.type || "Unknown"}
                </span>
              </strong>
            </div>

            <div className="detail-info-item">
              <span>Category</span>
              <strong>{tx.category || "Uncategorized"}</strong>
            </div>

            <div className="detail-info-item">
              <span>Date</span>
              <strong>{formatDate(tx)}</strong>
            </div>

            <div className="detail-info-item">
              <span>Description</span>
              <strong>
                {tx.description || tx.title || "No description available"}
              </strong>
            </div>

          </div>
        </div>

        {/* ACTIONS */}
        <div className="detail-actions no-print">
          <button
            type="button"
            className="receipt-btn"
            onClick={handlePrintReceipt}
          >
            🧾 Generate Receipt
          </button>

          <button
            type="button"
            className="detail-delete-btn"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "✕ Delete Transaction"}
          </button>
        </div>
      </div>

      {/* PRINTABLE RECEIPT */}
      <div className="receipt-print">
        <div className="receipt-paper">

          <div className="receipt-header">
            <h1>FINTRACK</h1>
            <p>Personal Finance Management System</p>
            <div className="receipt-divider"></div>
            <h2>TRANSACTION RECEIPT</h2>
            <p className="receipt-success">✓ Transaction Record</p>
          </div>

          <div className="receipt-body">

            <div className="receipt-row">
              <span>Receipt ID</span>
              <strong>{transactionId || "Unavailable"}</strong>
            </div>

            <div className="receipt-row">
              <span>Account Holder</span>
              <strong>
                {user?.name || user?.userName || user?.email || "FinTrack User"}
              </strong>
            </div>

            <div className="receipt-row">
              <span>Email</span>
              <strong>{user?.email || user?.accountEmail || "—"}</strong>
            </div>

            <div className="receipt-row">
              <span>Transaction Title</span>
              <strong>{tx.title || "Untitled Transaction"}</strong>
            </div>

            <div className="receipt-row">
              <span>Category</span>
              <strong>{tx.category || "Uncategorized"}</strong>
            </div>

            <div className="receipt-row">
              <span>Transaction Type</span>
              <strong>{tx.type || "Unknown"}</strong>
            </div>

            <div className="receipt-row">
              <span>Transaction Date</span>
              <strong>{formatDate(tx)}</strong>
            </div>

            <div className="receipt-row">
              <span>Description</span>
              <strong>{tx.description || tx.title || "—"}</strong>
            </div>

            <div className="receipt-divider"></div>

            <div className="receipt-total">
              <span>
                {isIncome ? "TOTAL INCOME" : "TOTAL EXPENSE"}
              </span>

              <strong>{formatCurrency(tx.amount)}</strong>
            </div>

          </div>

          <div className="receipt-footer">
            <p>Thank you for using FinTrack!</p>
            <p>This is a computer-generated transaction receipt.</p>
            <p>Keep this receipt for your personal records.</p>
          </div>

        </div>
      </div>

    </div>
  );
}
