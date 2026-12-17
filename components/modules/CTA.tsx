"use client";

import { motion } from "framer-motion";
import { ModuleData } from "@/lib/module";

export default function CTASection({ data }: { data: ModuleData }) {
  return (
    <section style={{ padding: "72px 0", background: "var(--tint)", borderTop: "1px solid #EBEEF4" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", marginBottom: "48px" }}>
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              style={{ fontWeight: 600, fontSize: "clamp(28px, 3vw, 40px)", letterSpacing: "-0.02em", margin: 0, color: "#141A3A" }}
            >
              Built for every stakeholder
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              style={{ fontSize: "16px", color: "#4B5368", marginTop: "10px", maxWidth: "560px", lineHeight: 1.65 }}
            >
              Designed to serve the full enterprise buying committee — from plant operations and HR to finance, compliance, and executive leadership.
            </motion.p>
          </div>
          <motion.span
            initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--primary)", background: "var(--primary-soft)", borderRadius: "999px", padding: "5px 14px" }}
          >
            Cross-functional value
          </motion.span>
        </div>

        {/* Benefits grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
          {data.benefits.map((benefit, i) => (
            <motion.div
              key={benefit}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.06 }}
              style={{ background: "#fff", border: "1px solid #EBEEF4", borderRadius: "14px", padding: "24px", boxShadow: "0 2px 12px rgba(20,26,58,0.05)" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "22px", height: "22px", borderRadius: "50%", background: "var(--primary-soft)", color: "var(--primary)", fontSize: "12px", fontWeight: 700, flexShrink: 0 }}>
                  ✓
                </span>
                <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "#4B5368" }}>
                  {benefit.split(" ")[0]} outcome
                </span>
              </div>
              <p style={{ fontSize: "14px", color: "#2B3150", lineHeight: 1.65, margin: 0 }}>
                {benefit}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
