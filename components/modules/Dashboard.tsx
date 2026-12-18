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
    <section style={{ padding: "0 0 96px", background: "#F5F4F1" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ background: "#262628", color: "#fff", borderRadius: "22px", padding: "52px 44px" }}>

          {/* Two-column header */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 56px", marginBottom: "40px" }}>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              style={{ fontWeight: 500, fontSize: "clamp(30px, 3.4vw, 42px)", lineHeight: 1.1, letterSpacing: "-0.02em", margin: 0, flex: "1 1 380px" }}
            >
              Live command dashboard
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              style={{ color: "rgba(255,255,255,0.65)", fontSize: "16px", margin: 0, flex: "1 1 380px", lineHeight: 1.6 }}
            >
              Real-time operational intelligence with exception-first alerts, compliance indicators, and workflow status across all sites.
            </motion.p>
          </div>

          {/* Two-column dashboard */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px" }}>

            {/* Main console */}
            <motion.div
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "24px" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.06)", marginBottom: "20px" }}>
                <span style={{ fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.8)" }}>{data.title} · Live Console</span>
                <span style={{ background: "rgba(34,176,125,0.15)", color: "#22B07D", border: "1px solid rgba(34,176,125,0.2)", borderRadius: "999px", padding: "3px 10px", fontSize: "11px", fontWeight: 700 }}>
                  Operational live
                </span>
              </div>

              {/* Bar chart + KPIs */}
              <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: "16px", marginBottom: "16px" }}>
                <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px", padding: "16px" }}>
                  <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "12px" }}>Analytics overview</div>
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
                <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: "12px" }}>Alert and workflow feed</div>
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
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <div style={{ fontWeight: 600, fontSize: "15px", color: "#fff", marginBottom: "4px" }}>Alerts and compliance signals</div>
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

              {/* Footer capability grid */}
              <div style={{ marginTop: "auto", paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: "12px" }}>System capabilities</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  {["Mobile access", "Workflow status", "KPI tracking", "AI insight feed"].map((tag, i) => (
                    <motion.div
                      key={tag}
                      initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                      transition={{ delay: 0.5 + i * 0.05 }}
                      style={{ background: "rgba(255,255,255,0.05)", borderRadius: "10px", padding: "12px 14px" }}
                    >
                      <div style={{ fontSize: "11px", fontWeight: 600, color: "rgba(194,196,204,0.6)", letterSpacing: "0.06em" }}>CAPABILITY</div>
                      <div style={{ fontWeight: 500, fontSize: "13px", marginTop: "3px", color: "#fff" }}>{tag}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
