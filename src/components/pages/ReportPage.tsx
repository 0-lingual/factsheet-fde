"use client";

import { useState } from "react";
import { ChevronDown, FileText, Zap, Copy, Download } from "lucide-react";
import { REPORT_TEMPLATES, PORTFOLIOS, FUNDS } from "@/lib/mockData";

const SHORTCUTS = [
  "브이에스 경기혁신투자조합 2호 실적 위주로 요약해줘",
  "(주)컨티뉴 4분기 주요 성과 및 2025년 전망 작성해줘",
  "전체 포트폴리오 회수 현황 분석해줘",
  "IRR 기준 상위 3개 기업 비교 분석해줘",
];

const REPORT_RESULT = `# LP 반기 보고서 — 브이에스 경기혁신투자조합 2호

**보고 기준일:** 2024년 12월 31일
**작성 기관:** 벤처스퀘어
**보고 대상:** 경기도경제과학진흥원 등 출자자 일동

---

## 1. 조합 운용 현황 요약

| 구분 | 내용 |
|------|------|
| 조합 명칭 | 브이에스 경기혁신투자조합 2호 |
| 약정 총액 | 67.4억원 |
| 납입 총액 | 67.4억원 (납입률 100%) |
| 현재 평가 NAV | 54.1억원 |
| 현재 멀티플 | 0.8x |
| 투자 기업 수 | 8개사 |

---

## 2. 포트폴리오 운용 현황

금번 반기 기간 동안 조합 내 투자 기업 8개사의 운용 현황은 아래와 같습니다.

### 지놈앤컴퍼니 — 바이오/헬스케어
- **투자금액:** 8.0억원 (2021.07)
- **현재평가:** 6.1억원 (MOIC 0.76x)
- **매출 현황:** 2024년 4분기 매출 3.2억원, 전년 동기 대비 -8% 감소
- **운용 의견:** 주요 임상시험 지연에 따른 수익 인식 지연. 파이프라인 가치 유지 중이나 단기 현금 소진 가속화에 따른 브리지 라운드 검토 예정.

---

## 3. 조합원 배분 금액 변동 사유

**전기 대비 NAV 감소 주요 원인:**

1. **지놈앤컴퍼니 평가손 반영** — 임상 지연 및 경쟁사 신약 출시로 인한 공정가치 하향 조정 (△2.8억원)
2. **운용 보수 차감** — 반기 운용 보수 0.7억원 정산 반영
3. **환율 효과** — 달러 자산 포함 기업 환산 손익 △0.3억원

**긍정적 요인:**
- 포트폴리오 내 3개사 추가 투자 유치 완료 (업콘, 모아키즈, 에이치이엠)
- 1개사 후속 라운드 협상 진행 중 (기업가치 Up-round 예상)

---

## 4. 회수 실적 분석

금번 반기 중 일부 회수 실적은 다음과 같습니다.

| 기업명 | 회수 방법 | 회수 금액 | 배분 배율 |
|--------|-----------|-----------|-----------|
| (주)에이치이엠 | 구주 매각 | 1.2억원 | 1.5x |
| 모아키즈 | 배당 | 0.3억원 | — |

**총 회수금액:** 1.5억원 / **누적 배분 배율:** 0.02x

---

## 5. 향후 운용 방향

- 2025년 상반기 내 **2개사 후속 투자 검토** 예정 (딜 파이프라인 관리 중)
- **지놈앤컴퍼니** 임상 3상 결과 발표(2025년 3월 예정) 후 Re-valuation 진행
- 조합 만기(2026.12) 대비 출구 전략 구체화 착수

---

*본 보고서는 팩트시트 MCP 시스템을 통해 실시간 데이터를 기반으로 자동 생성되었습니다.*
*최종 확인: 김현진 수석심사역 · 벤처스퀘어 투자운용부*`;

