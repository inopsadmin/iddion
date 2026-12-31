"use client";

/**
 * Task 2: GA4 event delegation.
 * Attaches ONE document-level listener that fires GA4 events for:
 *   book_demo_click  — any element with data-ga-event="book_demo_click"
 *   whatsapp_click   — any wa.me / api.whatsapp.com link
 *   phone_click      — any tel: link
 *   email_click      — any mailto: link
 *
 * ui_click fires for EVERY link, button and FAQ toggle, with the text clicked, the
 * page and the part of the page it sits in.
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
import { withCampaign } from '@/lib/attribution';

/** Which part of the page was clicked: header, footer, or the section's id or heading. */
function clickArea(el: HTMLElement): string {
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  const section = el.closest('section');
  if (!section) return 'page';
  return (section.id || section.querySelector('h1, h2')?.textContent || 'section').trim().slice(0, 100);
}

export default function GaEvents() {
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = (e.target as HTMLElement).closest('a, button, summary') as HTMLElement | null;
      if (!target) return;

      let href = (target as HTMLAnchorElement).href ?? '';
      if (/^https?:/.test(href)) {
        const tagged = withCampaign(href);
        if (tagged !== href) (target as HTMLAnchorElement).href = href = tagged;
      }
      const linkText = (target.dataset.gaLinkText ?? target.textContent ?? '').trim().slice(0, 100);
      const linkUrl = target.dataset.gaLinkUrl ?? href;
      const pageLocation = window.location.href;

      gaEvent('ui_click', {
        click_text: linkText || target.getAttribute('aria-label') || '(no text)',
        click_area: clickArea(target),
        click_page: window.location.pathname,
        link_url: linkUrl.slice(0, 100),
      });

      // Explicit data-ga-event attribute (e.g. Book a demo, any custom button)
      const explicitEvent = target.dataset.gaEvent;
      if (explicitEvent) {
        gaEvent(explicitEvent, { link_url: linkUrl, link_text: linkText, page_location: pageLocation });
        return;
      }

      // Any internal link to the contact page is a demo request (nav, hero, footer, module CTAs)
      try {
        const u = new URL(href, window.location.href);
        if (u.origin === window.location.origin && /^\/contact\/?$/.test(u.pathname)) {
          gaEvent('book_demo_click', { link_url: href, link_text: linkText, page_location: pageLocation });
          return;
        }
      } catch { /* not a URL */ }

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
