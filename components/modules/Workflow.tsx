"use client";

import { motion } from "framer-motion";
import { ModuleData } from "@/lib/module";

export default function WorkflowSection({ data }: { data: ModuleData }) {
  return (
    <section style={{ padding: "72px 0", background: "#141A3A", color: "#fff" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", marginBottom: "48px" }}>
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              style={{ fontWeight: 600, fontSize: "clamp(28px, 3vw, 40px)", letterSpacing: "-0.02em", margin: 0 }}
            >
              How it works
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
              style={{ fontSize: "16px", color: "rgba(255,255,255,0.6)", marginTop: "10px", maxWidth: "520px", lineHeight: 1.65 }}
            >
              A structured, end-to-end workflow connecting data capture to governed action — with full visibility at every stage.
            </motion.p>
          </div>
          <motion.span
            initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "999px", padding: "5px 14px" }}
          >
            End-to-end process
          </motion.span>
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
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "14px",
                padding: "24px",
                position: "relative",
              }}
            >
              {/* Step number */}
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "var(--primary)",
                fontWeight: 700,
                fontSize: "15px",
                color: "#fff",
                marginBottom: "16px",
              }}>
                {i + 1}
              </div>
              <div style={{ fontWeight: 600, fontSize: "15px", color: "#fff", marginBottom: "8px" }}>
                {step.title}
              </div>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", lineHeight: 1.65, margin: 0 }}>
                {step.description}
              </p>
              {/* Arrow connector (desktop only, except last) */}
              {i < data.workflow.length - 1 && (
                <div style={{ position: "absolute", right: "-12px", top: "50%", transform: "translateY(-50%)", zIndex: 10, display: "none" }}
                  className="workflow-arrow"
                >
                  <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "20px" }}>›</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
