"use client";

import { motion } from "framer-motion";
import { ModuleData } from "@/lib/module";

export default function RoiSection({ data }: { data: ModuleData }) {
  return (
    <section style={{ padding: "72px 0", background: "var(--tint)", borderTop: "1px solid #EBEEF4" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", marginBottom: "48px" }}>
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.33, 1, 0.68, 1] }}
              style={{ fontWeight: 600, fontSize: "clamp(28px, 3vw, 40px)", letterSpacing: "-0.02em", margin: 0, color: "#141A3A" }}
            >
              Measurable outcomes
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              style={{ fontSize: "16px", color: "#4B5368", marginTop: "10px", maxWidth: "520px", lineHeight: 1.65 }}
            >
              Organisations using this platform report significant reductions in operational risk, manual effort, and compliance exposure — with returns visible within the first quarter.
            </motion.p>
          </div>
          <motion.span
            initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--primary)", background: "var(--primary-soft)", borderRadius: "999px", padding: "5px 14px" }}
          >
            Proven enterprise value
          </motion.span>
        </div>

        {/* ROI cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
          {data.roi.map((item, i) => {
            const metricWord = item.title.split(" ")[0];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.1 + i * 0.07, ease: [0.33, 1, 0.68, 1] }}
                style={{ background: "#fff", border: "1px solid #EBEEF4", borderRadius: "14px", padding: "28px 24px", boxShadow: "0 2px 12px rgba(20,26,58,0.05)", display: "flex", flexDirection: "column" }}
              >
                <div style={{ fontSize: "clamp(36px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--primary)", lineHeight: 1, marginBottom: "12px" }}>
                  {metricWord}
                </div>
                <div style={{ fontWeight: 600, fontSize: "16px", color: "#141A3A", marginBottom: "8px" }}>
                  {item.title}
                </div>
                <p style={{ fontSize: "14px", color: "#4B5368", lineHeight: 1.65, margin: 0 }}>
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
