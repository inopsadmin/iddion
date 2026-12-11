"use client";

/**
 * Shared primary CTA buttons — Task 11.
 * "Book a demo" links to DEMO_URL.
 * WhatsApp button links to WHATSAPP_URL.
 * Both fire GA4 events (Task 2) via data attributes picked up by the
 * event-delegation listener in GaEvents.tsx.
 *
 * TODO (Task 11 PENDING): confirm Book a demo destination and WhatsApp number.
 * Current values are taken from the existing FloatingActions component.
 */

/** Book a demo destination. Change here to update everywhere. */
const DEMO_URL = '/contact';

/** WhatsApp link (wa.me format). Change number here to update everywhere. */
// TODO: confirm WhatsApp number is correct (currently copied from FloatingActions.tsx)
const WHATSAPP_URL = 'https://wa.me/919986221151';

const WA_ICON = (
  <svg width="18" height="18" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M16.003 3C9.374 3 4 8.373 4 15.003c0 2.15.57 4.168 1.563 5.916L4 29l8.29-1.543A11.955 11.955 0 0 0 16.003 28C22.63 28 28 22.627 28 16c0-6.628-5.37-13-11.997-13Z" fill="#fff" />
    <path d="M16.003 5.4C10.696 5.4 6.4 9.696 6.4 15.003c0 1.975.58 3.816 1.58 5.36l.258.41-.984 3.587 3.69-.968.398.235a9.588 9.588 0 0 0 4.661 1.213C21.31 24.84 25.6 20.546 25.6 15.24c0-5.306-4.288-9.84-9.597-9.84Zm5.667 13.47c-.24.675-1.393 1.29-1.944 1.37-.497.073-1.126.103-1.818-.114-.418-.133-.954-.31-1.64-.607-2.887-1.247-4.773-4.166-4.917-4.358-.143-.19-1.165-1.55-1.165-2.957 0-1.408.738-2.1 1-2.376.262-.277.572-.346.763-.346.19 0 .382.002.549.01.176.008.412-.067.644.49.24.575.815 1.98.886 2.123.07.143.118.311.023.5-.09.188-.136.305-.27.47-.133.164-.28.367-.4.493-.134.14-.272.292-.117.573.155.28.688 1.135 1.477 1.839 1.015.904 1.871 1.185 2.152 1.319.28.133.443.111.607-.067.163-.177.7-.814.886-1.094.187-.28.374-.234.63-.14.258.093 1.637.772 1.918.913.28.14.466.21.535.326.07.115.07.668-.17 1.343Z" fill="#25D366" />
  </svg>
);

type Props = {
  /** Override the demo button label. Defaults to "Book a demo". */
  demoLabel?: string;
  /** Additional inline styles for the wrapper div. */
  style?: React.CSSProperties;
};

export default function CtaButtons({ demoLabel = 'Book a demo', style }: Props) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', ...style }}>
      {/* Book a demo */}
      <a
        href={DEMO_URL}
        data-ga-event="book_demo_click"
        data-ga-link-url={DEMO_URL}
        data-ga-link-text={demoLabel}
        style={{
          background: '#141A3A',
          color: '#FFFFFF',
          textDecoration: 'none',
          padding: '14px 26px',
          borderRadius: '999px',
          fontWeight: '500',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          minHeight: '48px',
          boxSizing: 'border-box',
          fontSize: '15px',
        }}
      >
        {demoLabel}
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>

      {/* WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        data-ga-event="whatsapp_click"
        data-ga-link-url={WHATSAPP_URL}
        data-ga-link-text="WhatsApp"
        aria-label="Chat on WhatsApp"
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '999px',
          background: '#25D366',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 8px rgba(37,211,102,0.35)',
          flexShrink: 0,
        }}
      >
        {WA_ICON}
      </a>
    </div>
  );
}
