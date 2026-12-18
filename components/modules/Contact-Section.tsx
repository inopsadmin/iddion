"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ModuleData } from "@/lib/module";

export default function ContactSection({ data }: { data: ModuleData }) {
  return (
    <section style={{ padding: "0 0 96px", background: "#fff" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          style={{
            background: "#141A3A",
            borderRadius: "22px",
            padding: "clamp(32px, 5vw, 64px)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "32px",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Background accent */}
          <div aria-hidden style={{ position: "absolute", right: "-60px", top: "-60px", width: "280px", height: "280px", background: "var(--primary)", borderRadius: "50%", opacity: 0.08, pointerEvents: "none" }} />

          {/* Text */}
          <div style={{ flex: "1 1 360px", minWidth: 0, position: "relative", zIndex: 1 }}>
            <h2 style={{ fontWeight: 500, fontSize: "clamp(28px, 3.5vw, 42px)", letterSpacing: "-0.025em", color: "#fff", margin: "0 0 16px", lineHeight: 1.1 }}>
              Ready to take control?
            </h2>
            <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.65)", lineHeight: 1.65, margin: "0 0 10px", maxWidth: "480px" }}>
              {data.cta}
            </p>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)", margin: 0, maxWidth: "420px", lineHeight: 1.65 }}>
              Request an Iddion RegX live demo tailored to your sites, workforce scale, and compliance requirements.
            </p>
          </div>

          {/* Buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", flexShrink: 0, position: "relative", zIndex: 1 }}>
            <Link
              href="/contact"
              style={{ background: "var(--primary)", color: "#fff", textDecoration: "none", padding: "14px 26px", borderRadius: "999px", fontWeight: 500, fontSize: "15px", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "48px", boxSizing: "border-box" }}
            >
              Request a demo
              <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden><path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
            <Link
              href="/clms"
              style={{ background: "rgba(255,255,255,0.08)", color: "#fff", border: "1px solid rgba(255,255,255,0.15)", textDecoration: "none", padding: "13px 24px", borderRadius: "999px", fontWeight: 500, fontSize: "15px", display: "inline-flex", alignItems: "center", minHeight: "48px", boxSizing: "border-box" }}
            >
              Explore platform
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
