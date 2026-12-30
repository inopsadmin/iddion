"use client";

import { useEffect, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Script from 'next/script';
import { GROUP_DOMAINS } from '@/lib/attribution';

const GA_ID = 'G-082T5RM336';
/** Set to one measurement ID shared by inops.tech, iddion.com and sambal.work for cross-domain reports. */
const GA_GROUP_ID = process.env.NEXT_PUBLIC_GA_GROUP_ID;

/** Thin wrapper around window.gtag — safe if GA hasn't loaded yet. */
export function gtag(...args: Parameters<Gtag.Gtag>) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag(...args);
  }
}

/** Fire a GA4 event. */
export function gaEvent(eventName: string, params?: Record<string, string | number | boolean>) {
  gtag('event', eventName, params ?? {});
}

function PageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const url = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : '');
    gtag('event', 'page_view', {
      page_location: window.location.href,
      page_path: url,
    });
  }, [pathname, searchParams]);

  return null;
}

export default function GoogleAnalytics() {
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
          gtag('set', 'linker', { domains: ${JSON.stringify(GROUP_DOMAINS)} });
          gtag('js', new Date());
          gtag('config', '${GA_ID}', { send_page_view: false });
          ${GA_GROUP_ID ? `gtag('config', ${JSON.stringify(GA_GROUP_ID)}, { send_page_view: false });` : ''}
        `}
      </Script>
      <Suspense fallback={null}>
        <PageViewTracker />
      </Suspense>
    </>
  );
}
