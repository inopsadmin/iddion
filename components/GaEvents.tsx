"use client";

/**
 * Task 2: GA4 event delegation.
 * Attaches ONE document-level listener that fires GA4 events for:
 *   book_demo_click  — any element with data-ga-event="book_demo_click"
 *   whatsapp_click   — any wa.me / api.whatsapp.com link
 *   phone_click      — any tel: link
 *   email_click      — any mailto: link
 *
 * generate_lead is fired programmatically from the form submit handler
 * in app/contact/page.tsx and components/FloatingActions.tsx after a
 * successful API response — NOT here.
 *
 * To add tracking to a button/link, set:
 *   data-ga-event="book_demo_click"
 *   data-ga-link-url="<url>"       (optional, falls back to href)
 *   data-ga-link-text="<label>"    (optional, falls back to innerText)
 */

import { useEffect } from 'react';
import { gaEvent } from './GoogleAnalytics';

export default function GaEvents() {
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = (e.target as HTMLElement).closest('a, button') as HTMLElement | null;
      if (!target) return;

      const href = (target as HTMLAnchorElement).href ?? '';
      const linkText = (target.dataset.gaLinkText ?? target.textContent ?? '').trim().slice(0, 100);
      const linkUrl = target.dataset.gaLinkUrl ?? href;
      const pageLocation = window.location.href;

      // Explicit data-ga-event attribute (e.g. Book a demo, any custom button)
      const explicitEvent = target.dataset.gaEvent;
      if (explicitEvent) {
        gaEvent(explicitEvent, { link_url: linkUrl, link_text: linkText, page_location: pageLocation });
        return;
      }

      // WhatsApp links
      if (/wa\.me|api\.whatsapp\.com/.test(href)) {
        gaEvent('whatsapp_click', { link_url: href, link_text: linkText, page_location: pageLocation });
        return;
      }

      // Phone links
      if (href.startsWith('tel:')) {
        gaEvent('phone_click', { link_url: href, link_text: linkText, page_location: pageLocation });
        return;
      }

      // Email links
      if (href.startsWith('mailto:')) {
        gaEvent('email_click', { link_url: href, link_text: linkText, page_location: pageLocation });
        return;
      }
    }

    document.addEventListener('click', handleClick, { capture: true });
    return () => document.removeEventListener('click', handleClick, { capture: true });
  }, []);

  return null;
}
