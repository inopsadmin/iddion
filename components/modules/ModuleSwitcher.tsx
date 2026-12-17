"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const MODULE_TABS = [
  { slug: "attendance-leave",      label: "Attendance Management Software",      accent: "Fraud-proof visibility" },
  { slug: "wage-payroll",          label: "Contractor Payroll Software",          accent: "Finance automation" },
  { slug: "contractor-management", label: "Vendor & Contractor Management",       accent: "Command center" },
  { slug: "cxo-dashboard",         label: "HR Dashboard & Workforce Analytics",   accent: "Boardroom visibility" },
  { slug: "background-verification", label: "Worker Verification & BGV",         accent: "Identity & Record Checks" },
  { slug: "ai-assistance",         label: "AI Assistance",                        accent: "Future-ready copilot" },
  { slug: "compliance-report",     label: "Compliance Management & CLRA Registers", accent: "Audit-ready India stack" },
  { slug: "challan-reconciliation", label: "Challan Reconciliation",              accent: "PF / ESI validation" },
  { slug: "gate-compliance",       label: "Gate Compliance",                      accent: "Compliance at the gate" },
  { slug: "onboarding-offboarding", label: "Contractor Onboarding Software",     accent: "Full lifecycle management" },
] as const;

interface ModuleSwitcherProps { activeSlug: string; }

const BASE = "/clms/iddion-regx-modules";

