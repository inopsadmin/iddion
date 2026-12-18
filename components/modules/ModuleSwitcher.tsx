"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const MODULE_TABS = [
  { slug: "attendance-leave",        label: "Attendance Management",        accent: "Fraud-proof visibility" },
  { slug: "wage-payroll",            label: "Contractor Payroll",            accent: "Finance automation" },
  { slug: "contractor-management",   label: "Vendor & Contractor Mgmt",     accent: "Command center" },
  { slug: "cxo-dashboard",           label: "HR Dashboard & Analytics",     accent: "Boardroom visibility" },
  { slug: "background-verification", label: "Worker Verification & BGV",    accent: "Identity & record checks" },
  { slug: "ai-assistance",           label: "AI Assistance",                 accent: "Future-ready copilot" },
  { slug: "compliance-report",       label: "Compliance & CLRA Registers",  accent: "Audit-ready India stack" },
  { slug: "challan-reconciliation",  label: "Challan Reconciliation",       accent: "PF / ESI validation" },
  { slug: "gate-compliance",         label: "Gate Compliance",              accent: "Compliance at the gate" },
  { slug: "onboarding-offboarding",  label: "Contractor Onboarding",        accent: "Full lifecycle mgmt" },
] as const;

interface ModuleSwitcherProps { activeSlug: string; }

const BASE = "/clms/iddion-regx-modules";

const CloseIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" width="12" height="12" aria-hidden>
    <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

