"use client";

import { motion } from "framer-motion";
import { ModuleData } from "@/lib/module";

const ACCENT_COLORS = [
  "var(--pink-text)",
  "var(--coral-text)",
  "var(--violet-text)",
  "var(--green-text)",
  "var(--primary-text)",
  "var(--coral-text)",
];

export default function ChallengeSection({ data }: { data: ModuleData }) {
  return (
    <section style={{ padding: "0 24px", background: "#fff" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ background: "var(--tint)", clipPath: "polygon(0 0, 100% 7%, 100% 100%, 0 100%)", padding: "112px 48px 72px", boxSizing: "border-box", borderRadius: "0 0 4px 4px" }}>

          {/* Two-column section header */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 64px", marginBottom: "56px" }}>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              style={{ fontWeight: 500, fontSize: "clamp(30px, 3.6vw, 44px)", lineHeight: 1.15, letterSpacing: "-0.02em", margin: 0, flex: "1 1 380px", color: "#141A3A" }}
            >
              The challenge
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              style={{ flex: "1 1 420px" }}
            >
              <p style={{ fontSize: "16px", lineHeight: 1.6, margin: "0 0 16px", color: "#2B3150" }}>
                {data.subDescription}
              </p>
              <p style={{ fontSize: "16px", lineHeight: 1.6, margin: 0, color: "#4B5368" }}>
                Enterprises operating at scale face compounding workforce risks that manual processes and fragmented systems cannot resolve in time.
              </p>
            </motion.div>
          </div>

          {/* Numbered challenge cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "20px" }}>
            {data.challenges.map((challenge, i) => (
              <motion.div
                key={challenge}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.1 + i * 0.07 }}
                style={{ background: "#fff", borderRadius: "12px", boxShadow: "0 4px 14px rgba(20,26,58,0.08)", padding: "22px 20px" }}
              >
                <div style={{ color: ACCENT_COLORS[i % ACCENT_COLORS.length], fontSize: "13px", fontWeight: 600, letterSpacing: "0.08em", marginBottom: "10px" }}>
                  {String(i + 1).padStart(2, "0")} · CHALLENGE
                </div>
                <div style={{ fontWeight: 600, fontSize: "16px", marginBottom: "10px", color: "#141A3A", lineHeight: 1.3 }}>
                  {challenge}
                </div>
                <div style={{ fontSize: "15px", color: "#2B3150", lineHeight: 1.5 }}>
                  Unresolved, this directly impacts compliance posture and operational cost across your contractor workforce.
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
