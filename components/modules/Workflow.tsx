"use client";

import { motion } from "framer-motion";
import { ModuleData } from "@/lib/module";

export default function WorkflowSection({ data }: { data: ModuleData }) {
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
              How it works
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              style={{ color: "rgba(255,255,255,0.65)", fontSize: "16px", margin: 0, flex: "1 1 380px", lineHeight: 1.6 }}
            >
              A structured, end-to-end workflow connecting data capture to governed action — with full visibility at every stage.
            </motion.p>
          </div>

          {/* Steps grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
            {data.workflow.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.1 + i * 0.08, ease: "easeOut" }}
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "24px" }}
              >
                <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "36px", height: "36px", borderRadius: "10px", background: "var(--primary)", fontWeight: 700, fontSize: "15px", color: "#fff", marginBottom: "16px" }}>
                  {i + 1}
                </div>
                <div style={{ fontWeight: 600, fontSize: "15px", color: "#fff", marginBottom: "8px" }}>
                  {step.title}
                </div>
                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", lineHeight: 1.65, margin: 0 }}>
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Footer row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px", marginTop: "24px" }}>
            {["End-to-end automation", "Real-time visibility", "Built-in compliance", "Audit-ready outputs"].map((tag, i) => (
              <motion.div
                key={tag}
                initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.07 }}
                style={{ background: "rgba(255,255,255,0.05)", borderRadius: "12px", padding: "14px 16px" }}
              >
                <div style={{ color: "rgba(194,196,204,0.7)", fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em" }}>CAPABILITY</div>
                <div style={{ fontWeight: 600, marginTop: "4px" }}>{tag}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
