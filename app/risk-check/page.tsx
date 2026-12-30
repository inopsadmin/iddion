import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import FaqList from '@/components/FaqList';
import { pageMeta, breadcrumbSchema, faqSchema } from '@/lib/seo';
import BookingForm from './BookingForm';
import '../pricing/pricing.css';
import './risk-check.css';

export const metadata: Metadata = pageMeta({
  title: 'CLRA & Labour Code Compliance Audit | Principal Employers',
  description:
    'CLRA compliance audit built for principal employers — contractor licence validity, Form V/XIII accuracy, statutory register review, and principal-employer liability exposure assessment across industrial plants.',
  path: '/risk-check',
  keywords: ['CLRA compliance audit India', 'contract labour compliance', 'principal employer compliance', 'Form V Form XIII review', 'contractor compliance audit'],
});

const problems = [
  { t: "Manual Compliance Tracking", d: "Contractor obligations tracked across scattered spreadsheets." },
  { t: "Compliance Risk", d: "Statutory gaps go unnoticed until an inspection occurs." },
  { t: "Unclear Ownership", d: "No clarity on principal employer versus contractor obligations." },
  { t: "Poor Documentation", d: "Licenses and registers are incomplete or out of date." },
  { t: "No Early Warning", d: "Risk is discovered only after a notice is issued." },
  { t: "Fragmented Oversight", d: "Different sites follow different compliance standards." },
];

const steps = [
  { t: "Assess", d: "Contractor documentation and statutory obligations are reviewed." },
  { t: "Score", d: "Gaps are scored against a structured CLRA risk framework." },
  { t: "Remediate", d: "Prioritised recommendations close the highest-risk gaps." },
  { t: "Certify", d: "An audit-ready report documents the final compliance posture." },
];

const capabilities = [
  { t: "Contractor Documentation Review", d: "Licenses, registers and records checked for completeness." },
  { t: "Principal Employer Compliance", d: "Coverage mapped against principal employer duties." },
  { t: "Gap Analysis", d: "Every gap identified, ranked, and explained." },
  { t: "Risk Scorecard", d: "A single, comparable score across sites and vendors." },
  { t: "Labour Law Compliance Report", d: "Documentation prepared for internal or statutory audits." },
];

const outcomes = [
  { v: "100%", l: "Sites Assessed" },
  { v: "30+", l: "Compliance Checkpoints" },
  { v: "Scored", l: "Risk Report" },
  { v: "100%", l: "Audit-ready Docs" },
];

const industries = [
  { t: "Manufacturing", d: "High-volume plants running multi-shift contract workforces." },
  { t: "Automotive", d: "Tier-1 and OEM plants with strict access and safety controls." },
  { t: "Electronics", d: "Cleanroom and assembly sites with tight identity controls." },
  { t: "Warehousing", d: "Distributed logistics hubs with high workforce turnover." },
  { t: "Engineering", d: "Project sites with rotating, multi-vendor contractor pools." },
  { t: "Industrial Parks", d: "Multi-tenant campuses needing shared access governance." },
];

const journey = [
  { t: "Consultation", d: "Understand your operational requirements and workforce scale." },
  { t: "Assessment", d: "Current-state review of workforce, compliance and infrastructure." },
  { t: "Proposal", d: "A scoped rollout plan aligned to your sites and timelines." },
  { t: "Deployment", d: "Services go live across sites with minimal operational disruption." },
  { t: "Ongoing Support", d: "Continuous monitoring, compliance tracking and dedicated support." },
];

