"use client";

import { useState } from "react";
import { Upload, FileText, BarChart2, Zap, CheckCircle } from "lucide-react";
import { PORTFOLIOS } from "@/lib/mockData";

const COMPARABLE_COMPANIES = PORTFOLIOS.filter(p =>
  ["(주)피처링", "(주)다겸", "(주)컨티뉴", "(주)링크솔루션"].includes(p.name)
);

const INVESTMENT_REPORT = `# 투자심사보고서 (초안)

**검토 기업:** 이커머스 AI 솔루션 스타트업 (가칭)
**작성일:** ${new Date().toLocaleDateString("ko-KR")}
**작성:** 김현진 수석심사역 (팩트시트 MCP AI 초안 보조)
**상태:** 초안 — 내부 검토 전

---

## 1. 시장 동향 및 경쟁사 비교

### 1.1 이커머스 AI 솔루션 시장 개요

국내 이커머스 시장은 2024년 기준 약 230조원 규모로, 이 중 AI 기반 개인화·추천·자동화 솔루션의 침투율은 약 12%로 추산됩니다. 연간 35% 내외의 성장세가 예상되며, 특히 중소 셀러 대상 SaaS 형태의 서비스 수요가 빠르게 증가하고 있습니다.

**주요 트렌드:**
- 생성형 AI를 활용한 상품 설명/이미지 자동화 수요 급증
- D2C 브랜드의 데이터 기반 마케팅 자동화 도입 가속
- 카카오, 네이버 등 플랫폼사의 AI 솔루션 파트너십 확대

### 1.2 팩트시트 기존 포트폴리오 비교 분석

*아래는 팩트시트 MCP 포트폴리오 Tool 기반 동종 업계 기존 투자 현황입니다.*

| 구분 | (주)피처링 | (주)다겸 | (주)컨티뉴 |
|------|-----------|---------|-----------|
| 섹터 | AI/커머스 솔루션 | 이커머스/리테일테크 | 이커머스 SaaS |
| 투자 시점 | 2021.11 | 2022.09 | 2022.03 |
| 투자금액 | 6.0억원 | 4.5억원 | 5.0억원 |
| 현재 MOIC | **2.57x** | 1.62x | 1.84x |
| 현재 IRR | **51.2%** | 31.4% | 38.2% |
| 2024 Q4 매출 성장 | **+68%** | +47% | +24% |

**시사점:** 동종 섹터 기존 포트폴리오 평균 MOIC 2.01x, 평균 IRR 40.3%로, 해당 섹터는 당사 포트폴리오 내 최상위 성과 구간에 해당합니다.

---

## 2. 팩트시트 데이터 기반 투자 매력도 분석

### 2.1 Valuation 검토

본 기업의 Pre-money Valuation은 150억원 수준으로, 동종 Peer 그룹 대비 매출 배수(Revenue Multiple) 기준 약 8.3x에 해당합니다.

- **벤치마크 비교:** (주)피처링 투자 당시 Revenue Multiple 7.2x → 현재 암묵적 배수 18.5x로 상승
- **(주)다겸:** 투자 당시 Revenue Multiple 9.1x → 현재 14.7x
- **종합 판단:** 현재 밸류에이션은 Peer 투자 시점 대비 다소 높은 수준이나, AI 적용으로 인한 마진 개선 스토리를 감안 시 Acceptable 범위로 판단

### 2.2 리스크 요인

1. **시장 경쟁 심화:** 카카오, 네이버, NHN커머스 등 대형 플레이어의 자체 AI 솔루션 개발 가속
2. **고객 집중도:** 상위 3개 고객사 매출 비중 62% → 고객 이탈 리스크 존재
3. **LTV/CAC 비율:** 현재 LTV/CAC 3.2x, 업계 평균 5x 대비 낮은 수준

### 2.3 긍정 요인

1. **특허 기술 보유:** AI 추천 엔진 관련 특허 3건 등록 완료
2. **파트너십:** 국내 3위 이커머스 플랫폼 독점 공급 MOU 체결
3. **팀 역량:** 창업팀 전원 카카오/쿠팡 출신, 도메인 전문성 최상위

---

## 3. 투자 조건 및 의견

| 항목 | 내용 |
|------|------|
| 투자 검토 금액 | 5.0억원 (Pre-A 라운드 참여) |
| 목표 지분율 | 3.2% |
| 투자 수단 | 보통주 (전환 우선주 협의 가능) |
| 예상 투자 조합 | 초기전문 3호 또는 창업초기 5호 |
| Target Exit | 2027~2028년 M&A 또는 IPO |
| Target MOIC | 3.0x 이상 |

**심사역 의견:** 동종 섹터 포트폴리오 성과가 우수한 점, 시장 성장세가 견고한 점을 감안하여 긍정적 투자 검토를 권장함. 단, 고객 집중도 해소 계획 및 CAC 개선 로드맵 제출을 투자 전 선행 조건으로 요구할 것을 건의함.

---

*본 초안은 팩트시트 MCP 시스템이 기존 포트폴리오 데이터를 기반으로 자동 생성한 초안입니다. 최종 투심보고서는 심사역 검토 및 수정 후 제출됩니다.*`;