const CloseIcon = () => (
  <svg viewBox="0 0 20 20" fill="none" width="14" height="14" aria-hidden>
    <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

const ChevronDown = () => (
  <svg viewBox="0 0 20 20" fill="none" width="14" height="14" aria-hidden>
    <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ChevronUp = () => (
  <svg viewBox="0 0 20 20" fill="none" width="14" height="14" aria-hidden>
    <path d="M5 12.5L10 7.5L15 12.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function ModuleSwitcher({ activeSlug }: ModuleSwitcherProps) {
  const navRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const manuallyHidden = useRef(false);
  const activeTab = MODULE_TABS.find((t) => t.slug === activeSlug);

  /* sync CSS var with nav height */
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const sync = () =>
      document.documentElement.style.setProperty(
        "--module-nav-height",
        isVisible ? `${el.offsetHeight}px` : "0px"
      );
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isVisible]);

  /* auto-hide after 2 s */
  useEffect(() => {
    const t = setTimeout(() => { manuallyHidden.current = false; setIsVisible(false); }, 2000);
    return () => clearTimeout(t);
  }, []);

  /* hide on scroll */
  useEffect(() => {
    const onScroll = () => { if (!manuallyHidden.current) setIsVisible(window.scrollY < 50); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* lock body when mobile popup open */
  useEffect(() => {
    if (!isOpen) return;
    const orig = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = orig; };
  }, [isOpen]);

  const hide = () => { manuallyHidden.current = true; setIsVisible(false); };
  const show = () => { manuallyHidden.current = false; setIsVisible(true); };

  /* ── shared card style ── */
  const cardBase: React.CSSProperties = {
    display: "block",
    borderRadius: "10px",
    padding: "12px 14px",
    textDecoration: "none",
    border: "1px solid #EBEEF4",
    background: "#fff",
    position: "relative",
    transition: "box-shadow 0.15s, border-color 0.15s",
    overflow: "hidden",
  };

  const renderTab = (tab: (typeof MODULE_TABS)[number], closeOnClick?: () => void) => {
    const isActive = tab.slug === activeSlug;
    return (
      <Link
        key={tab.slug}
        href={`${BASE}/${tab.slug}`}
        onClick={closeOnClick}
        style={{
          ...cardBase,
          borderColor: isActive ? "var(--primary)" : "#EBEEF4",
          background: isActive ? "#fff" : "var(--tint)",
          boxShadow: isActive ? "0 4px 16px rgba(51,82,240,0.10)" : "none",
        }}
      >
        {/* Active top bar */}
        {isActive && (
          <span
            aria-hidden
            style={{ position: "absolute", inset: "0 0 auto 0", height: "3px", background: "var(--primary)", borderRadius: "10px 10px 0 0" }}
          />
        )}
        <span style={{ display: "block", fontSize: "13px", fontWeight: 600, lineHeight: 1.35, color: isActive ? "var(--primary)" : "#141A3A", marginTop: isActive ? "4px" : 0 }}>
          {tab.label}
        </span>
        <span style={{ display: "block", fontSize: "11px", color: isActive ? "var(--primary-text)" : "#6B7286", marginTop: "4px", lineHeight: 1.3 }}>
          {tab.accent}
        </span>
      </Link>
    );
  };

  return (
    <>
      {/* ── Floating "Modules" pill — shown when nav hidden ── */}
      <button
        type="button"
        onClick={show}
        aria-label="Show module navigation"
        style={{
          position: "fixed",
          right: "16px",
          top: "calc(var(--home-nav-offset) + 8px)",
          zIndex: 101,
          display: "flex",
          alignItems: "center",
          gap: "5px",
          padding: "7px 14px",
          borderRadius: "999px",
          border: "1px solid #EBEEF4",
          background: "#fff",
          boxShadow: "0 2px 12px rgba(20,26,58,0.1)",
          fontSize: "13px",
          fontWeight: 600,
          color: "var(--primary)",
          cursor: "pointer",
          transition: "opacity 0.25s, transform 0.25s",
          opacity: isVisible ? 0 : 1,
          pointerEvents: isVisible ? "none" : "auto",
          transform: isVisible ? "translateY(-6px)" : "translateY(0)",
        }}
      >
        <ChevronUp />
        Modules
      </button>

      {/* ── Sliding nav panel ── */}
      <div
        ref={navRef}
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          zIndex: 100,
          top: "var(--home-nav-offset)",
          transition: "transform 0.3s ease",
          transform: isVisible ? "translateY(0)" : "translateY(-105%)",
        }}
      >
        {/* ── Desktop ── */}
        <div
          style={{
            display: "none",   /* overridden by the global .sm-block below via a style tag */
            borderBottom: "1px solid #EBEEF4",
            background: "rgba(255,255,255,0.97)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 4px 20px rgba(20,26,58,0.07)",
          }}
          className="module-switcher-desktop"
        >
          <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "12px 24px" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
              {/* Grid of tabs */}
              <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "10px" }}>
                {MODULE_TABS.map((tab) => renderTab(tab))}
              </div>
              {/* Close button */}
              <button
                type="button"
                onClick={hide}
                aria-label="Hide module navigation"
                style={{ flexShrink: 0, marginTop: "2px", display: "flex", alignItems: "center", justifyContent: "center", width: "30px", height: "30px", borderRadius: "50%", border: "1px solid #EBEEF4", background: "#fff", color: "#6B7286", cursor: "pointer" }}
              >
                <CloseIcon />
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile bar ── */}
        <div
          style={{
            borderBottom: "1px solid #EBEEF4",
            background: "rgba(255,255,255,0.97)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 4px 20px rgba(20,26,58,0.07)",
          }}
          className="module-switcher-mobile"
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px" }}>
            <div style={{ minWidth: 0, flex: 1 }}>
              <p style={{ margin: 0, fontSize: "14px", fontWeight: 600, color: "#141A3A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {activeTab?.label ?? "Modules"}
              </p>
              {activeTab && (
                <p style={{ margin: "2px 0 0", fontSize: "11px", color: "var(--primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {activeTab.accent}
                </p>
              )}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0, marginLeft: "12px" }}>
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={isOpen}
                aria-controls="module-switcher-popup"
                style={{ display: "flex", alignItems: "center", gap: "5px", padding: "7px 12px", borderRadius: "999px", border: "1px solid var(--primary)", background: "var(--primary-soft)", color: "var(--primary)", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}
              >
                All modules <ChevronDown />
              </button>
              <button
                type="button"
                onClick={hide}
                aria-label="Hide module navigation"
                style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "30px", height: "30px", borderRadius: "50%", border: "1px solid #EBEEF4", background: "#fff", color: "#6B7286", cursor: "pointer", flexShrink: 0 }}
              >
                <CloseIcon />
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile popup ── */}
        {isOpen && (
          <>
            {/* Backdrop */}
            <button
              type="button"
              aria-label="Close services menu"
              onClick={() => setIsOpen(false)}
              style={{ position: "fixed", inset: 0, zIndex: 110, background: "rgba(20,26,58,0.4)", border: "none", cursor: "pointer" }}
            />
            {/* Panel */}
            <div
              id="module-switcher-popup"
              role="dialog"
              aria-modal
              aria-label="All modules"
              style={{
                position: "fixed",
                inset: "var(--home-nav-offset) 0 0",
                zIndex: 120,
                maxHeight: "calc(100vh - var(--home-nav-offset))",
                overflowY: "auto",
                background: "#fff",
                boxShadow: "0 8px 40px rgba(20,26,58,0.15)",
                borderRadius: "0 0 16px 16px",
              }}
            >
              {/* Panel header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderBottom: "1px solid #EBEEF4" }}>
                <span style={{ fontSize: "14px", fontWeight: 600, color: "#141A3A" }}>All modules</span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close"
                  style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "30px", height: "30px", borderRadius: "50%", border: "1px solid #EBEEF4", background: "#fff", color: "#6B7286", cursor: "pointer" }}
                >
                  <CloseIcon />
                </button>
              </div>
              {/* Tab grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", padding: "14px 16px" }}>
                {MODULE_TABS.map((tab) => renderTab(tab, () => setIsOpen(false)))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Responsive display rules — minimal global CSS, no Tailwind needed */}
      <style>{`
        @media (min-width: 640px) {
          .module-switcher-desktop { display: block !important; }
          .module-switcher-mobile  { display: none   !important; }
        }
      `}</style>
    </>
  );
}
