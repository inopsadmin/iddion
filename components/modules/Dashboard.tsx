"use client";

import { motion } from "framer-motion";
import { ModuleData } from "@/lib/module";

const TONE_STYLE: Record<"ok" | "warn" | "err", { dot: string; badge: { background: string; color: string } }> = {
  ok:   { dot: "#15803D", badge: { background: "#E6F6EE", color: "#15803D" } },
  warn: { dot: "#D97706", badge: { background: "#FFFBEB", color: "#D97706" } },
  err:  { dot: "#DC2626", badge: { background: "#FEF2F2", color: "#DC2626" } },
};

export default function Dashboard({ data }: { data: ModuleData }) {
  const { analytics, kpis, feed } = data.dashboard;

  return (
    <section style={{ padding: "72px 0", background: "#141A3A", color: "#fff", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", marginBottom: "48px" }}>
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              style={{ fontWeight: 600, fontSize: "clamp(28px, 3vw, 40px)", letterSpacing: "-0.02em", margin: 0 }}
            >
              Live command dashboard
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              style={{ fontSize: "16px", color: "rgba(255,255,255,0.55)", marginTop: "10px", maxWidth: "520px", lineHeight: 1.65 }}
            >
              Real-time operational intelligence with exception-first alerts, compliance indicators, and workflow status across all sites.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ display: "flex", alignItems: "center", gap: "7px", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)" }}
          >
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#22B07D", display: "inline-block" }} />
            Always-on visibility
          </motion.div>
        </div>

        {/* Two-column dashboard */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px" }}>

          {/* Main console */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "14px", padding: "24px" }}
          >
            {/* Console header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.06)", marginBottom: "20px" }}>
              <span style={{ fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.8)" }}>{data.title} · Live Console</span>
              <span style={{ background: "rgba(34,176,125,0.15)", color: "#22B07D", border: "1px solid rgba(34,176,125,0.2)", borderRadius: "999px", padding: "3px 10px", fontSize: "11px", fontWeight: 700 }}>
                Operational live
              </span>
            </div>

            {/* Analytics bar chart + KPIs */}
            <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "16px", marginBottom: "16px" }}>
              {/* Bar chart */}
              <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px", padding: "16px" }}>
                <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "12px" }}>
                  Analytics overview
                </div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: "4px", height: "80px" }}>
                  {analytics.map((bar, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0, opacity: 0 }}
                      whileInView={{ height: `${bar.value}%`, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.2 + i * 0.08, ease: "easeOut" }}
                      style={{ flex: 1, background: "var(--primary)", borderRadius: "3px 3px 0 0", minHeight: "4px" }}
                    />
                  ))}
                </div>
              </div>
              {/* KPIs */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                {kpis.map((kpi, i) => (
                  <motion.div
                    key={kpi.label}
                    initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                    transition={{ delay: 0.35 + i * 0.08 }}
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "10px", padding: "10px 12px" }}
                  >
                    <div style={{ fontSize: "10px", fontWeight: 600, color: "rgba(255,255,255,0.4)", letterSpacing: "0.06em", textTransform: "uppercase" }}>{kpi.label}</div>
                    <div style={{ fontSize: "18px", fontWeight: 700, color: "#fff", marginTop: "4px" }}>{kpi.value}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Feed */}
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px", padding: "16px" }}>
              <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "12px" }}>
                Alert and workflow feed
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {feed.map((item, i) => {
                  const tone = TONE_STYLE[item.tone];
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.08 }}
                      style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: "8px", padding: "8px 12px" }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: tone.dot, flexShrink: 0 }} />
                        <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.75)" }}>{item.label}</span>
                      </div>
                      <span style={{ ...tone.badge, borderRadius: "999px", padding: "2px 9px", fontSize: "10px", fontWeight: 700, flexShrink: 0 }}>
                        {item.status}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Alerts + capability tags */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "14px", padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <div style={{ fontWeight: 600, fontSize: "17px", color: "#fff", marginBottom: "4px" }}>Alerts and compliance signals</div>
            {[
              { text: "Document expiry approaching", tone: "warn" as const, status: "Warning" },
              { text: "AI insight pushed to manager", tone: "ok"   as const, status: "Automated" },
              { text: "Rule breach requires approval", tone: "err"  as const, status: "Priority" },
            ].map((alert, i) => {
              const tone = TONE_STYLE[alert.tone];
              return (
                <motion.div
                  key={alert.text}
                  initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.12 }}
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "10px", padding: "12px 14px" }}
                >
                  <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.75)" }}>{alert.text}</span>
                  <span style={{ ...tone.badge, borderRadius: "999px", padding: "3px 10px", fontSize: "11px", fontWeight: 700, flexShrink: 0 }}>
                    {alert.status}
                  </span>
                </motion.div>
              );
            })}

            {/* Capability tags */}
            <div style={{ marginTop: "auto", paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: "12px" }}>
                System capabilities
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {["Mobile access", "Workflow status", "KPI tracking", "AI insight feed", "Site-level view"].map((tag, i) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                    style={{ display: "inline-block", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "999px", padding: "5px 12px", fontSize: "12px", fontWeight: 500, color: "rgba(255,255,255,0.55)", cursor: "default" }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