const ChevronDown = () => (
  <svg viewBox="0 0 20 20" fill="none" width="13" height="13" aria-hidden>
    <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GridIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" width="13" height="13" aria-hidden>
    <rect x="3" y="3" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    <rect x="11" y="3" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    <rect x="3" y="11" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
    <rect x="11" y="11" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export default function ModuleSwitcher({ activeSlug }: ModuleSwitcherProps) {
  const navRef = useRef<HTMLDivElement>(null);
  const [navVisible, setNavVisible] = useState(true);
  const [popupOpen, setPopupOpen] = useState(false);
  const activeTab = MODULE_TABS.find((t) => t.slug === activeSlug);

  /* sync CSS var with nav height */
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const sync = () =>
      document.documentElement.style.setProperty(
        "--module-nav-height",
        navVisible ? `${el.offsetHeight}px` : "0px"
      );
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, [navVisible]);

  /* lock body scroll when mobile popup open */
  useEffect(() => {
    if (!popupOpen) return;
    const orig = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = orig; };
  }, [popupOpen]);

  const renderTab = (tab: (typeof MODULE_TABS)[number], closeOnClick?: () => void) => {
    const isActive = tab.slug === activeSlug;
    return (
      <Link
        key={tab.slug}
        href={`${BASE}/${tab.slug}`}
        onClick={closeOnClick}
        style={{
          display: "block",
          borderRadius: "14px",
          padding: "11px 13px",
          textDecoration: "none",
          border: isActive ? "1.5px solid var(--primary)" : "1px solid #E6E9F1",
          background: isActive ? "#fff" : "#F3F5FE",
          boxShadow: isActive ? "0 4px 16px rgba(51,82,240,0.12)" : "none",
          position: "relative",
          overflow: "hidden",
          transition: "box-shadow 0.15s, border-color 0.15s",
        }}
      >
        {isActive && (
          <span aria-hidden style={{ position: "absolute", inset: "0 auto 0 0", width: "3px", background: "var(--primary)", borderRadius: "14px 0 0 14px" }} />
        )}
        <span style={{ display: "block", fontSize: "12px", fontWeight: 600, lineHeight: 1.35, color: isActive ? "var(--primary)" : "#141A3A", paddingLeft: isActive ? "8px" : 0 }}>
          {tab.label}
        </span>
        <span style={{ display: "block", fontSize: "11px", color: isActive ? "var(--primary)" : "#6B7286", marginTop: "3px", lineHeight: 1.3, opacity: isActive ? 0.75 : 1, paddingLeft: isActive ? "8px" : 0 }}>
          {tab.accent}
        </span>
      </Link>
    );
  };

  return (
    <>
      {/* ── "Show modules" pill — only visible when nav is closed ── */}
      {!navVisible && (
        <button
          type="button"
          onClick={() => setNavVisible(true)}
          style={{
            position: "fixed",
            right: "16px",
            top: "calc(var(--home-nav-offset) + 10px)",
            zIndex: 101,
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "7px 14px",
            borderRadius: "999px",
            border: "1px solid #E6E9F1",
            background: "#fff",
            boxShadow: "0 2px 12px rgba(20,26,58,0.1)",
            fontSize: "12px",
            fontWeight: 600,
            color: "var(--primary)",
            cursor: "pointer",
          }}
        >
          <GridIcon />
          Modules
        </button>
      )}

      {/* ── Fixed nav panel ── */}
      {navVisible && (
        <div
          ref={navRef}
          style={{ position: "fixed", left: 0, right: 0, zIndex: 100, top: "var(--home-nav-offset)" }}
        >
          {/* Desktop */}
          <div
            style={{ display: "none", borderBottom: "1px solid #EBEEF4", background: "#fff", boxShadow: "0 4px 24px rgba(20,26,58,0.08)" }}
            className="module-switcher-desktop"
          >
            <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px" }}>
              {/* Label row + close */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "8px", paddingBottom: "6px" }}>
                <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em", color: "#9BA3B8", textTransform: "uppercase" }}>
                  IDDION RegX · {MODULE_TABS.length} modules
                </span>
                <button
                  type="button"
                  onClick={() => setNavVisible(false)}
                  aria-label="Close module navigation"
                  style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "24px", height: "24px", borderRadius: "50%", border: "1px solid #E6E9F1", background: "#F3F5FE", color: "#6B7286", cursor: "pointer", flexShrink: 0 }}
                >
                  <CloseIcon />
                </button>
              </div>
              {/* 5-col grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "8px", paddingBottom: "10px" }}>
                {MODULE_TABS.map((tab) => renderTab(tab))}
              </div>
            </div>
          </div>

          {/* Mobile bar */}
          <div
            style={{ borderBottom: "1px solid #EBEEF4", background: "#fff", boxShadow: "0 4px 20px rgba(20,26,58,0.07)" }}
            className="module-switcher-mobile"
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px" }}>
              <div style={{ minWidth: 0, flex: 1 }}>
                <p style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: "#141A3A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {activeTab?.label ?? "Modules"}
                </p>
                {activeTab && (
                  <p style={{ margin: "1px 0 0", fontSize: "11px", color: "var(--primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {activeTab.accent}
                  </p>
                )}
              </div>
              <div style={{ display: "flex", gap: "8px", flexShrink: 0, marginLeft: "12px" }}>
                <button
                  type="button"
                  onClick={() => setPopupOpen(true)}
                  aria-haspopup="dialog"
                  aria-expanded={popupOpen}
                  style={{ display: "flex", alignItems: "center", gap: "5px", padding: "7px 12px", borderRadius: "999px", border: "1px solid var(--primary)", background: "#F0F3FE", color: "var(--primary)", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}
                >
                  All modules <ChevronDown />
                </button>
                <button
                  type="button"
                  onClick={() => setNavVisible(false)}
                  aria-label="Close"
                  style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "28px", height: "28px", borderRadius: "50%", border: "1px solid #E6E9F1", background: "#F3F5FE", color: "#6B7286", cursor: "pointer" }}
                >
                  <CloseIcon />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile popup */}
          {popupOpen && (
            <>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setPopupOpen(false)}
                style={{ position: "fixed", inset: 0, zIndex: 110, background: "rgba(20,26,58,0.4)", border: "none", cursor: "pointer" }}
              />
              <div
                role="dialog"
                aria-modal
                aria-label="All modules"
                style={{ position: "fixed", inset: "var(--home-nav-offset) 0 0", zIndex: 120, maxHeight: "calc(100vh - var(--home-nav-offset))", overflowY: "auto", background: "#fff", boxShadow: "0 8px 40px rgba(20,26,58,0.15)", borderRadius: "0 0 20px 20px" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderBottom: "1px solid #EBEEF4" }}>
                  <span style={{ fontSize: "14px", fontWeight: 600, color: "#141A3A" }}>All modules</span>
                  <button
                    type="button"
                    onClick={() => setPopupOpen(false)}
                    aria-label="Close"
                    style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "28px", height: "28px", borderRadius: "50%", border: "1px solid #E6E9F1", background: "#F3F5FE", color: "#6B7286", cursor: "pointer" }}
                  >
                    <CloseIcon />
                  </button>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", padding: "14px 16px" }}>
                  {MODULE_TABS.map((tab) => renderTab(tab, () => setPopupOpen(false)))}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      <style>{`
        @media (min-width: 640px) {
          .module-switcher-desktop { display: block !important; }
          .module-switcher-mobile  { display: none   !important; }
        }
      `}</style>
    </>
  );
}
