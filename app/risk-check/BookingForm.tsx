'use client';

import { useState } from 'react';
import { gaEvent } from '@/components/GoogleAnalytics';
import { getLeadContext } from '@/lib/attribution';

const FIELDS = [
  { name: 'name', label: 'Full name', type: 'text', required: true },
  { name: 'email', label: 'Work email', type: 'email', required: true },
  { name: 'company', label: 'Company', type: 'text', required: false },
  { name: 'phone', label: 'Phone', type: 'tel', required: false },
];

/** Audit booking. Posts to the same /api/contact route as the contact page, labelled as an audit request. */
export default function BookingForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, message: `CLRA compliance audit request\n\n${data.message}`, ...getLeadContext() }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error ?? 'Something went wrong.');
      gaEvent('generate_lead', { form_id: 'clra-audit', page_location: window.location.href });
      gaEvent('demo_booked', { form_id: 'clra-audit' });
      setStatus('sent');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('idle');
    }
  }

  if (status === 'sent') return <p role="status">Thank you. We have your audit request and will be in touch.</p>;

  return (
    <form className="booking" onSubmit={submit}>
      {FIELDS.map((f) => (
        <label key={f.name}>
          {f.label}
          <input name={f.name} type={f.type} required={f.required} />
        </label>
      ))}
      <label className="wide">
        Sites, contractors and what you want checked
        <textarea name="message" rows={4} required />
      </label>
      {error ? <p className="wide" role="alert">{error}</p> : null}
      <button className="cp-btn cp-btn-primary" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Schedule Assessment'}
      </button>
    </form>
  );
}
