
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import "../styles/Sidebar.css";
import "../styles/Navbar.css";
import "../styles/Dashboard.css";

export default function AppLayout() {
  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="main-area">

        {/* Top Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="page-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
}