export default function InvestmentPage() {
  const [fileUploaded, setFileUploaded] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    simulateUpload();
  };

  const handleClick = () => {
    if (!fileUploaded) simulateUpload();
  };

  const simulateUpload = () => {
    setFileUploaded(true);
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalyzed(true);
    }, 1800);
  };

  const handleGenerate = () => {
    if (generating || reportGenerated) return;
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setReportGenerated(true);
    }, 2000);
  };

  return (
    <div className="animate-fade-in" style={{ padding: "32px 36px", display: "flex", flexDirection: "column", minHeight: "calc(100vh - 0px)" }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: "var(--text)", marginBottom: 4 }}>투심보고서 작성</div>
        <div style={{ fontSize: 13, color: "var(--text-muted)" }}>MCP 포트폴리오 Tool 연동 · 동종 업계 자동 분석 · AI 초안 생성</div>
      </div>

      {/* Drop Zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={handleClick}
        style={{
          border: `2px dashed ${dragging ? "var(--primary)" : fileUploaded ? "#10B981" : "#D1D5DB"}`,
          borderRadius: 12, padding: "20px 24px", marginBottom: 24,
          background: dragging ? "#EBF2FB" : fileUploaded ? "#F0FAF5" : "#F9FAFB",
          cursor: fileUploaded ? "default" : "pointer",
          transition: "all 0.2s",
          display: "flex", alignItems: "center", gap: 16,
        }}
      >
        {fileUploaded ? (
          <>
            <div style={{
              width: 42, height: 42, borderRadius: 10, background: "#DCFCE7",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <FileText size={20} color="#10B981" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 13, color: "var(--text)" }}>
                이커머스 AI 솔루션 스타트업 IR_Draft.pdf
              </div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>
                32페이지 · 4.2MB · {analyzing ? "분석 중..." : analyzed ? "분석 완료 — 동종 업계 매핑 완료" : "업로드 완료"}
              </div>
            </div>
            {analyzing && (
              <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#F59E0B", fontSize: 12, fontWeight: 600 }}>
                <div style={{ width: 14, height: 14, borderRadius: "50%", border: "2px solid #F59E0B", borderTopColor: "transparent" }}
                  className="animate-spin-slow" />
                MCP 분석 중
              </div>
            )}
            {analyzed && (
              <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#10B981", fontSize: 12, fontWeight: 600 }}>
                <CheckCircle size={14} />
                분석 완료
              </div>
            )}
          </>
        ) : (
          <>
            <div style={{
              width: 42, height: 42, borderRadius: 10, background: "#EBF2FB",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <Upload size={20} color="var(--primary)" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, color: "var(--text)", marginBottom: 2 }}>
                IR 자료 업로드
              </div>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                PDF, PPTX, DOCX 파일을 드래그하거나 클릭하여 업로드하세요
              </div>
            </div>
            <div style={{ marginLeft: "auto", padding: "8px 16px", borderRadius: 8, background: "var(--primary)", color: "#fff", fontSize: 12, fontWeight: 600 }}>
              파일 선택
            </div>
          </>
        )}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, flex: 1 }}>
        {/* Left: MCP Comparable Analysis */}
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid var(--border)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <div style={{
            padding: "14px 20px", borderBottom: "1px solid var(--border)",
            background: analyzed ? "linear-gradient(135deg, #EBF2FB, #F0F9FF)" : "#fff",
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                <BarChart2 size={14} color="var(--primary)" />
                MCP 동종 업계 분석
              </div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 1 }}>
                {analyzed ? "이커머스/AI 섹터 기존 포트폴리오 자동 매핑" : "IR 자료 업로드 후 자동 분석됩니다"}
              </div>
            </div>
            {analyzed && (
              <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "#DCFCE7", color: "#059669", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10B981", display: "inline-block" }} className="animate-pulse-dot" />
                실시간 연동
              </span>
            )}
          </div>

          <div style={{ flex: 1, overflow: "auto", padding: 20 }}>
            {!analyzed && (
              <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
                <Zap size={32} color="#D1D5DB" />
                <div style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center" }}>
                  파일 업로드 시<br />동종 업계 자동 분석이 시작됩니다
                </div>
              </div>
            )}

            {analyzing && (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[0.9, 0.7, 0.85, 0.6, 0.8].map((w, i) => (
                  <div key={i} className="skeleton" style={{ height: 40, width: `${w * 100}%`, borderRadius: 8 }} />
                ))}
              </div>
            )}

            {analyzed && (
              <div className="animate-fade-in">
                {/* MCP Tool Indicator */}
                <div style={{ marginBottom: 16, padding: "10px 12px", borderRadius: 8, background: "#EBF2FB", border: "1px solid #BFDBFE", display: "flex", alignItems: "center", gap: 8 }}>
                  <Zap size={12} color="var(--primary)" />
                  <span style={{ fontSize: 11, color: "var(--primary)", fontWeight: 600 }}>
                    get_portfolio_list · get_financial_data · get_valuation_comp — 자동 실행 완료
                  </span>
                </div>

                {/* Comparable Table */}
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                  Comparable Transactions
                </div>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                    <thead>
                      <tr style={{ background: "#F7F8FA" }}>
                        {["기업", "섹터", "투자 시기", "투자금액", "현재 평가", "MOIC", "IRR", "최근 매출 성장"].map((h) => (
                          <th key={h} style={{ padding: "7px 10px", textAlign: "left", fontWeight: 600, color: "var(--text-muted)", borderBottom: "1px solid var(--border)", whiteSpace: "nowrap" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARABLE_COMPANIES.map((p) => (
                        <tr key={p.id} style={{ borderBottom: "1px solid #F3F4F6" }}>
                          <td style={{ padding: "9px 10px", fontWeight: 700 }}>{p.name}</td>
                          <td style={{ padding: "9px 10px", color: "var(--text-muted)", whiteSpace: "nowrap" }}>{p.sector}</td>
                          <td style={{ padding: "9px 10px", whiteSpace: "nowrap" }}>{p.investDate}</td>
                          <td style={{ padding: "9px 10px" }}>{p.investAmount}</td>
                          <td style={{ padding: "9px 10px", fontWeight: 600 }}>{p.currentVal}</td>
                          <td style={{ padding: "9px 10px", fontWeight: 800, color: parseFloat(p.multiple) >= 2 ? "#10B981" : parseFloat(p.multiple) >= 1 ? "#059669" : "#EF4444" }}>{p.multiple}</td>
                          <td style={{ padding: "9px 10px", fontWeight: 700, color: p.irr.startsWith("-") ? "#EF4444" : "#10B981" }}>{p.irr}</td>
                          <td style={{ padding: "9px 10px", fontWeight: 700, color: p.q4_2024.growth.startsWith("+") ? "#10B981" : "#EF4444" }}>{p.q4_2024.growth}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Summary Stats */}
                <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                  {[
                    { label: "Peer 평균 MOIC", value: "2.01x", positive: true },
                    { label: "Peer 평균 IRR", value: "40.3%", positive: true },
                    { label: "평균 매출 성장", value: "+42%", positive: true },
                  ].map((s, i) => (
                    <div key={i} style={{ textAlign: "center", padding: "10px", borderRadius: 8, background: "#F0FAF5", border: "1px solid #D1FAE5" }}>
                      <div style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 3 }}>{s.label}</div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: "#10B981" }}>{s.value}</div>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 14, padding: "10px 14px", borderRadius: 8, background: "#FEFCE8", border: "1px solid #FDE68A" }}>
                  <div style={{ fontWeight: 700, fontSize: 11, color: "#92400E", marginBottom: 4 }}>⚡ AI 분석 코멘트</div>
                  <div style={{ fontSize: 11, color: "#78350F", lineHeight: 1.7 }}>
                    이커머스 AI 섹터는 당사 포트폴리오 내 최고 성과 구간(평균 MOIC 2.01x)에 해당합니다.
                    특히 (주)피처링 사례는 유사 AI 솔루션 기업으로 투자 후 2.57x를 달성하여 강력한 참조점이 됩니다.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Report Generation */}
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid var(--border)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                <FileText size={14} color="var(--primary)" />
                투자심사보고서 초안 생성
              </div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 1 }}>AI 기반 초안 · 팩트시트 MCP 데이터 연동</div>
            </div>
            {analyzed && !reportGenerated && (
              <button onClick={handleGenerate}
                style={{
                  padding: "8px 16px", borderRadius: 8, border: "none",
                  background: generating ? "#6B7280" : "var(--primary)", color: "#fff",
                  fontWeight: 700, fontSize: 12, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 6, letterSpacing: "-0.02em",
                }}>
                {generating ? (
                  <><div style={{ width: 12, height: 12, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff" }} className="animate-spin-slow" />생성 중...</>
                ) : (
                  <><Zap size={13} />투자심사보고서 초안 생성</>
                )}
              </button>
            )}
            {reportGenerated && (
              <span style={{ fontSize: 11, padding: "4px 10px", borderRadius: 20, background: "#DCFCE7", color: "#059669", fontWeight: 600 }}>
                ✓ 초안 완성
              </span>
            )}
          </div>

          <div style={{ flex: 1, overflow: "auto", padding: 20 }}>
            {!analyzed && (
              <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
                <FileText size={32} color="#D1D5DB" />
                <div style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center" }}>
                  좌측 분석 완료 후<br />초안 생성 버튼이 활성화됩니다
                </div>
              </div>
            )}

            {analyzed && !generating && !reportGenerated && (
              <div className="animate-fade-in" style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: "#EBF2FB", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <FileText size={28} color="var(--primary)" />
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6 }}>분석 완료</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", lineHeight: 1.7 }}>
                    동종 업계 3개사 비교 분석 완료<br />
                    투심보고서 초안 생성을 시작하세요
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, width: "100%", maxWidth: 300 }}>
                  {["1. 시장 동향 및 경쟁사 비교", "2. 팩트시트 데이터 기반 투자 매력도 분석", "3. Valuation 및 리스크 요인 분석", "4. 투자 조건 및 의견"].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 8, background: "#F7F8FA", fontSize: 11, color: "var(--text-muted)" }}>
                      <span style={{ width: 18, height: 18, borderRadius: "50%", background: "#EBF2FB", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--primary)", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
                      {item}
                    </div>
                  ))}
                </div>
                <button onClick={handleGenerate}
                  style={{
                    padding: "12px 32px", borderRadius: 10, border: "none",
                    background: "var(--primary)", color: "#fff",
                    fontWeight: 700, fontSize: 13, cursor: "pointer",
                    display: "flex", alignItems: "center", gap: 8, letterSpacing: "-0.02em",
                  }}>
                  <Zap size={15} />투자심사보고서 초안 생성
                </button>
              </div>
            )}

            {generating && (
              <div className="animate-fade-in">
                <div style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 8, color: "var(--primary)", fontWeight: 600, fontSize: 12 }}>
                  <div style={{ width: 14, height: 14, borderRadius: "50%", border: "2px solid #BFDBFE", borderTopColor: "var(--primary)" }} className="animate-spin-slow" />
                  AI가 보고서를 작성하고 있습니다...
                </div>
                {[1, 0.8, 0.9, 0.6, 0.85, 0.7, 0.75, 0.55, 0.9, 0.65].map((w, i) => (
                  <div key={i} className="skeleton" style={{ height: 14, width: `${w * 100}%`, marginBottom: 10 }} />
                ))}
              </div>
            )}

            {reportGenerated && (
              <div className="animate-fade-in" style={{ fontSize: 12, lineHeight: 1.8, color: "var(--text)" }}>
                <ReportMarkdown content={INVESTMENT_REPORT} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportMarkdown({ content }: { content: string }) {
  const lines = content.split("\n");
  const inTable: boolean = false;

  return (
    <div>
      {lines.map((line, i) => {
        if (line.startsWith("# ")) return (
          <h1 key={i} style={{ fontSize: 15, fontWeight: 800, color: "var(--text)", marginBottom: 8, marginTop: 4, paddingBottom: 8, borderBottom: "2px solid var(--primary)" }}>{line.slice(2)}</h1>
        );
        if (line.startsWith("## ")) return (
          <h2 key={i} style={{ fontSize: 13, fontWeight: 700, color: "var(--primary)", marginBottom: 6, marginTop: 16 }}>{line.slice(3)}</h2>
        );
        if (line.startsWith("### ")) return (
          <h3 key={i} style={{ fontSize: 12, fontWeight: 700, color: "var(--text)", marginBottom: 4, marginTop: 10 }}>{line.slice(4)}</h3>
        );
        if (line.startsWith("| ") && !line.startsWith("|---")) {
          const cells = line.split("|").filter(c => c.trim() !== "");
          const isHeader = i > 0 && lines[i + 1]?.startsWith("|---");
          return (
            <tr key={i} style={{ background: isHeader ? "#F7F8FA" : undefined, borderBottom: "1px solid var(--border)" }}>
              {cells.map((c, j) => isHeader
                ? <th key={j} style={{ padding: "5px 10px", fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textAlign: "left", borderRight: "1px solid var(--border)" }}>{c.trim()}</th>
                : <td key={j} style={{ padding: "5px 10px", fontSize: 11, borderRight: "1px solid var(--border)" }}>{renderInline2(c.trim())}</td>
              )}
            </tr>
          );
        }
        if (line.startsWith("|---")) return null;
        if (line.startsWith("- ")) return (
          <li key={i} style={{ marginLeft: 16, marginBottom: 3, fontSize: 11, lineHeight: 1.7 }}>{renderInline2(line.slice(2))}</li>
        );
        if (line === "---") return <hr key={i} style={{ border: "none", borderTop: "1px solid var(--border)", margin: "12px 0" }} />;
        if (line.trim() === "") return <div key={i} style={{ height: 5 }} />;
        if (line.startsWith("**") && line.endsWith("**")) return (
          <div key={i} style={{ fontWeight: 700, fontSize: 12, marginBottom: 4 }}>{line.slice(2, -2)}</div>
        );
        return <p key={i} style={{ fontSize: 11, marginBottom: 4, lineHeight: 1.8 }}>{renderInline2(line)}</p>;
      })}
    </div>
  );
}

function renderInline2(text: string): React.ReactNode {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}
