
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";

import "./index.css";
import App from "./App.jsx";
import { FinanceProvider } from "./context/FinanceContext.jsx";
import ErrorBoundary from "./ErrorBoundary.jsx";

// Apply saved theme preference on initial load (defaults to dark)
try {
  const savedSettings = JSON.parse(
    localStorage.getItem("finstack_settings") || "null"
  );
  if (savedSettings?.lightMode) {
    document.documentElement.classList.add("light-mode");
  }
} catch {
  // Ignore invalid stored settings
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      <FinanceProvider>
        <App />

        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            duration: 3500,
            style: {
              background: "#1e293b",
              color: "#ffffff",
              borderRadius: "12px",
              padding: "14px 18px",
              fontSize: "14px",
            },
            success: {
              iconTheme: {
                primary: "#22c55e",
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
      </FinanceProvider>
    </ErrorBoundary>
  </StrictMode>
);
