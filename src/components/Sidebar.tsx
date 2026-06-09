"use client";

import { useState } from "react";
import { ChevronDown, LayoutDashboard, BarChart2, FileText, ClipboardList, ChevronRight } from "lucide-react";
import { COMPANIES } from "@/lib/mockData";

type Page = "home" | "dashboard" | "report" | "investment";

interface SidebarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

const NAV_ITEMS: { id: Page; label: string; icon: React.ReactNode }[] = [
  { id: "home", label: "홈", icon: <LayoutDashboard size={16} /> },
  { id: "dashboard", label: "개인 대시보드", icon: <BarChart2 size={16} /> },
  { id: "report", label: "보고서 작성", icon: <FileText size={16} /> },
  { id: "investment", label: "투심보고서 작성", icon: <ClipboardList size={16} /> },
];

export default function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const [selectedCompany, setSelectedCompany] = useState(COMPANIES[0]);
  const [companyOpen, setCompanyOpen] = useState(false);

  return (
    <aside
      style={{
        width: 240,
        minWidth: 240,
        background: "#fff",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        position: "sticky",
        top: 0,
      }}
    >
      {/* Logo */}
      <div style={{ padding: "20px 20px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: "var(--primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "#fff", fontWeight: 800, fontSize: 13 }}>F</span>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 13, color: "var(--text)", lineHeight: 1.2 }}>
              팩트시트
            </div>
            <div style={{ fontSize: 10, color: "var(--text-muted)" }}>운영지원팀 | 투자자 공간</div>
          </div>
        </div>
      </div>

      {/* Company Selector */}
      <div style={{ padding: "12px 12px 8px" }}>
        <button
          onClick={() => setCompanyOpen(!companyOpen)}
          style={{
            width: "100%",
            padding: "8px 12px",
            borderRadius: 10,
            border: "1px solid var(--border)",
            background: companyOpen ? "var(--primary-light, #EBF2FB)" : "#F7F8FA",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            cursor: "pointer",
            transition: "background 0.15s",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: 6,
                background: "var(--primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 10,
                fontWeight: 700,
                color: "#fff",
              }}
            >
              {selectedCompany[0]}
            </div>
            <span style={{ fontWeight: 600, fontSize: 12, color: "var(--text)" }}>
              {selectedCompany}
            </span>
          </div>
          <ChevronDown
            size={14}
            color="var(--text-muted)"
            style={{
              transform: companyOpen ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.2s",
            }}
          />
        </button>

        {companyOpen && (
          <div
            style={{
              position: "absolute",
              left: 12,
              width: 216,
              background: "#fff",
              border: "1px solid var(--border)",
              borderRadius: 10,
              boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
              zIndex: 100,
              overflow: "hidden",
              marginTop: 4,
            }}
          >
            {COMPANIES.map((c) => (
              <button
                key={c}
                onClick={() => {
                  setSelectedCompany(c);
                  setCompanyOpen(false);
                }}
                style={{
                  width: "100%",
                  padding: "9px 14px",
                  textAlign: "left",
                  background: c === selectedCompany ? "#EBF2FB" : "transparent",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 12,
                  fontWeight: c === selectedCompany ? 600 : 400,
                  color: c === selectedCompany ? "var(--primary)" : "var(--text)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  letterSpacing: "-0.02em",
                }}
              >
                {c}
                {c === selectedCompany && <ChevronRight size={12} />}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: "var(--border)", margin: "4px 12px" }} />

      {/* Navigation */}
      <nav style={{ padding: "8px 12px", flex: 1 }}>
        <div style={{ fontSize: 10, fontWeight: 600, color: "var(--text-muted)", marginBottom: 6, paddingLeft: 4, letterSpacing: "0.04em", textTransform: "uppercase" }}>
          메뉴
        </div>
        {NAV_ITEMS.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              style={{
                width: "100%",
                padding: "8px 12px",
                borderRadius: 8,
                border: "none",
                background: isActive ? "var(--primary)" : "transparent",
                color: isActive ? "#fff" : "var(--text-muted)",
                display: "flex",
                alignItems: "center",
                gap: 9,
                cursor: "pointer",
                fontWeight: isActive ? 600 : 400,
                fontSize: 13,
                marginBottom: 2,
                transition: "all 0.15s",
                letterSpacing: "-0.02em",
              }}
            >
              <span style={{ opacity: isActive ? 1 : 0.7 }}>{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* MCP Status Indicator */}
      <div
        style={{
          margin: "0 12px 16px",
          padding: "10px 12px",
          borderRadius: 10,
          background: "#F0FAF5",
          border: "1px solid #D1FAE5",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#10B981",
              display: "inline-block",
            }}
            className="animate-pulse-dot"
          />
          <span style={{ fontWeight: 600, fontSize: 11, color: "#059669" }}>MCP 연결됨</span>
        </div>
        <div style={{ fontSize: 10, color: "#6B7280", lineHeight: 1.5 }}>
          134개 API · 자동 동기화 중
        </div>
      </div>

      {/* User Profile */}
      <div
        style={{
          padding: "10px 16px 16px",
          borderTop: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #1E56A0, #3B82F6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            fontWeight: 700,
            color: "#fff",
            flexShrink: 0,
          }}
        >
          김
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 12, color: "var(--text)" }}>김현진</div>
          <div style={{ fontSize: 10, color: "var(--text-muted)" }}>수석 심사역</div>
        </div>
      </div>
    </aside>
  );
}