const faqs = [
  { q: "What is a CLRA compliance audit?", a: "A CLRA compliance audit reviews a principal employer's contract labour operations against the Contract Labour (Regulation & Abolition) Act and applicable state rules: contractor licences and headcount caps, statutory registers, wage and attendance records, statutory remittance evidence, and welfare obligations. It produces a scored gap report with prioritised remediation, not just a list of findings." },
  { q: "What does the audit actually cover?", a: "Contractor licence validity and cap headroom per establishment; Form V and Form XIII register completeness; wage records and minimum-wage compliance; attendance and OT records; PF/ESI remittance evidence from contractors; welfare facility obligations; and whether gate-level controls can actually enforce what your policy claims. Gaps are ranked by exposure, not listed alphabetically." },
  { q: "Who is responsible when a contractor doesn't comply — us or them?", a: "Both, but the exposure lands differently. Under CLRA the principal employer carries responsibility for ensuring contractors meet obligations and can be liable for defaults such as unpaid wages or statutory dues. That asymmetry is why the audit maps every obligation to an owner — it's usually the single most useful output for a plant that has never separated the two." },
  { q: "How long does an assessment take?", a: "Site assessment and documentation review typically complete in days rather than weeks, with duration scaling by site count, contractor count, and how much documentation is retrievable. Multi-site engagements run site-by-site with a consolidated scorecard at the end." },
  { q: "Do you help fix the gaps you find?", a: "Yes. The report prioritises remediation by risk, and where gaps are structural — registers reconstructed monthly instead of maintained live, licences tracked in spreadsheets, no gate-level enforcement — remediation may mean process or system change rather than paperwork. Those recommendations map to CLRA compliance software capabilities where automation is the fix." },
  { q: "Is this useful ahead of a labour department inspection?", a: "That's the common trigger. The audit surfaces what an inspector would find, in the same order they'd find it, while you still have time to close it. For PSU and defence sites facing CVC or CAG-style scrutiny, the certified report also documents that due diligence was performed." },
  { q: "Will you tell us we need to buy your software?", a: "Not necessarily. Many findings are process and documentation issues fixable without any system. The audit's job is to tell you where you stand — where automation is genuinely the fix, the report says so and explains why; where it isn't, it doesn't." },
  { q: "What's the difference between this and our internal compliance review?", a: "Internal reviews check whether documents exist. This checks whether the documents are current, whether they reconcile against actual attendance and wage data, and whether the controls they describe are enforceable at the gate. Most failures we find aren't missing paperwork — they're timing failures, where records are reconstructed after the fact rather than maintained as events happen." },
  { q: "Do you audit our contractors directly?", a: "The audit reviews contractor documentation and compliance evidence as held and required by you as principal employer. Direct contractor engagement — collecting missing licences, remittance proofs, or registers — can be included in scope where you want the gaps closed rather than just identified." },
  { q: "Is the audit report legal advice?", a: "No. The audit assesses compliance posture against statutory requirements and industry practice, and is intended to support your legal and compliance teams' decisions rather than replace them. Specific legal positions should be confirmed with counsel." },
  { q: "How often should a compliance audit run?", a: "Annually as a baseline, plus after any material change — a new contractor, a site expansion, a shutdown with surge workforce, or a change in state rules. Sites running automated registers need it less often, because the underlying records stay current by design rather than by effort." },
];

