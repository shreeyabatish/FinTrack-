
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import AppLayout from "./layouts/AppLayout";
import Chatbot from "./components/Chatbot";

import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import TransactionDetail from "./pages/TransactionDetail";
import Budgets from "./pages/Budgets";
import Analytics from "./pages/Analytics";
import Goals from "./pages/Goals";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: "#151E27",
            color: "#ffffff",
            border: "1px solid #2d3a47",
          },
          success: {
            iconTheme: {
              primary: "#10b981",
              secondary: "#ffffff",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#ffffff",
            },
          },
        }}
      />

      {/* Application Routes */}
      <Routes>
        {/* Main Application Layout */}
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />

          <Route
            path="transactions"
            element={<Transactions />}
          />

          <Route
            path="transactions/:id"
            element={<TransactionDetail />}
          />

          <Route path="budgets" element={<Budgets />} />

          <Route path="analytics" element={<Analytics />} />

          <Route path="goals" element={<Goals />} />

          <Route path="profile" element={<Profile />} />

          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Authentication Routes */}
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* Invalid Routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Chatbot */}
      <Chatbot />
    </BrowserRouter>
  );
}

export default App;
