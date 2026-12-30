import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, faqSchema } from '@/lib/seo';
import type { Faq } from '@/lib/faqs';
import '../../app/pricing/pricing.css';

export type IndustryContent = {
  path: string;
  name: string;
  eyebrow: string;
  h1: string;
  lede: string;
  challengesTitle: string;
  challenges: { title: string; body: string }[];
  solutionTitle: string;
  solution: { title: string; body: string }[];
  faqTitle: string;
  faqs: Faq[];
  ctaTitle: string;
  ctaBody: string;
  /** Hardware tie-ins and sister pages. */
  related?: { label: string; href: string }[];
};

/**
 * Vertical landing page. Content only: no customer names and no unsourced figures.
 * Add a customer or a number only once it is approved and the source is on record.
 */
export default function IndustryPage({ c }: { c: IndustryContent }) {
  return (
    <div className="cp-page">
      <JsonLd data={[
        breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Industries', path: '/clms' }, { name: c.name, path: c.path }]),
        faqSchema(c.faqs),
      ]} />
      <div className="cp-wrap">
        <nav className="cp-crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/clms">Contract Labour Management</Link></li>
            <li><span aria-current="page">{c.name}</span></li>
          </ol>
        </nav>
        <section className="cp-hero" aria-labelledby="cp-h1">
          <span className="cp-eyebrow">{c.eyebrow}</span>
          <h1 id="cp-h1">{c.h1}</h1>
          <p className="cp-lede">{c.lede}</p>
          <div className="cp-hero-actions">
            <Link className="cp-btn cp-btn-primary" href="/contact" data-ga-event="book_demo_click">Book a demo</Link>
            <Link className="cp-btn cp-btn-ghost" href="/clms">See Iddion RegX</Link>
          </div>
        </section>
      </div>

      <section className="cp-block" aria-labelledby="cp-h-ch">
        <div className="cp-wrap">
          <p className="cp-kicker">The problem</p>
          <h2 id="cp-h-ch">{c.challengesTitle}</h2>
          <div className="cp-grid cp-g3">
            {c.challenges.map((x) => (
              <div className="cp-card" key={x.title}><h3>{x.title}</h3><p>{x.body}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="cp-block cp-soft" aria-labelledby="cp-h-sol">
        <div className="cp-wrap">
          <p className="cp-kicker">How Iddion RegX helps</p>
          <h2 id="cp-h-sol">{c.solutionTitle}</h2>
          <div className="cp-grid cp-g3">
            {c.solution.map((x) => (
              <div className="cp-card" key={x.title}><h3>{x.title}</h3><p>{x.body}</p></div>
            ))}
          </div>
          {c.related ? (
            <p className="cp-note">
              <strong>Related:</strong>
              {c.related.map((r, i) => (
                <span key={r.href}>{i ? ' · ' : ' '}<a href={r.href}>{r.label}</a></span>
              ))}
            </p>
          ) : null}
          <p className="cp-note">
            Iddion RegX is hardware-agnostic, so the readers and gates you already run can stay.
            See <Link href="/pricing">how it is priced</Link> or the <Link href="/hris">HRIS and payroll</Link> side of the platform.
          </p>
        </div>
      </section>

      <section className="cp-block" aria-labelledby="cp-h-faq">
        <div className="cp-wrap">
          <p className="cp-kicker">FAQs</p>
          <h2 id="cp-h-faq">{c.faqTitle}</h2>
          <div className="cp-faq">
            {c.faqs.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="cp-cta" aria-labelledby="cp-h-cta">
        <div className="cp-wrap">
          <h2 id="cp-h-cta">{c.ctaTitle}</h2>
          <p>{c.ctaBody}</p>
          <div className="cp-cta-row">
            <Link className="cp-btn cp-btn-primary" href="/contact" data-ga-event="book_demo_click">Book a demo</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
