"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import HomePage from "@/components/pages/HomePage";
import DashboardPage from "@/components/pages/DashboardPage";
import ReportPage from "@/components/pages/ReportPage";
import InvestmentPage from "@/components/pages/InvestmentPage";

type Page = "home" | "dashboard" | "report" | "investment";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home": return <HomePage />;
      case "dashboard": return <DashboardPage />;
      case "report": return <ReportPage />;
      case "investment": return <InvestmentPage />;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <main style={{ flex: 1, overflow: "auto", background: "var(--bg)" }}>
        {renderPage()}
      </main>
    </div>
  );
}
