"use client";

import { useState } from "react";
import {
  RefreshCw, LogOut, LogIn, TrendingUp, Building2,
  Shield, CheckCircle, AlertCircle, ChevronDown
} from "lucide-react";
import { SUMMARY_STATS, FUNDS, COMPANIES, MCP_TOOLS } from "@/lib/mockData";

export default function HomePage() {
  const [selectedCompany, setSelectedCompany] = useState(COMPANIES[0]);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mcpStatus, setMcpStatus] = useState<"connected" | "reconnecting" | "disconnected">("connected");
  const [sessionTime] = useState("오늘 09:14 자동 연결");

  const handleRelogin = () => {
    setMcpStatus("reconnecting");
    setTimeout(() => setMcpStatus("connected"), 2000);
  };

  const handleLogout = () => {
    setMcpStatus("disconnected");
  };

  return (
    <div className="animate-fade-in" style={{ padding: "32px 36px" }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: "var(--text)", marginBottom: 4 }}>
          홈
        </div>
        <div style={{ fontSize: 13, color: "var(--text-muted)" }}>
          팩트시트 FDE 솔루션 · 오늘 {new Date().toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" })}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 24, alignItems: "start" }}>
        {/* Left Column */}
        <div>
          {/* Summary KPI Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
            {[
              { label: "총 재원 수", value: SUMMARY_STATS.totalFunds + "개", icon: <Building2 size={16} />, color: "#1E56A0" },
              { label: "재원 규모", value: SUMMARY_STATS.totalAUM, icon: <TrendingUp size={16} />, color: "#1E56A0" },
              { label: "평균 멀티플", value: SUMMARY_STATS.avgMultiple, icon: <TrendingUp size={16} />, color: "#10B981" },
              { label: "평균 IRR", value: SUMMARY_STATS.avgIRR, icon: <TrendingUp size={16} />, color: "#10B981" },
            ].map((item, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 12, padding: "16px", border: "1px solid var(--border)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 500 }}>{item.label}</span>
                  <span style={{ color: item.color, opacity: 0.7 }}>{item.icon}</span>
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, color: item.color }}>{item.value}</div>
              </div>
            ))}
          </div>

          {/* Fund List */}
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid var(--border)", overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text)" }}>운용 중인 조합</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>총 {FUNDS.length}개 재원</div>
              </div>
              <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "#EBF2FB", color: "var(--primary)", fontWeight: 600 }}>실시간 동기화</span>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#F7F8FA" }}>
                  {["조합명", "약정금액", "평가금액", "멀티플", "IRR", "상태"].map((h) => (
                    <th key={h} style={{ padding: "8px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--text-muted)", borderBottom: "1px solid var(--border)" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FUNDS.map((f) => (
                  <tr key={f.id} style={{ borderBottom: "1px solid var(--border)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#F9FAFB")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                  >
                    <td style={{ padding: "11px 16px" }}>
                      <div style={{ fontWeight: 600, fontSize: 12, color: "var(--text)" }}>{f.shortName}</div>
                      <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 1 }}>Vintage {f.vintage}</div>
                    </td>
                    <td style={{ padding: "11px 16px", fontSize: 12, color: "var(--text)" }}>{f.commitment}</td>
                    <td style={{ padding: "11px 16px", fontSize: 12, color: "var(--text)" }}>{f.nav}</td>
                    <td style={{ padding: "11px 16px", fontSize: 13, fontWeight: 700, color: parseFloat(f.multiple) >= 1 ? "#10B981" : "#EF4444" }}>{f.multiple}</td>
                    <td style={{ padding: "11px 16px", fontSize: 12, fontWeight: 600, color: f.irr.startsWith("-") ? "#EF4444" : "#10B981" }}>{f.irr}</td>
                    <td style={{ padding: "11px 16px" }}>
                      <span style={{
                        fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 20,
                        background: f.status === "운용중" ? "#DCFCE7" : "#FEF9C3",
                        color: f.status === "운용중" ? "#059669" : "#CA8A04",
                      }}>{f.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Company Switch */}
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid var(--border)", padding: 20 }}>
            <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 14, color: "var(--text)" }}>운용사 전환</div>
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setCompanyOpen(!companyOpen)}
                style={{
                  width: "100%", padding: "10px 14px", borderRadius: 10,
                  border: "1px solid var(--border)", background: "#F7F8FA",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  cursor: "pointer", fontSize: 13, fontWeight: 600, color: "var(--text)",
                }}
              >
                <span>{selectedCompany}</span>
                <ChevronDown size={14} color="var(--text-muted)" style={{ transform: companyOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }} />
              </button>
              {companyOpen && (
                <div style={{
                  position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0,
                  background: "#fff", border: "1px solid var(--border)", borderRadius: 10,
                  boxShadow: "0 8px 24px rgba(0,0,0,0.1)", zIndex: 50, overflow: "hidden",
                }}>
                  {COMPANIES.map((c) => (
                    <button key={c} onClick={() => { setSelectedCompany(c); setCompanyOpen(false); }}
                      style={{
                        width: "100%", padding: "9px 14px", textAlign: "left",
                        background: c === selectedCompany ? "#EBF2FB" : "transparent",
                        border: "none", cursor: "pointer", fontSize: 12,
                        fontWeight: c === selectedCompany ? 600 : 400,
                        color: c === selectedCompany ? "var(--primary)" : "var(--text)",
                        letterSpacing: "-0.02em",
                      }}>{c}</button>
                  ))}
                </div>
              )}
            </div>
            <div style={{ marginTop: 10, padding: "8px 12px", borderRadius: 8, background: "#EBF2FB", fontSize: 11, color: "var(--primary)" }}>
              현재 <strong>{selectedCompany}</strong> 운용사 공간에 접속 중
            </div>
          </div>

          {/* MCP Status Card */}
          <div style={{
            background: "#fff", borderRadius: 12, padding: 20,
            border: mcpStatus === "connected" ? "1px solid #D1FAE5" : mcpStatus === "reconnecting" ? "1px solid #FEF08A" : "1px solid #FECACA",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: "var(--text)" }}>온프레미스 MCP Status</div>
              {mcpStatus === "connected" && <CheckCircle size={16} color="#10B981" />}
              {mcpStatus === "reconnecting" && <RefreshCw size={16} color="#CA8A04" className="animate-spin-slow" />}
              {mcpStatus === "disconnected" && <AlertCircle size={16} color="#EF4444" />}
            </div>

            <div style={{
              padding: "10px 12px", borderRadius: 8,
              background: mcpStatus === "connected" ? "#F0FAF5" : mcpStatus === "reconnecting" ? "#FEFCE8" : "#FFF1F2",
              marginBottom: 12,
            }}>
              <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 3 }}>엔드포인트</div>
              <div style={{ fontSize: 11, fontFamily: "monospace", color: "var(--text)", fontWeight: 500 }}>
                https://mcp.factsheet.kr/mcp
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <div style={{
                display: "flex", alignItems: "center", gap: 6, marginBottom: 6,
                padding: "8px 12px", borderRadius: 8, background: "#F7F8FA",
              }}>
                <span
                  style={{ width: 7, height: 7, borderRadius: "50%", display: "inline-block", flexShrink: 0, background: mcpStatus === "connected" ? "#10B981" : mcpStatus === "reconnecting" ? "#F59E0B" : "#EF4444" }}
                  className={mcpStatus === "connected" ? "animate-pulse-dot" : ""}
                />
                <span style={{ fontSize: 11, fontWeight: 600, color: mcpStatus === "connected" ? "#059669" : mcpStatus === "reconnecting" ? "#CA8A04" : "#DC2626" }}>
                  {mcpStatus === "connected" ? "프라이빗 사내망 세션 자동 연결 완료" : mcpStatus === "reconnecting" ? "재연결 중..." : "연결 끊김"}
                </span>
              </div>
              {mcpStatus === "connected" && (
                <div style={{ fontSize: 11, color: "var(--text-muted)", padding: "0 4px", lineHeight: 1.7 }}>
                  ✓ 134개 API 동기화 정상<br />
                  ✓ {sessionTime}<br />
                  ✓ 세션 만료까지 7시간 32분
                </div>
              )}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <button onClick={handleRelogin}
                style={{
                  padding: "8px 0", borderRadius: 8, border: "1px solid var(--primary)",
                  background: "transparent", color: "var(--primary)", fontWeight: 600,
                  fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center",
                  justifyContent: "center", gap: 5, letterSpacing: "-0.02em",
                }}>
                <LogIn size={13} />재로그인
              </button>
              <button onClick={handleLogout}
                style={{
                  padding: "8px 0", borderRadius: 8, border: "1px solid var(--border)",
                  background: "transparent", color: "var(--text-muted)", fontWeight: 600,
                  fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center",
                  justifyContent: "center", gap: 5, letterSpacing: "-0.02em",
                }}>
                <LogOut size={13} />로그아웃
              </button>
            </div>
          </div>

          {/* MCP Tool Categories */}
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid var(--border)", padding: 20 }}>
            <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 14, color: "var(--text)" }}>
              MCP Tool 동기화 현황
            </div>
            {MCP_TOOLS.map((cat, i) => (
              <div key={i} style={{ marginBottom: i < MCP_TOOLS.length - 1 ? 10 : 0 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <Shield size={12} color="var(--primary)" />
                    <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text)" }}>{cat.category}</span>
                  </div>
                  <span style={{ fontSize: 11, color: "#6B7280" }}>{cat.count}개 Tool</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {cat.tools.slice(0, 4).map((t) => (
                    <span key={t} style={{ fontSize: 10, padding: "2px 6px", borderRadius: 4, background: "#EBF2FB", color: "var(--primary)", fontFamily: "monospace" }}>
                      {t}
                    </span>
                  ))}
                  {cat.tools.length > 4 && (
                    <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: 4, background: "#F7F8FA", color: "var(--text-muted)" }}>
                      +{cat.tools.length - 4}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
