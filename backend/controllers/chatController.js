const Transaction = require("../models/Transaction");
const Budget = require("../models/Budget");
const Goal = require("../models/Goal");
const User = require("../models/User");
exports.chat = async (req, res) => {
  try {
    const userId = req.user.id;
    // Fetch logged-in user's data from MongoDB
const transactions = await Transaction.find({ user: userId });

const budgets = await Budget.find({ user: userId });

const goals = await Goal.find({ user: userId });

const user = await User.findById(userId).select("name email xp level");

// Calculate total income
const totalIncome = transactions
  .filter((t) => t.type === "income")
  .reduce((sum, t) => sum + t.amount, 0);

// Calculate total expenses
const totalExpenses = transactions
  .filter((t) => t.type === "expense")
  .reduce((sum, t) => sum + t.amount, 0);

// Calculate remaining balance
const balance = totalIncome - totalExpenses;

// Calculate total savings across goals
const totalSaved = goals.reduce((sum, g) => sum + g.saved, 0);

// Calculate total XP
const totalXP = user ? user.xp : 0;

// Get user's level
const userLevel = user ? user.level : 1;

    return res.status(200).json({
  message: "FinTrack data fetched successfully!",

  financialSummary: {
    totalIncome,
    totalExpenses,
    balance,
    totalSaved,
    totalXP,
    userLevel
  },

  transactionsCount: transactions.length,
  budgetsCount: budgets.length,
  goalsCount: goals.length
});

  } catch (error) {
    console.error("Chatbot error:", error);

    return res.status(500).json({
      error: "Something went wrong with the chatbot."
    });
  }
};