export default function ReportPage() {
  const [selectedTemplate, setSelectedTemplate] = useState(REPORT_TEMPLATES[0]);
  const [templateOpen, setTemplateOpen] = useState(false);
  const [selectedPortfolio, setSelectedPortfolio] = useState(PORTFOLIOS[0]);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);

  const handleGenerate = () => {
    if (loading || reportGenerated) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setReportGenerated(true);
    }, 1400);
  };

  const handleShortcut = (text: string) => {
    setPrompt(text);
    setReportGenerated(false);
  };

  return (
    <div className="animate-fade-in" style={{ padding: "32px 36px", height: "calc(100vh - 0px)", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: "var(--text)", marginBottom: 4 }}>보고서 작성</div>
        <div style={{ fontSize: 13, color: "var(--text-muted)" }}>팩트시트 MCP 연동 · AI 기반 보고서 자동 생성</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "280px 1fr 1fr", gap: 20, flex: 1, minHeight: 0 }}>
        {/* Left: Template & Data Selector */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Template Dropdown */}
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid var(--border)", padding: 16 }}>
            <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 10, color: "var(--text)" }}>보고서 템플릿</div>
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setTemplateOpen(!templateOpen)}
                style={{
                  width: "100%", padding: "9px 12px", borderRadius: 8,
                  border: "1px solid var(--border)", background: "#F7F8FA",
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  cursor: "pointer", fontSize: 12, fontWeight: 600, color: "var(--text)",
                  letterSpacing: "-0.02em",
                }}
              >
                <span>{selectedTemplate.name}</span>
                <ChevronDown size={14} color="var(--text-muted)" />
              </button>
              {templateOpen && (
                <div style={{
                  position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0,
                  background: "#fff", border: "1px solid var(--border)", borderRadius: 10,
                  boxShadow: "0 8px 24px rgba(0,0,0,0.1)", zIndex: 50, overflow: "hidden",
                }}>
                  {REPORT_TEMPLATES.map((t) => (
                    <button key={t.id}
                      onClick={() => { setSelectedTemplate(t); setTemplateOpen(false); setReportGenerated(false); }}
                      style={{
                        width: "100%", padding: "10px 14px", textAlign: "left",
                        background: t.id === selectedTemplate.id ? "#EBF2FB" : "transparent",
                        border: "none", cursor: "pointer", fontSize: 12,
                        fontWeight: t.id === selectedTemplate.id ? 600 : 400,
                        color: t.id === selectedTemplate.id ? "var(--primary)" : "var(--text)",
                        letterSpacing: "-0.02em",
                      }}>
                      <div>{t.name}</div>
                      <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 2 }}>{t.description}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Portfolio Data Mapping */}
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid var(--border)", padding: 16, flex: 1, overflow: "auto" }}>
            <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 10, color: "var(--text)", display: "flex", alignItems: "center", gap: 6 }}>
              <Zap size={12} color="var(--primary)" />
              자동 매핑 데이터
            </div>
            {PORTFOLIOS.map((p) => (
              <button key={p.id}
                onClick={() => { setSelectedPortfolio(p); setReportGenerated(false); }}
                style={{
                  width: "100%", padding: "10px 10px", borderRadius: 8, marginBottom: 4,
                  border: `1px solid ${selectedPortfolio.id === p.id ? "var(--primary)" : "var(--border)"}`,
                  background: selectedPortfolio.id === p.id ? "#EBF2FB" : "transparent",
                  cursor: "pointer", textAlign: "left",
                }}
              >
                <div style={{ fontWeight: 600, fontSize: 11, color: selectedPortfolio.id === p.id ? "var(--primary)" : "var(--text)", marginBottom: 3 }}>{p.name}</div>
                <div style={{ fontSize: 10, color: "#9CA3AF" }}>{p.fundName} · {p.stage}</div>
                <div style={{ display: "flex", gap: 6, marginTop: 5 }}>
                  {[
                    { label: "매출", value: p.q4_2024.revenue },
                    { label: "성장", value: p.q4_2024.growth },
                    { label: "MOIC", value: p.multiple },
                  ].map(({ label, value }) => (
                    <div key={label} style={{
                      flex: 1, textAlign: "center", padding: "3px 0", borderRadius: 4,
                      background: "#F7F8FA", fontSize: 10,
                    }}>
                      <div style={{ color: "#9CA3AF" }}>{label}</div>
                      <div style={{ fontWeight: 700, color: value.startsWith("+") || parseFloat(value) > 1 ? "#10B981" : value.startsWith("-") ? "#EF4444" : "var(--text)" }}>{value}</div>
                    </div>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Center: Prompt Input */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Shortcut Tags */}
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid var(--border)", padding: 16 }}>
            <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 10, color: "var(--text)" }}>빠른 프롬프트</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {SHORTCUTS.map((s, i) => (
                <button key={i} onClick={() => handleShortcut(s)}
                  style={{
                    padding: "8px 12px", borderRadius: 8, border: "1px solid #BFDBFE",
                    background: "#EBF2FB", color: "var(--primary)", fontSize: 11, fontWeight: 500,
                    cursor: "pointer", textAlign: "left", lineHeight: 1.5, letterSpacing: "-0.02em",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#DBEAFE"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "#EBF2FB"; }}
                >
                  ✨ {s}
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Textarea */}
          <div style={{ background: "#fff", borderRadius: 12, border: "1px solid var(--border)", padding: 16, flex: 1, display: "flex", flexDirection: "column" }}>
            <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 10, color: "var(--text)" }}>AI 프롬프트 입력</div>
            <textarea
              value={prompt}
              onChange={(e) => { setPrompt(e.target.value); setReportGenerated(false); }}
              placeholder={`선택 템플릿: ${selectedTemplate.name}\n선택 기업: ${selectedPortfolio.name}\n\n작성할 내용을 입력하거나 위 빠른 프롬프트를 클릭하세요.`}
              style={{
                flex: 1, width: "100%", resize: "none", border: "1px solid var(--border)",
                borderRadius: 8, padding: 12, fontSize: 12, fontFamily: "inherit",
                color: "var(--text)", background: "#FAFAFA", outline: "none",
                lineHeight: 1.7, letterSpacing: "-0.02em",
                minHeight: 160,
              }}
            />
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
              <span style={{ fontSize: 11, color: "#9CA3AF" }}>
                {selectedPortfolio.name} 데이터 자동 연동 중
              </span>
              <button onClick={handleGenerate}
                style={{
                  padding: "10px 24px", borderRadius: 8, border: "none",
                  background: reportGenerated ? "#10B981" : "var(--primary)",
                  color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 8, letterSpacing: "-0.02em",
                  transition: "background 0.2s",
                }}
              >
                <FileText size={14} />
                {reportGenerated ? "생성 완료" : loading ? "생성 중..." : "보고서 생성"}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Live Preview */}
        <div style={{ background: "#fff", borderRadius: 12, border: "1px solid var(--border)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 13 }}>AI 보고서 미리보기</div>
            {reportGenerated && (
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ padding: "5px 10px", borderRadius: 6, border: "1px solid var(--border)", background: "transparent", fontSize: 11, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                  <Copy size={11} />복사
                </button>
                <button style={{ padding: "5px 10px", borderRadius: 6, border: "none", background: "var(--primary)", color: "#fff", fontSize: 11, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontWeight: 600 }}>
                  <Download size={11} />내보내기
                </button>
              </div>
            )}
          </div>

          <div style={{ flex: 1, overflow: "auto", padding: 20 }}>
            {!loading && !reportGenerated && (
              <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: "#EBF2FB", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <FileText size={24} color="var(--primary)" />
                </div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", textAlign: "center" }}>
                  프롬프트를 입력하고<br />보고서 생성 버튼을 클릭하세요
                </div>
              </div>
            )}

            {loading && (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }} className="animate-fade-in">
                {[1, 0.7, 0.9, 0.5, 0.8, 0.6].map((w, i) => (
                  <div key={i} className="skeleton" style={{ height: 16, width: `${w * 100}%` }} />
                ))}
                <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 8 }}>
                  {[0.9, 0.75, 0.85, 0.6].map((w, i) => (
                    <div key={i} className="skeleton" style={{ height: 14, width: `${w * 100}%` }} />
                  ))}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[0.95, 0.7, 0.8, 0.55, 0.9].map((w, i) => (
                    <div key={i} className="skeleton" style={{ height: 14, width: `${w * 100}%` }} />
                  ))}
                </div>
              </div>
            )}

            {reportGenerated && (
              <div className="animate-fade-in" style={{ fontSize: 12, lineHeight: 1.8, color: "var(--text)" }}>
                <MarkdownRenderer content={REPORT_RESULT} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function MarkdownRenderer({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <div>
      {lines.map((line, i) => {
        if (line.startsWith("# ")) {
          return <h1 key={i} style={{ fontSize: 16, fontWeight: 800, color: "var(--text)", marginBottom: 8, marginTop: 16, paddingBottom: 8, borderBottom: "2px solid var(--primary)" }}>{line.slice(2)}</h1>;
        }
        if (line.startsWith("## ")) {
          return <h2 key={i} style={{ fontSize: 13, fontWeight: 700, color: "var(--primary)", marginBottom: 6, marginTop: 16 }}>{line.slice(3)}</h2>;
        }
        if (line.startsWith("### ")) {
          return <h3 key={i} style={{ fontSize: 12, fontWeight: 700, color: "var(--text)", marginBottom: 4, marginTop: 10 }}>{line.slice(4)}</h3>;
        }
        if (line.startsWith("| ")) {
          const cells = line.split("|").filter((c) => c.trim() !== "");
          return (
            <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>
              {cells.map((c, j) => (
                <td key={j} style={{ padding: "5px 10px", fontSize: 11, borderRight: "1px solid var(--border)" }}>{c.trim()}</td>
              ))}
            </tr>
          );
        }
        if (line.startsWith("|---")) return null;
        if (line.startsWith("- ")) {
          return <li key={i} style={{ marginLeft: 16, marginBottom: 2, fontSize: 12, lineHeight: 1.7 }}>{renderInline(line.slice(2))}</li>;
        }
        if (line.startsWith("**") && line.endsWith("**")) {
          return <div key={i} style={{ fontWeight: 700, marginBottom: 4 }}>{line.slice(2, -2)}</div>;
        }
        if (line === "---") {
          return <hr key={i} style={{ border: "none", borderTop: "1px solid var(--border)", margin: "14px 0" }} />;
        }
        if (line.trim() === "") return <div key={i} style={{ height: 6 }} />;
        return <p key={i} style={{ fontSize: 12, marginBottom: 4, lineHeight: 1.8 }}>{renderInline(line)}</p>;
      })}
    </div>
  );
}

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}