export default function RiskCheckPage() {
  return (
    <div className="cp-page">
      <JsonLd data={[
        faqSchema(faqs),
        breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'CLRA Compliance Audit', path: '/risk-check' }]),
      ]} />
      <div className="cp-wrap">
        <nav className="cp-crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><span aria-current="page">CLRA Compliance Audit</span></li>
          </ol>
        </nav>
        <section className="cp-hero">
          <span className="cp-eyebrow">Compliance / Risk Check</span>
          <h1>CLRA &amp; Labour Code Compliance Audit for Principal Employers</h1>
          <p className="cp-lede">We review your contractor registers, Form V and Form XIII filings, contractor licence validity, and principal-employer statutory obligations under CLRA — and deliver a scored gap report with a prioritised action plan before your next labour inspection.</p>
          <div className="cp-hero-actions">
            <a className="cp-btn cp-btn-primary" href="#book" data-ga-event="book_demo_click">Schedule an Audit</a>
            <a className="cp-btn cp-btn-ghost" href="#book">Talk to an Expert</a>
          </div>
        </section>
      </div>

      <section className="cp-block cp-soft">
        <div className="cp-wrap">
          <p className="cp-kicker">The Operational Problem</p>
          <h2>What breaks today, before CLRA Compliance Audit is in place</h2>
          <p className="cp-intro">The gaps operations, HR and security teams run into most often across industrial and multi-site environments.</p>
          <div className="cp-grid cp-g3">
            {problems.map((x) => (
              <div className="cp-card" key={x.t}><h3>{x.t}</h3><p>{x.d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="cp-block">
        <div className="cp-wrap">
          <p className="cp-kicker">How it works</p>
          <h2>From intake to a cleared, compliant outcome</h2>
          <p className="cp-intro">A structured four-step workflow, built to run consistently across every site.</p>
          <ol className="cp-steps">
            {steps.map((x) => (
              <li key={x.t}><h3>{x.t}</h3><p>{x.d}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="cp-block cp-soft">
        <div className="cp-wrap">
          <p className="cp-kicker">Capabilities</p>
          <h2>Everything the service runs on</h2>
          <p className="cp-intro">Built as modular capabilities that plug directly into existing onboarding and compliance workflows.</p>
          <div className="cp-grid cp-g3">
            {capabilities.map((x) => (
              <div className="cp-card" key={x.t}><h3>{x.t}</h3><p>{x.d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="cp-block">
        <div className="cp-wrap">
          <p className="cp-kicker">Business Outcomes</p>
          <h2>What changes on the ground</h2>
          <p className="cp-intro">Outcomes reported by enterprises running CLRA Compliance Audit across their industrial and contract workforce operations.</p>
          <div className="cp-grid cp-g4">
            {outcomes.map((x) => (
              <div className="cp-card cp-stat" key={x.l}><strong>{x.v}</strong><p>{x.l}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="cp-block cp-soft">
        <div className="cp-wrap">
          <p className="cp-kicker">Industries</p>
          <h2>Built for high-volume industrial operations</h2>
          <p className="cp-intro">Deployed across manufacturing, automotive, electronics, logistics and multi-tenant industrial environments.</p>
          <div className="cp-grid cp-g3">
            {industries.map((x) => (
              <div className="cp-card" key={x.t}><h3>{x.t}</h3><p>{x.d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="cp-block">
        <div className="cp-wrap">
          <p className="cp-kicker">Why InOps</p>
          <h2>The shift from manual to managed</h2>
          <p className="cp-intro">A side-by-side view of how CLRA Compliance Audit changes day-to-day operations.</p>
          <div className="cp-grid cp-g2">
            <div className="cp-card">
              <h3>Manual &amp; Fragmented</h3>
              <ul>
                <li>Compliance tracked in spreadsheets</li>
                <li>Gaps found only at inspection</li>
                <li>Owner unclear between employer &amp; vendor</li>
                <li>Documentation incomplete or stale</li>
                <li>No comparable risk score across sites</li>
              </ul>
            </div>
            <div className="cp-card">
              <h3>Digital &amp; Managed</h3>
              <ul>
                <li>Structured CLRA Compliance Audit framework</li>
                <li>Gaps surfaced before any inspection</li>
                <li>Obligations mapped and assigned clearly</li>
                <li>Documentation reviewed and refreshed</li>
                <li>Single risk scorecard across all sites</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="cp-block cp-soft">
        <div className="cp-wrap">
          <p className="cp-kicker">Customer Journey</p>
          <h2>How an engagement typically unfolds</h2>
          <p className="cp-intro">A consistent path from first assessment to ongoing, supported operations.</p>
          <ol className="cp-steps">
            {journey.map((x) => (
              <li key={x.t}><h3>{x.t}</h3><p>{x.d}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="cp-block">
        <div className="cp-wrap">
          <p className="cp-kicker">FAQ</p>
          <h2>Common questions from operations &amp; compliance teams</h2>
          <FaqList items={faqs} />
        </div>
      </section>
      <section className="cp-cta" id="book">
        <div className="cp-wrap">
          <h2>Need CLRA Compliance Audit?</h2>
          <p>Our compliance consultants can scope a CLRA Compliance audit plan for your sites.</p>
          <BookingForm />
          <p className="related">
            Related: <Link href="/resources/clra-checklist">CLRA checklist</Link> · <Link href="/clms">Contract Labour Management</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
