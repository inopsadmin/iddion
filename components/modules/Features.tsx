"use client";

import { motion } from "framer-motion";
import { ModuleData } from "@/lib/module";

export default function FeaturesSection({ data }: { data: ModuleData }) {
  const liveMetrics = [
    { val: "98.4%", label: "Compliance visibility" },
    { val: "24/7",  label: "Workflow monitoring" },
    { val: "31",    label: "Sites benchmarked" },
    { val: "AI",    label: "Priority insights" },
  ];

  return (
    <section style={{ padding: "72px 0", background: "#fff", borderTop: "1px solid #EBEEF4" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", marginBottom: "48px" }}>
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0 }}
              style={{ fontWeight: 600, fontSize: "clamp(28px, 3vw, 40px)", letterSpacing: "-0.02em", margin: 0, color: "#141A3A" }}
            >
              Platform capabilities
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              style={{ fontSize: "16px", color: "#4B5368", marginTop: "10px", maxWidth: "560px", lineHeight: 1.65 }}
            >
              Purpose-built for industrial workforce operations — every feature reduces risk, improves visibility, and enforces compliance at enterprise scale.
            </motion.p>
          </div>
          <motion.span
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.15 }}
            style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--primary)", background: "var(--primary-soft)", borderRadius: "999px", padding: "5px 14px" }}
          >
            What&apos;s included
          </motion.span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>

          {/* Features tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
            style={{ background: "#fff", border: "1px solid #EBEEF4", borderRadius: "14px", padding: "32px", boxShadow: "0 2px 12px rgba(20,26,58,0.05)" }}
          >
            <div style={{ fontWeight: 600, fontSize: "17px", color: "#141A3A", marginBottom: "6px" }}>Iddion RegX core capabilities</div>
            <div style={{ fontSize: "13px", color: "#4B5368", marginBottom: "24px", lineHeight: 1.6 }}>
              A comprehensive suite of tools built for complex, multi-site industrial environments.
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {data.features.map((feature, i) => (
                <motion.span
                  key={feature}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.04, type: "spring", stiffness: 180 }}
                  style={{
                    display: "inline-block",
                    border: "1px solid #EBEEF4",
                    borderRadius: "999px",
                    padding: "6px 14px",
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#2B3150",
                    background: "#fff",
                    cursor: "default",
                  }}
                >
                  {feature}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Live metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.2 }}
            style={{ background: "#fff", border: "1px solid #EBEEF4", borderRadius: "14px", padding: "32px", boxShadow: "0 2px 12px rgba(20,26,58,0.05)" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
              <div style={{ fontWeight: 600, fontSize: "17px", color: "#141A3A" }}>Live operational metrics</div>
              <span style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "12px", color: "#15803D", fontWeight: 600 }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#15803D", display: "inline-block", animation: "pulse 2s infinite" }} />
                Live
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "20px" }}>
              {liveMetrics.map(({ val, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  style={{ background: "var(--tint)", border: "1px solid #EBEEF4", borderRadius: "12px", padding: "14px 16px" }}
                >
                  <div style={{ fontWeight: 800, fontSize: "24px", color: "#141A3A", letterSpacing: "-0.02em" }}>{val}</div>
                  <div style={{ fontSize: "12px", color: "#4B5368", marginTop: "2px" }}>{label}</div>
                </motion.div>
              ))}
            </div>
            {/* Sparkline */}
            <div style={{ background: "var(--tint)", borderRadius: "10px", padding: "12px", overflow: "hidden" }}>
              <svg viewBox="0 0 260 60" style={{ width: "100%", height: "60px" }}>
                <motion.path
                  d="M0 42 C24 38,38 32,54 34 S84 50,110 36 S146 10,170 20 S204 52,232 32 S252 24,260 12"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1.8, ease: "easeInOut", delay: 0.5 }}
                />
              </svg>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
