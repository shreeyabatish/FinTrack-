
import React, { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import "../styles/Chatbot.css";

const Chatbot = () => {
  // Chatbot visibility
  const [isOpen, setIsOpen] = useState(false);

  // Input message
  const [message, setMessage] = useState("");

  // Chat messages
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hi! 👋 I'm FinTrack AI. Ask me anything about your finances!"
    }
  ]);

  // Loading state
  const [loading, setLoading] = useState(false);

  // Automatic scrolling reference
  const messagesEndRef = useRef(null);

  // Scroll to the latest message whenever messages or loading change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, loading]);

  // Send message to backend
  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    // Display user's message
    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage
      }
    ]);

    setMessage("");
    setLoading(true);

    try {
      // Get JWT token
      const token = localStorage.getItem("token");

      // Check login
      if (!token) {
        throw new Error("Please log in to use FinTrack AI.");
      }

      // Call backend API
      const response = await fetch(
        "http://localhost:5000/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            message: userMessage
          })
        }
      );

      const data = await response.json();

      // Handle API errors
      if (!response.ok) {
        throw new Error(
          data.error || "Something went wrong."
        );
      }

      // Display AI response
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: data.reply || "I couldn't generate a response."
        }
      ]);

    } catch (error) {
      // Display error message
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: error.message || "Unable to connect to FinTrack AI."
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot-container">

      {/* Floating chatbot button */}
      <button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
      >
        {isOpen ? "✕" : "💬"}
      </button>

      {/* Chatbot window */}
      {isOpen && (
        <div className="chatbot-window">

          {/* Header */}
          <div className="chatbot-header">
            <h3>FinTrack AI</h3>
            <p>Your personal finance assistant</p>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={
                  msg.sender === "user"
                    ? "user-message"
                    : "ai-message"
                }
              >
                {msg.sender === "ai" ? (
                  <ReactMarkdown>
                    {msg.text}
                  </ReactMarkdown>
                ) : (
                  msg.text
                )}
              </div>
            ))}

            {/* Loading indicator */}
            {loading && (
  <div className="ai-message typing-indicator">
    <span></span>
    <span></span>
    <span></span>
  </div>
)}

            {/* Automatic scroll target */}
            <div ref={messagesEndRef} />

          </div>

          {/* Input section */}
          <div className="chatbot-input">

            <input
              type="text"
              placeholder="Ask about your finances..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
              disabled={loading}
            />

            <button
              onClick={sendMessage}
              disabled={loading || !message.trim()}
            >
              {loading ? "..." : "Send"}
            </button>

          </div>

        </div>
      )}

    </div>
  );
};

export default Chatbot;
