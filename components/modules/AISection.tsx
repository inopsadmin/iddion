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
    <section style={{ padding: "72px 0", background: "#fff", borderTop: "1px solid #EBEEF4" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", marginBottom: "48px" }}>
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              style={{ fontWeight: 600, fontSize: "clamp(28px, 3vw, 40px)", letterSpacing: "-0.02em", margin: 0, color: "#141A3A" }}
            >
              AI-powered intelligence
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              style={{ fontSize: "16px", color: "#4B5368", marginTop: "10px", maxWidth: "560px", lineHeight: 1.65 }}
            >
              Embedded AI surfaces exceptions, generates narratives, and recommends actions — so your teams respond faster and with greater confidence.
            </motion.p>
          </div>
          <motion.span
            initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--primary)", background: "var(--primary-soft)", borderRadius: "999px", padding: "5px 14px" }}
          >
            Intelligent automation
          </motion.span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>

          {/* AI insights */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ background: "#fff", border: "1px solid #EBEEF4", borderRadius: "14px", padding: "28px", boxShadow: "0 2px 12px rgba(20,26,58,0.05)" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
              <span style={{ background: "var(--primary-soft)", borderRadius: "8px", padding: "6px 8px", fontSize: "14px", color: "var(--primary)" }}>✦</span>
              <div style={{ fontWeight: 600, fontSize: "16px", color: "#141A3A" }}>AI-generated insights</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {data.aiInsights.map((insight: string, i: number) => (
                <motion.div
                  key={insight}
                  initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: 0.25 + i * 0.1 }}
                  style={{ background: "var(--tint)", border: "1px solid #EBEEF4", borderRadius: "10px", padding: "12px 14px", fontSize: "14px", color: "#2B3150", lineHeight: 1.6 }}
                >
                  {insight}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Ask the platform */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ background: "#fff", border: "1px solid #EBEEF4", borderRadius: "14px", padding: "28px", boxShadow: "0 2px 12px rgba(20,26,58,0.05)" }}
          >
            <div style={{ fontWeight: 600, fontSize: "16px", color: "#141A3A", marginBottom: "20px" }}>Ask the platform</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {promptSuggestions.map((prompt, i) => (
                <motion.div
                  key={prompt}
                  initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", border: "1px dashed #EBEEF4", borderRadius: "10px", padding: "12px 14px", fontSize: "14px", color: "#2B3150", cursor: "pointer", background: "#fff" }}
                >
                  <span>&ldquo;{prompt}&rdquo;</span>
                  <span style={{ color: "var(--primary)", flexShrink: 0 }}>→</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
