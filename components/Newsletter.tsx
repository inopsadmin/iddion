'use client';

import { useState } from 'react';
import { getLeadContext } from '@/lib/attribution';
import { gaEvent } from './GoogleAnalytics';

/** Newsletter form. Sign-ups go to the team inbox and the CRM through /api/contact. */
export default function Newsletter() {
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);

  if (done) return <div style={{ color: '#FFFFFF' }}>Thanks, you are subscribed.</div>;

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setFailed(false);
        const email = String(new FormData(e.currentTarget).get('email') ?? '');
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: 'Newsletter subscriber', email, message: 'Newsletter sign-up', ...getLeadContext() }),
        }).catch(() => null);
        if (!res?.ok) return setFailed(true);
        gaEvent('generate_lead', { form_id: 'newsletter' });
        setDone(true);
      }}
      style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 4 }}
    >
      <label htmlFor="nl-email" className="sr-only">Work email</label>
      <input
        id="nl-email"
        name="email"
        type="email"
        required
        placeholder="Work email"
        style={{ flex: '1 1 220px', fontFamily: 'inherit', fontSize: 15, padding: '13px 18px', border: '1px solid #3A4166', background: '#1C2349', color: '#FFFFFF', borderRadius: 999, minHeight: 48 }}
      />
      <button type="submit" style={{ fontFamily: 'inherit', fontSize: 15, fontWeight: 600, background: '#FFFFFF', color: '#141A3A', border: 'none', borderRadius: 999, padding: '13px 24px', minHeight: 48, cursor: 'pointer' }}>
        Subscribe
      </button>
      {failed ? <p role="alert" style={{ color: '#FFFFFF', margin: 0 }}>That did not send. Please try again.</p> : null}
    </form>
  );
}
