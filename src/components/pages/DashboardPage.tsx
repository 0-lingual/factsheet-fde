"use client";

import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, Clock, AlertCircle, CheckCircle, Zap } from "lucide-react";
import { PORTFOLIOS, FUNDS, SUMMARY_STATS, DEAL_PIPELINE, MCP_TOOLS } from "@/lib/mockData";

type ViewMode = "analyst" | "admin";

export default function DashboardPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("analyst");
  const [syncPulse, setSyncPulse] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSyncPulse((p) => (p + 1) % MCP_TOOLS.reduce((a, b) => a + b.count, 0));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  const totalTools = MCP_TOOLS.reduce((a, b) => a + b.count, 0);
  const allTools = MCP_TOOLS.flatMap((c) => c.tools.map((t) => ({ tool: t, category: c.category })));

  return (
    <div className="animate-fade-in" style={{ padding: "32px 36px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "var(--text)", marginBottom: 4 }}>개인 대시보드</div>
          <div style={{ fontSize: 13, color: "var(--text-muted)" }}>김현진 수석 심사역 · 벤처스퀘어</div>
        </div>

        {/* View Toggle */}
        <div style={{
          display: "flex", background: "#F7F8FA", borderRadius: 10,
          padding: 3, border: "1px solid var(--border)",
        }}>
          {(["analyst", "admin"] as ViewMode[]).map((mode) => (
            <button key={mode}
              onClick={() => setViewMode(mode)}
              style={{
                padding: "7px 18px", borderRadius: 8, border: "none", cursor: "pointer",
                fontWeight: 600, fontSize: 12, transition: "all 0.2s", letterSpacing: "-0.02em",
                background: viewMode === mode ? "var(--primary)" : "transparent",
                color: viewMode === mode ? "#fff" : "var(--text-muted)",
              }}
            >
              {mode === "analyst" ? "심사역 뷰" : "관리본부 뷰"}
            </button>
          ))}
        </div>
      </div>

      {/* MCP Tool Sync Indicator */}
      <div style={{
        marginBottom: 24, padding: "10px 16px", borderRadius: 10,
        background: "linear-gradient(135deg, #EBF2FB, #F0F9FF)",
        border: "1px solid #BFDBFE",
        display: "flex", alignItems: "center", gap: 12,
      }}>
        <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
          {Array.from({ length: Math.min(totalTools, 20) }).map((_, i) => (
            <span key={i} style={{
              display: "inline-block", width: 6, height: 6, borderRadius: "50%",
              background: i <= (syncPulse % 20) ? "var(--primary)" : "#BFDBFE",
              transition: "background 0.3s",
            }} />
          ))}
        </div>
        <span style={{ fontSize: 12, fontWeight: 600, color: "var(--primary)" }}>
          <Zap size={12} style={{ display: "inline", marginRight: 4 }} />
          MCP Tool Sync 활성 · 포트폴리오 8개 / 펀드 7개 / 운용사 5개 Tool 실시간 연동
        </span>
      </div>

      {viewMode === "analyst" ? <AnalystView /> : <AdminView />}
    </div>
  );
}

function AnalystView() {
  return (
    <div>
      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        {[
          { label: "담당 AUM", value: "89.3억", sub: "4개 조합", positive: true },
          { label: "평균 MOIC", value: "1.42x", sub: "+0.25x YoY", positive: true },
          { label: "평균 IRR", value: "18.7%", sub: "업계 평균 대비 +3.2%p", positive: true },
          { label: "후속 검토 중", value: "5건", sub: "딜 파이프라인", positive: null },
        ].map((item, i) => (
          <div key={i} style={{
            background: "#fff", borderRadius: 12, padding: "18px 20px",
            border: "1px solid var(--border)", position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 3,
              background: item.positive === true ? "linear-gradient(90deg, #10B981, #34D399)" : item.positive === false ? "#EF4444" : "linear-gradient(90deg, var(--primary), #3B82F6)",
            }} />
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 8, fontWeight: 500 }}>{item.label}</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: item.positive === true ? "#10B981" : "var(--text)", marginBottom: 4 }}>{item.value}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{item.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>
        {/* Portfolio Table */}
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid var(--border)", overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ fontWeight: 700, fontSize: 13 }}>담당 포트폴리오</div>
            <div style={{ display: "flex", gap: 6 }}>
              {[
                { count: PORTFOLIOS.filter(p => p.status === "정상").length, label: "정상", color: "#10B981" },
                { count: PORTFOLIOS.filter(p => p.status === "주의").length, label: "주의", color: "#F59E0B" },
                { count: PORTFOLIOS.filter(p => p.lateReporting).length, label: "보고 지연", color: "#EF4444" },
              ].map(({ count, label, color }) => (
                <span key={label} style={{ fontSize: 11, padding: "3px 8px", borderRadius: 20, background: `${color}15`, color, fontWeight: 600 }}>
                  {label} {count}
                </span>
              ))}
            </div>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#F7F8FA" }}>
                {["기업명", "섹터", "투자단계", "투자금액", "현재평가", "MOIC", "IRR", "상태"].map((h) => (
                  <th key={h} style={{ padding: "8px 14px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--text-muted)", borderBottom: "1px solid var(--border)" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PORTFOLIOS.map((p) => (
                <tr key={p.id} style={{ borderBottom: "1px solid #F3F4F6" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#F9FAFB")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <td style={{ padding: "10px 14px" }}>
                    <div style={{ fontWeight: 600, fontSize: 12 }}>{p.name}</div>
                    {p.lateReporting && <div style={{ fontSize: 10, color: "#EF4444", marginTop: 1 }}>⚠ 보고 지연</div>}
                  </td>
                  <td style={{ padding: "10px 14px", fontSize: 11, color: "var(--text-muted)" }}>{p.sector}</td>
                  <td style={{ padding: "10px 14px", fontSize: 11 }}>
                    <span style={{ padding: "2px 7px", borderRadius: 20, background: "#EBF2FB", color: "var(--primary)", fontSize: 10, fontWeight: 600 }}>{p.stage}</span>
                  </td>
                  <td style={{ padding: "10px 14px", fontSize: 12 }}>{p.investAmount}</td>
                  <td style={{ padding: "10px 14px", fontSize: 12, fontWeight: 600 }}>{p.currentVal}</td>
                  <td style={{ padding: "10px 14px", fontSize: 13, fontWeight: 700, color: parseFloat(p.multiple) >= 1 ? "#10B981" : "#EF4444" }}>{p.multiple}</td>
                  <td style={{ padding: "10px 14px", fontSize: 12, fontWeight: 600, color: p.irr.startsWith("-") ? "#EF4444" : "#10B981" }}>{p.irr}</td>
                  <td style={{ padding: "10px 14px" }}>
                    {p.status === "정상"
                      ? <CheckCircle size={14} color="#10B981" />
                      : <AlertCircle size={14} color="#F59E0B" />
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Deal Pipeline */}
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid var(--border)", overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
            <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 2 }}>딜 파이프라인</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>검토 중 5건</div>
          </div>
          <div style={{ padding: "8px 0" }}>
            {DEAL_PIPELINE.map((deal, i) => (
              <div key={i} style={{ padding: "10px 20px", borderBottom: i < DEAL_PIPELINE.length - 1 ? "1px solid #F3F4F6" : "none" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 6 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 2 }}>{deal.name}</div>
                    <div style={{ fontSize: 10, color: "var(--text-muted)" }}>{deal.sector}</div>
                  </div>
                  <span style={{
                    fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20,
                    background: deal.score >= 85 ? "#DCFCE7" : deal.score >= 70 ? "#EBF2FB" : "#FEF9C3",
                    color: deal.score >= 85 ? "#059669" : deal.score >= 70 ? "var(--primary)" : "#CA8A04",
                  }}>
                    {deal.score}점
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 4, background: "#F7F8FA", color: "var(--text-muted)", fontWeight: 500 }}>
                    {deal.stage}
                  </span>
                  <span style={{ fontSize: 10, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 3 }}>
                    <Clock size={10} />{deal.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminView() {
  const quarters = ["2025 Q1", "2024 Q4", "2024 Q3", "2024 Q2"];
  return (
    <div>
      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        {[
          { label: "총 AUM", value: SUMMARY_STATS.totalAUM, sub: "29개 재원", positive: null },
          { label: "미결산 조합", value: "3개", sub: "결산 마감 D-12", positive: false },
          { label: "LP 미수신 보고서", value: "7건", sub: "이번 분기", positive: false },
          { label: "포트폴리오 이슈", value: "2건", sub: "요주의 기업", positive: false },
        ].map((item, i) => (
          <div key={i} style={{
            background: "#fff", borderRadius: 12, padding: "18px 20px",
            border: item.positive === false ? "1px solid #FECACA" : "1px solid var(--border)",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 3,
              background: item.positive === false ? "linear-gradient(90deg, #EF4444, #F87171)" : "linear-gradient(90deg, var(--primary), #3B82F6)",
            }} />
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 8, fontWeight: 500 }}>{item.label}</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: item.positive === false ? "#EF4444" : "var(--text)", marginBottom: 4 }}>{item.value}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{item.sub}</div>
          </div>
        ))}
      </div>

      {/* Fund Performance Table */}
      <div style={{ background: "#fff", borderRadius: 12, border: "1px solid var(--border)", overflow: "hidden", marginBottom: 20 }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontWeight: 700, fontSize: 13 }}>조합별 결산 현황</div>
          <div style={{ display: "flex", gap: 6 }}>
            {quarters.map((q, i) => (
              <button key={q} style={{
                padding: "4px 10px", borderRadius: 20, border: "1px solid var(--border)",
                background: i === 0 ? "var(--primary)" : "transparent",
                color: i === 0 ? "#fff" : "var(--text-muted)",
                fontSize: 11, fontWeight: 600, cursor: "pointer",
              }}>{q}</button>
            ))}
          </div>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#F7F8FA" }}>
              {["조합명", "약정금액", "NAV", "멀티플", "IRR", "결산 상태", "LP 보고"].map((h) => (
                <th key={h} style={{ padding: "8px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "var(--text-muted)", borderBottom: "1px solid var(--border)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {FUNDS.map((f, i) => (
              <tr key={f.id} style={{ borderBottom: "1px solid #F3F4F6" }}>
                <td style={{ padding: "11px 16px", fontWeight: 600, fontSize: 12 }}>{f.shortName}</td>
                <td style={{ padding: "11px 16px", fontSize: 12 }}>{f.commitment}</td>
                <td style={{ padding: "11px 16px", fontSize: 12, fontWeight: 600 }}>{f.nav}</td>
                <td style={{ padding: "11px 16px", fontSize: 13, fontWeight: 700, color: parseFloat(f.multiple) >= 1 ? "#10B981" : "#EF4444" }}>{f.multiple}</td>
                <td style={{ padding: "11px 16px", fontSize: 12, fontWeight: 600, color: f.irr.startsWith("-") ? "#EF4444" : "#10B981" }}>{f.irr}</td>
                <td style={{ padding: "11px 16px" }}>
                  <span style={{
                    fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 20,
                    background: i % 3 === 2 ? "#FEF9C3" : "#DCFCE7",
                    color: i % 3 === 2 ? "#CA8A04" : "#059669",
                  }}>{i % 3 === 2 ? "결산 진행 중" : "결산 완료"}</span>
                </td>
                <td style={{ padding: "11px 16px" }}>
                  <span style={{
                    fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 20,
                    background: i % 4 === 3 ? "#FEE2E2" : "#DCFCE7",
                    color: i % 4 === 3 ? "#DC2626" : "#059669",
                  }}>{i % 4 === 3 ? "미발송" : "발송 완료"}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Schedule Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {[
          { title: "반기 LP 보고서", deadline: "2025-02-15", status: "진행 중", color: "#F59E0B", count: "4건 미완료" },
          { title: "분기 결산", deadline: "2025-01-31", status: "D-12", color: "#EF4444", count: "3개 조합" },
          { title: "정기 감사", deadline: "2025-03-31", status: "예정", color: "#6B7280", count: "1회" },
        ].map((card, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: 12, padding: "16px 20px", border: "1px solid var(--border)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontWeight: 700, fontSize: 12 }}>{card.title}</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: card.color, padding: "2px 8px", borderRadius: 20, background: `${card.color}15` }}>{card.status}</span>
            </div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>마감: {card.deadline}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: card.color }}>{card.count}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
