"use client";

import { motion } from "framer-motion";
import { ModuleData } from "@/lib/module";

export default function CTASection({ data }: { data: ModuleData }) {
  return (
    <section style={{ padding: "96px 0", background: "#fff", borderTop: "1px solid #EBEEF4" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>

        {/* Two-column header */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 64px", marginBottom: "48px" }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            style={{ fontWeight: 500, fontSize: "clamp(30px, 3.6vw, 44px)", lineHeight: 1.15, letterSpacing: "-0.02em", margin: 0, flex: "1 1 380px", color: "#141A3A" }}
          >
            Built for every stakeholder
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            style={{ flex: "1 1 420px", fontSize: "16px", lineHeight: 1.6, margin: 0, color: "#2B3150" }}
          >
            Designed to serve the full enterprise buying committee — from plant operations and HR to finance, compliance, and executive leadership.
          </motion.p>
        </div>

        {/* Two-card CTA layout */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px", marginBottom: "48px" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            style={{ background: "var(--yellow-soft)", borderRadius: "22px", padding: "40px", display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}
          >
            <div style={{ fontWeight: 500, fontSize: "26px", color: "#141A3A" }}>Book a personalised walkthrough</div>
            <div style={{ fontSize: "16px", color: "#2B3150" }}>Join leading enterprises that have digitised contract labour management with IDDION RegX.</div>
            <a href="/contact" style={{ marginTop: "12px", background: "#141A3A", color: "#fff", textDecoration: "none", padding: "14px 26px", borderRadius: "999px", fontWeight: 500, display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", boxSizing: "border-box" }}>
              Request a demo
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden><path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            style={{ background: "var(--tint)", borderRadius: "22px", padding: "40px", display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}
          >
            <div style={{ fontWeight: 500, fontSize: "26px", color: "#141A3A" }}>What you get with {data.badge}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
              {data.benefits.slice(0, 4).map((benefit, i) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.07 }}
                  style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "15px", color: "#2B3150", lineHeight: 1.5 }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "20px", height: "20px", borderRadius: "50%", background: "var(--primary-soft)", color: "var(--primary)", fontSize: "11px", fontWeight: 700, flexShrink: 0, marginTop: "1px" }}>✓</span>
                  {benefit}
                </motion.div>
              ))}
            </div>
            <a href="/clms" style={{ marginTop: "auto", background: "#fff", color: "#141A3A", border: "1px solid #141A3A", textDecoration: "none", padding: "13px 26px", borderRadius: "999px", fontWeight: 500, display: "inline-flex", alignItems: "center", minHeight: "48px", boxSizing: "border-box" }}>
              Explore all modules
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
