"use client";

import { motion } from "framer-motion";
import { ModuleData } from "@/lib/module";

export default function ChallengeSection({ data }: { data: ModuleData }) {
  return (
    <section style={{ padding: "72px 0", background: "var(--tint)", borderTop: "1px solid #EBEEF4" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px" }}>

        {/* Section header */}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px", marginBottom: "48px" }}>
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0 }}
              style={{ fontWeight: 600, fontSize: "clamp(28px, 3vw, 40px)", letterSpacing: "-0.02em", margin: 0, color: "#141A3A" }}
            >
              The challenge
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              style={{ fontSize: "16px", color: "#4B5368", marginTop: "10px", maxWidth: "560px", lineHeight: 1.65 }}
            >
              Enterprises operating at scale face compounding workforce risks that manual processes and fragmented systems cannot resolve in time.
            </motion.p>
          </div>
          <motion.span
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.15 }}
            style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--primary)", background: "var(--primary-soft)", borderRadius: "999px", padding: "5px 14px" }}
          >
            Why it matters
          </motion.span>
        </div>

        {/* Two-column layout */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>

          {/* Sub-description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
            style={{ background: "#fff", borderRadius: "14px", border: "1px solid #EBEEF4", padding: "32px", boxShadow: "0 2px 12px rgba(20,26,58,0.05)", display: "flex", alignItems: "center" }}
          >
            <p style={{ fontSize: "clamp(18px, 2vw, 22px)", lineHeight: 1.55, color: "#141A3A", fontWeight: 500, margin: 0 }}>
              {data.subDescription}
            </p>
          </motion.div>

          {/* Challenge tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.2 }}
            style={{ background: "#fff", borderRadius: "14px", border: "1px solid #EBEEF4", padding: "32px", boxShadow: "0 2px 12px rgba(20,26,58,0.05)" }}
          >
            <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#4B5368", marginBottom: "20px" }}>
              Key operational challenges
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {data.challenges.map((challenge, i) => (
                <motion.span
                  key={challenge}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + i * 0.04, type: "spring", stiffness: 200 }}
                  style={{
                    display: "inline-block",
                    border: "1px solid #EBEEF4",
                    borderRadius: "999px",
                    padding: "7px 16px",
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#2B3150",
                    background: "var(--tint)",
                    cursor: "default",
                  }}
                >
                  {challenge}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
