"use client";

/**
 * Task 1: GA4 tag — loads gtag.js once and sends page_view on every
 * client-side route change (Next.js App Router).
 *
 * Measurement ID is read from NEXT_PUBLIC_GA4_MEASUREMENT_ID.
 * TODO: set NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX in .env.local
 *       (replace with the real Measurement ID for property 555299002).
 */

import { useEffect, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Script from 'next/script';

const GA_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ?? '';

/** Thin wrapper around window.gtag — safe if GA hasn't loaded yet. */
export function gtag(...args: Parameters<Gtag.Gtag>) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag(...args);
  }
}

/** Task 2: fire a GA4 event. */
export function gaEvent(eventName: string, params?: Record<string, string | number | boolean>) {
  gtag('event', eventName, params ?? {});
}

function PageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!GA_ID) return;
    const url = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : '');
    gtag('event', 'page_view', {
      page_location: window.location.href,
      page_path: url,
    });
  }, [pathname, searchParams]);

  return null;
}

export default function GoogleAnalytics() {
  if (!GA_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}', { send_page_view: false });
        `}
      </Script>
      {/* Suspense required by useSearchParams */}
      <Suspense fallback={null}>
        <PageViewTracker />
      </Suspense>
    </>
  );
}
