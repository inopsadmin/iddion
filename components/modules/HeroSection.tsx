"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ModuleData } from "@/lib/module";

interface Props { data: ModuleData; }

export default function HeroSection({ data }: Props) {
  return (
    <section style={{ padding: "56px 0 96px", background: "#fff", borderBottom: "1px solid #EBEEF4" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "center" }}>

        {/* Left column */}
        <div style={{ flex: "1 1 460px", minWidth: 0 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: "easeOut" }}>
            <div style={{ fontSize: "14px", color: "#4B5368", marginBottom: "20px" }}>
              <Link href="/clms" style={{ color: "#4B5368", textDecoration: "none" }}>Contract Labour</Link>
              {" / "}
              <span style={{ color: "#141A3A", fontWeight: 600 }}>{data.badge}</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}>
            <span style={{ display: "inline-block", border: "1px solid #141A3A", borderRadius: "999px", padding: "8px 18px", fontSize: "14px", marginBottom: "24px" }}>
              {data.badge}
            </span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}>
            <h1 style={{ fontWeight: 500, fontSize: "clamp(40px, 5vw, 60px)", lineHeight: 1.08, letterSpacing: "-0.025em", margin: "0 0 28px", color: "#141A3A" }}>
              {data.title}
            </h1>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.3, ease: "easeOut" }}>
            <p style={{ fontSize: "18px", lineHeight: 1.65, margin: "0 0 36px", maxWidth: "520px" }}>
              {data.description}
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.4, ease: "easeOut" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
              <a href="/contact" style={{ background: "#141A3A", color: "#fff", textDecoration: "none", padding: "14px 26px", borderRadius: "999px", fontWeight: 500, display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", boxSizing: "border-box" }}>
                Get in touch
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden><path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
              <Link href="/clms" style={{ background: "#fff", color: "#141A3A", border: "1px solid #141A3A", textDecoration: "none", padding: "13px 26px", borderRadius: "999px", fontWeight: 500, display: "inline-flex", alignItems: "center", minHeight: "48px", boxSizing: "border-box" }}>
                All modules
              </Link>
            </div>
          </motion.div>

          {/* Metrics strip */}
          {data.metrics.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.5, ease: "easeOut" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "40px" }}>
                {data.metrics.map((metric, i) => {
                  const parts = metric.split(" ");
                  const num = parts[0];
                  const label = parts.slice(1).join(" ");
                  return (
                    <div key={i} style={{ background: "var(--tint)", borderRadius: "10px", padding: "12px 16px", minWidth: "90px" }}>
                      <div style={{ fontWeight: 700, fontSize: "20px", color: "#141A3A" }}>{num}</div>
                      <div style={{ fontSize: "11px", color: "#4B5368", marginTop: "2px" }}>{label}</div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>

        {/* Right column */}
        <div style={{ flex: "1 1 520px", minWidth: 0, position: "relative", padding: "36px 28px" }}>
          {/* Decorative color blocks */}
          <div aria-hidden style={{ position: "absolute", top: 0, right: 0, width: "42%", height: "46%", background: "var(--pink)" }} />
          <div aria-hidden style={{ position: "absolute", bottom: 0, left: 0, width: "70%", height: "52%", background: "var(--yellow)", transform: "rotate(-1.5deg)" }} />

          {data.heroImage ? (
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
              style={{ borderRadius: "16px", overflow: "hidden", border: "1px solid #EBEEF4", boxShadow: "0 18px 48px rgba(20,26,58,0.1)", position: "relative" }}
            >
              <Image src={data.heroImage} alt={`${data.title} screenshot`} width={640} height={400} style={{ width: "100%", height: "auto", display: "block" }} />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
              style={{ background: "#fff", borderRadius: "14px", boxShadow: "0 18px 40px rgba(20,26,58,0.16)", overflow: "hidden", fontSize: "12px", position: "relative", padding: "18px" }}
            >
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                <div style={{ fontWeight: 700, fontSize: "16px" }}>{data.title} · Console</div>
                <span style={{ background: "#E6F6EE", color: "#15803D", padding: "3px 10px", borderRadius: "999px", fontSize: "12px", fontWeight: 600 }}>Live</span>
              </div>
              {/* Status cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px", marginBottom: "14px" }}>
                {[
                  { label: "All Systems", value: "Active", color: "#15803D" },
                  { label: "Total Records", value: "1.2M" },
                  { label: "API Requests", value: "50k/hr" },
                  { label: "Nodes Synced", value: "All" },
                  { label: "Active Audits", value: "3" },
                  { label: "Uptime", value: "99.9%" },
                ].map(({ label, value, color }) => (
                  <div key={label} style={{ border: "1px solid #EBEEF4", borderRadius: "10px", padding: "10px 12px" }}>
                    <div style={{ fontSize: "11px", color: "#6B7286" }}>{label}</div>
                    <div style={{ fontWeight: 700, fontSize: "17px", color: color || "#141A3A" }}>{value}</div>
                  </div>
                ))}
              </div>
              {/* Monitor bar */}
              <div style={{ background: "var(--tint)", borderRadius: "10px", padding: "12px 14px" }}>
                <div style={{ fontSize: "11px", color: "#4B5368", marginBottom: "8px", fontWeight: 600 }}>Real-time System Insights</div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: "4px", height: "36px" }}>
                  {[65, 80, 55, 90, 70, 85, 60, 95, 75, 88, 72, 92].map((h, i) => (
                    <div key={i} style={{ flex: 1, background: "var(--primary)", borderRadius: "3px 3px 0 0", height: `${h}%`, opacity: 0.6 + i * 0.03 }} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
