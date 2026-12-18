"use client";

import { motion } from "framer-motion";
import { ModuleData } from "@/lib/module";

const ACCENT_COLORS = [
  "var(--pink-text)",
  "var(--coral-text)",
  "var(--violet-text)",
  "var(--green-text)",
  "var(--primary-text)",
];

export default function RoiSection({ data }: { data: ModuleData }) {
  return (
    <section style={{ padding: "96px 0", background: "#fff", borderTop: "1px solid #EBEEF4" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <div>

          {/* Two-column header */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 64px", marginBottom: "56px" }}>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              style={{ fontWeight: 500, fontSize: "clamp(30px, 3.6vw, 44px)", lineHeight: 1.15, letterSpacing: "-0.02em", margin: 0, flex: "1 1 380px", color: "#141A3A" }}
            >
              Measurable outcomes
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              style={{ flex: "1 1 420px", fontSize: "16px", lineHeight: 1.6, margin: 0, color: "#2B3150" }}
            >
              Organisations using this platform report significant reductions in operational risk, manual effort, and compliance exposure — with returns visible within the first quarter.
            </motion.p>
          </div>

          {/* ROI cards — white cards with shadow, matching CLMS gaps section */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
            {data.roi.map((item, i) => {
              const metricWord = item.title.split(" ")[0];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.1 + i * 0.07 }}
                  style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 4px 14px rgba(20,26,58,0.08)", padding: "22px 20px" }}
                >
                  <div style={{ color: ACCENT_COLORS[i % ACCENT_COLORS.length], fontSize: "13px", fontWeight: 600, letterSpacing: "0.08em", marginBottom: "10px", textTransform: "uppercase" }}>
                    {String(i + 1).padStart(2, "0")} · OUTCOME
                  </div>
                  <div style={{ fontWeight: 700, fontSize: "clamp(26px, 3vw, 36px)", color: "var(--primary)", lineHeight: 1, marginBottom: "10px", letterSpacing: "-0.02em" }}>
                    {metricWord}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: "15px", color: "#141A3A", marginBottom: "8px" }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: "14px", color: "#2B3150", lineHeight: 1.6 }}>
                    {item.description}
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
