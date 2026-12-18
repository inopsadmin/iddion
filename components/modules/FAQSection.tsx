"use client";

import { useState } from "react";
import { ModuleData } from "@/lib/module";

export default function FAQSection({ data }: { data: ModuleData }) {
  const [showAll, setShowAll] = useState(false);
  const INITIAL_COUNT = 8;
  const faqItems = data.faq || [];
  if (!faqItems.length) return null;

  return (
    <section style={{ padding: "0 0 96px", background: "#fff" }}>
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 24px" }}>
        <h2 style={{ fontWeight: 500, fontSize: "clamp(30px, 3.6vw, 44px)", lineHeight: 1.15, letterSpacing: "-0.02em", color: "#141A3A", margin: "0 0 12px", textAlign: "center" }}>
          Frequently asked questions
        </h2>
        <p style={{ textAlign: "center", margin: "0 0 40px", color: "#4B5368", fontSize: "16px" }}>
          Common questions about {data.badge} and how it fits your operations.
        </p>

        <dl style={{ margin: 0, padding: 0 }}>
          {faqItems.map((item, i) => (
            <details
              key={item.question}
              style={{ display: !showAll && i >= INITIAL_COUNT ? "none" : "block", borderBottom: "1px solid #EBEEF4" }}
            >
              <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "18px 0", cursor: "pointer", listStyle: "none", gap: "16px" }}>
                <span style={{ fontWeight: 600, fontSize: "15px", color: "#141A3A", lineHeight: 1.5 }}>{item.question}</span>
                <span style={{ color: "#4B5368", fontSize: "20px", lineHeight: 1, flexShrink: 0, marginTop: "1px", fontWeight: 300 }}>+</span>
              </summary>
              <dd style={{ fontSize: "15px", color: "#4B5368", lineHeight: 1.7, padding: "0 0 18px", margin: 0 }}>
                {item.answer}
              </dd>
            </details>
          ))}
        </dl>

        {faqItems.length > INITIAL_COUNT && (
          <div style={{ marginTop: "24px", paddingTop: "16px", borderTop: "1px solid #EBEEF4" }}>
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              style={{ background: "none", border: "none", color: "var(--primary)", fontSize: "14px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", padding: 0 }}
            >
              {showAll ? "Show less" : "More questions"}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                {showAll
                  ? <path d="M18 15l-6-6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  : <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />}
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
