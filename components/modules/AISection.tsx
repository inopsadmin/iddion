"use client";

import { motion } from "framer-motion";
import { ModuleData } from "@/lib/module";

const promptSuggestions = [
  "Show workers with expired documents",
  "Which vendors have billing mismatches",
  "Generate PF compliance report",
  "Summarise site risk by shift",
];

export default function AISection({ data }: { data: ModuleData }) {
  return (
    <section style={{ padding: "0 24px 96px", background: "#fff" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ background: "var(--tint)", borderRadius: "22px", overflow: "hidden", display: "flex", flexWrap: "wrap" }}>

          {/* Left — text */}
          <div style={{ flex: "1 1 380px", minWidth: 0, padding: "56px 48px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "16px" }}>
            <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.14em", color: "var(--primary)", marginBottom: "4px" }}>AI-POWERED INTELLIGENCE</div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              style={{ fontWeight: 500, fontSize: "clamp(28px, 3vw, 38px)", lineHeight: 1.15, letterSpacing: "-0.02em", margin: 0, color: "#141A3A" }}
            >
              AI-powered intelligence
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              style={{ fontSize: "16px", margin: 0, color: "#2B3150", lineHeight: 1.65 }}
            >
              Embedded AI surfaces exceptions, generates narratives, and recommends actions — so your teams respond faster and with greater confidence.
            </motion.p>
            {/* AI insight list */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "8px" }}>
              {data.aiInsights.map((insight: string, i: number) => (
                <motion.div
                  key={insight}
                  initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "14px", color: "#2B3150", lineHeight: 1.6 }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "20px", height: "20px", borderRadius: "50%", background: "var(--primary-soft)", color: "var(--primary)", fontSize: "11px", fontWeight: 700, flexShrink: 0, marginTop: "1px" }}>✦</span>
                  {insight}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — prompt card */}
          <div style={{ flex: "1.3 1 480px", minWidth: 0, background: "var(--yellow)", padding: "48px 40px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <motion.div
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ background: "#fff", borderRadius: "14px", boxShadow: "0 18px 40px rgba(20,26,58,0.16)", padding: "24px", width: "100%", maxWidth: "420px" }}
            >
              <div style={{ fontWeight: 700, fontSize: "15px", marginBottom: "16px", color: "#141A3A" }}>Ask the platform</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {promptSuggestions.map((prompt, i) => (
                  <motion.div
                    key={prompt}
                    initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", border: "1px dashed #EBEEF4", borderRadius: "10px", padding: "12px 14px", fontSize: "13px", color: "#2B3150", cursor: "pointer", background: "#fff" }}
                  >
                    <span>&ldquo;{prompt}&rdquo;</span>
                    <span style={{ color: "var(--primary)", flexShrink: 0, fontWeight: 600 }}>→</span>
                  </motion.div>
                ))}
              </div>
              <div style={{ marginTop: "16px", background: "var(--primary)", color: "#fff", textAlign: "center", padding: "10px", borderRadius: "10px", fontWeight: 600, fontSize: "13px" }}>
                AI-generated insights · Always on
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
