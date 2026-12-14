
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const chatController = require("../controllers/chatController");

// Protect chatbot route using existing JWT authentication
router.post("/", authMiddleware, chatController.chat);
router.get("/test", (req, res) => {
  res.send("Chat route is working!");
});

module.exports = router;
