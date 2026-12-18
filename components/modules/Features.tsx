"use client";

import { motion } from "framer-motion";
import { ModuleData } from "@/lib/module";

const liveMetrics = [
  { val: "98.4%", label: "Compliance visibility", badge: { bg: "#E6F6EE", color: "#15803D" }, status: "On track" },
  { val: "24/7",  label: "Workflow monitoring",   badge: { bg: "#EEF1FD", color: "#3046B8" }, status: "Active" },
  { val: "31",    label: "Sites benchmarked",     badge: { bg: "#EEF1FD", color: "#3046B8" }, status: "Synced" },
  { val: "AI",    label: "Priority insights",     badge: { bg: "#E6F6EE", color: "#15803D" }, status: "Enabled" },
];

export default function FeaturesSection({ data }: { data: ModuleData }) {
  return (
    <section style={{ padding: "0 24px 96px", background: "#fff" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Two-column section header */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 64px", marginBottom: "48px", paddingTop: "96px" }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            style={{ fontWeight: 500, fontSize: "clamp(30px, 3.6vw, 44px)", lineHeight: 1.15, letterSpacing: "-0.02em", margin: 0, flex: "1 1 380px", color: "#141A3A" }}
          >
            Platform capabilities
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            style={{ flex: "1 1 420px", fontSize: "16px", lineHeight: 1.6, margin: 0, color: "#2B3150" }}
          >
            Purpose-built for industrial workforce operations — every feature reduces risk, improves visibility, and enforces compliance at enterprise scale.
          </motion.p>
        </div>

        {/* Two-column body */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "flex-start" }}>

          {/* ── Left: tint card with feature list (matches CLMS module cards) ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            style={{ flex: "1 1 400px", background: "var(--tint)", borderRadius: "14px", padding: "28px", display: "flex", flexDirection: "column", gap: "14px" }}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: "18px", color: "#141A3A", marginBottom: "6px" }}>Iddion RegX core capabilities</div>
              <div style={{ fontSize: "14px", color: "#4B5368", lineHeight: 1.5 }}>
                A comprehensive suite of tools built for complex, multi-site industrial environments.
              </div>
            </div>

            {/* Feature grid — same tag style as CLMS module cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              {data.features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.04 }}
                  style={{ background: "#fff", borderRadius: "10px", padding: "12px 14px", display: "flex", alignItems: "flex-start", gap: "8px" }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "18px", height: "18px", borderRadius: "50%", background: "var(--primary-soft)", color: "var(--primary)", fontSize: "10px", fontWeight: 700, flexShrink: 0, marginTop: "1px" }}>✓</span>
                  <span style={{ fontSize: "13px", fontWeight: 500, color: "#2B3150", lineHeight: 1.4 }}>{feature}</span>
                </motion.div>
              ))}
            </div>

            <a href="/contact" style={{ alignSelf: "flex-start", marginTop: "4px", color: "var(--primary)", textDecoration: "none", fontWeight: 500, fontSize: "14px" }}>
              Book a demo ›
            </a>
          </motion.div>

          {/* ── Right: white hero-style status card (matches CLMS hero right column) ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.2 }}
            style={{ flex: "1 1 360px", background: "#fff", borderRadius: "14px", boxShadow: "0 18px 40px rgba(20,26,58,0.16)", overflow: "hidden", fontSize: "12px" }}
          >
            {/* Card header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: "1px solid #EEF0F5" }}>
              <div style={{ fontWeight: 700, fontSize: "15px", color: "#141A3A" }}>Live operational metrics</div>
              <span style={{ background: "#E6F6EE", color: "#15803D", padding: "3px 10px", borderRadius: "999px", fontSize: "12px", fontWeight: 600 }}>Live</span>
            </div>

            {/* Metric rows — matching CLMS hero table rows */}
            <div style={{ padding: "0 20px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr", gap: "8px", padding: "8px 0", fontSize: "11px", color: "#6B7286", background: "#F8F9FC", margin: "0 -20px", padding: "8px 20px", borderBottom: "1px solid #EEF0F5" }}>
                <span>Metric</span>
                <span>Value</span>
                <span>Status</span>
              </div>
              {liveMetrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ delay: 0.35 + i * 0.1 }}
                  style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr", gap: "8px", padding: "11px 0", borderBottom: i < liveMetrics.length - 1 ? "1px solid #EEF0F5" : "none", alignItems: "center" }}
                >
                  <span style={{ color: "#4B5368", fontSize: "13px" }}>{m.label}</span>
                  <span style={{ fontWeight: 700, fontSize: "16px", color: "#141A3A" }}>{m.val}</span>
                  <span>
                    <span style={{ background: m.badge.bg, color: m.badge.color, padding: "3px 10px", borderRadius: "999px", fontWeight: 600, fontSize: "11px" }}>
                      {m.status}
                    </span>
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Sparkline footer */}
            <div style={{ padding: "14px 20px", background: "var(--tint)", borderTop: "1px solid #EBEEF4" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                <span style={{ fontSize: "11px", fontWeight: 600, color: "#4B5368" }}>Compliance trend · 12 months</span>
                <span style={{ fontSize: "11px", color: "#15803D", fontWeight: 600 }}>↑ 14.2%</span>
              </div>
              <svg viewBox="0 0 300 48" style={{ width: "100%", height: "48px", display: "block" }}>
                <motion.path
                  d="M0 36 C24 32,36 26,54 28 S84 40,110 28 S146 8,172 18 S206 42,234 28 S264 20,300 8"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1.6, ease: "easeInOut", delay: 0.5 }}
                />
                <motion.circle cx="300" cy="8" r="3.5" fill="var(--primary)"
                  initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                  transition={{ delay: 2.1 }}
                />
              </svg>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
