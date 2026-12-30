import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import FaqList from '@/components/FaqList';
import { pageMeta, breadcrumbSchema, faqSchema, softwareSchema } from '@/lib/seo';
import '../pricing/pricing.css';

const DESCRIPTION =
  'Mobile attendance with face recognition for contract workers: GPS-validated check-in, earned wage access, leave management, and self-service — no fixed biometric hardware needed.';

export const metadata: Metadata = pageMeta({
  title: 'Mobile Attendance App with Face Recognition & GPS | Iddion',
  description: DESCRIPTION,
  path: '/worker-app',
  keywords: ['mobile attendance app for contract workers', 'face recognition mobile attendance', 'GPS attendance app India', 'contractor self service app'],
});

const features = [
  { t: "Face Recognition", d: "Selfie check-ins with liveness and anti-spoofing so the right person is at the right place, without shared PINs or proxy cards." },
  { t: "Contactless Attendance", d: "No extra hardware: people clock in on their own phones with QR, deep links, or geofenced zones you define." },
  { t: "Offline Sync", d: "Punches and proof are stored on-device when the network drops, then sync to the cloud automatically when you’re back online." },
  { t: "Employee Directory", d: "Roles, departments, cost centers, and rosters in one directory, so attendance rules and approvals stay consistent." },
  { t: "Secure Cloud Storage", d: "Encrypted logs and media retained for audits, with retention windows that fit your policy, not a spreadsheet export." },
  { t: "Fraud Prevention", d: "Rules and anomaly signals surface buddy punching, GPS spoofing, and repeat exceptions before payroll closes." },
];

const steps = [
  { t: "Open App", d: "Employee opens the app on-site, identity and policy context load automatically." },
  { t: "Face Scan", d: "A fast liveness-aware capture validates the person in seconds." },
  { t: "Captured", d: "Attendance marks with timestamp, location proof, and audit metadata." },
  { t: "Cloud Sync", d: "Events stream to HR, payroll, and rules engines as connectivity allows." },
  { t: "Dashboard", d: "Supervisors see live roster health, exceptions, and export-ready summaries." },
];

const benefits = [
  { t: "No Manual Entry", d: "Data flows automatically without spreadsheets." },
  { t: "Real-time Sync", d: "Changes reflect in HR systems instantly." },
  { t: "Centralized Data", d: "One source of truth for all locations." },
];

const teamPoints = [
  { t: "No Biometrics Required", d: "Save thousands on specialized hardware." },
  { t: "Easy Deployment", d: "Set up your entire in minutes." },
  { t: "Accurate Tracking", d: "Eliminate time theft with AI facial data." },
  { t: "Reduced Manual Work", d: "Automate 80% of attendance processing." },
];

const faqs = [
  { q: "What is a mobile attendance app for contract workers?", a: "A mobile attendance app lets workers mark attendance from a smartphone using face recognition and GPS validation, instead of a fixed biometric terminal. For contract workforces it solves the sites a gate can't serve — construction corridors, road projects, distributed depots — where attendance evidence is otherwise a paper muster." },
  { q: "How does it stop fake or proxy punches?", a: "Three checks run together: on-device face match against the enrolled identity, GPS validation against the site geofence, and timestamp verification. A punch outside the geofence, or by a face that doesn't match, is flagged rather than recorded." },
  { q: "Does it work without internet at remote sites?", a: "Punches and their verification data are captured on-device when the network drops and sync automatically once connectivity returns — which matters on project sites where coverage is unreliable." },
  { q: "Is mobile attendance valid for CLRA and statutory records?", a: "Yes. Mobile events carry worker identity, timestamp, and location into the same registers and reports as gate-based attendance, so Form V/XIII records and statutory filings are generated identically regardless of capture method." },
  { q: "Can workers use it for leave, payslips, and earned wages?", a: "Yes — the same app gives workers self-service access to attendance history, leave applications, payslips, and where enabled, earned wage access to withdraw wages already earned before payday." },
  { q: "What can supervisors do from the app?", a: "Approve exceptions, authorise overtime, view live team attendance across sites, and receive push escalations on threshold breaches — without logging into the desktop system." },
  { q: "Should we use mobile or fixed readers?", a: "Fixed readers suit high-density plant gates where throughput and physical enforcement matter — see face recognition attendance. Mobile suits moving or distributed sites. Most infrastructure clients run both on one platform, so a worker's identity and records stay unified whichever method captured the shift." },
  { q: "Does it require workers to own smartphones?", a: "Worker-owned devices are the common case for supervisory and skilled roles. For workforces where phone ownership is inconsistent, supervisor-operated capture on a shared device works the same way — the face match identifies the worker, not the phone." },
  { q: "How is location data handled?", a: "Location is captured at the moment of punch as verification evidence, not tracked continuously. Retention follows your policy, and handling aligns with DPDP Act obligations." },
  { q: "Which sites is mobile attendance best suited to?", a: "Infrastructure and metro construction, road and pipeline projects, distributed warehouses and depots, field service teams, and any BOCW-regulated worksite where the workforce moves between locations weekly and no fixed gate exists." },
];

export default function WorkerAppPage() {
  return (
    <div className="cp-page">
      <JsonLd data={[
        softwareSchema({ name: 'Iddion Worker App', description: DESCRIPTION, path: '/worker-app', features: features.map((f) => f.t) }),
        faqSchema(faqs),
        breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Worker App', path: '/worker-app' }]),
      ]} />
      <div className="cp-wrap">
        <nav className="cp-crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><span aria-current="page">Worker App</span></li>
          </ol>
        </nav>
        <section className="cp-hero">
          <span className="cp-eyebrow">Mobile Attendance App</span>
          <h1>Mobile Attendance App with Face Recognition</h1>
          <p className="cp-lede">GPS-validated face attendance for sites without fixed hardware — verified at punch-in, fed into CLMS payroll, with worker self-service for leave, payslips, and earned wages. For high-throughput plant gates where fixed biometric terminals are the right fit, see <a href="https://inops.tech/face-recognition-attendance">face recognition attendance</a>.</p>
          <div className="cp-hero-actions">
            <Link className="cp-btn cp-btn-primary" href="/contact" data-ga-event="book_demo_click">Book a Demo</Link>
            <Link className="cp-btn cp-btn-ghost" href="/clms/iddion-regx-modules/attendance-leave">Attendance module</Link>
          </div>
          <video src="/videos/mobile-app-hero.mp4" poster="/images/worker-app-hero.webp" autoPlay muted loop playsInline preload="metadata" aria-label="Mobile app for attendance and workforce self-service on the go" style={{ display: 'block', width: '100%', maxWidth: 720, margin: '2rem auto 0', borderRadius: 14 }} />
        </section>
      </div>

      <section className="cp-block cp-soft">
        <div className="cp-wrap">
          <p className="cp-kicker">Mobile attendance</p>
          <h2>Everything you need for accurate tracking</h2>
          <p className="cp-intro">Cut time theft and spreadsheet rework, face proof, contactless punches, offline resilience, and guardrails your auditors can follow.</p>
          <div className="cp-grid cp-g3">
            {features.map((x, i) => (
              <div className="cp-card" key={x.t}><h3>{x.t}</h3><p>{x.d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="cp-block">
        <div className="cp-wrap">
          <p className="cp-kicker">End to end flow</p>
          <h2>Simple. Verified. Everywhere.</h2>
          <p className="cp-intro">A five-step path from the first tap to live roster visibility—designed to run without manual rework.</p>
          <ol className="cp-steps">
            {steps.map((x) => (
              <li key={x.t}><h3>{x.t}</h3><p>{x.d}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="cp-block cp-soft">
        <div className="cp-wrap">
          <p className="cp-kicker">For Supervisors</p>
          <h2>Full Control Over Your Workforce</h2>
          <p className="cp-intro">The Manager Dashboard provides a bird&apos;s eye view of daily attendance across multiple locations. Filter by department, track overtime, and generate payroll-ready reports in one click.</p>
          <ul className="cp-checklist">
            <li>Live attendance feed with photo verification</li>
            <li>Customizable shift and holiday management</li>
            <li>Deep-drill down into employee history</li>
          </ul>
        </div>
      </section>
      <section className="cp-block">
        <div className="cp-wrap">
          <p className="cp-kicker">Ecosystem</p>
          <h2>Plug &amp; Play Integrations</h2>
          <p className="cp-intro">InOps Mobile Attendance connects effortlessly with your existing HR ecosystem, ensuring data flows where you need it most.</p>
          <p className="cp-intro">Mobile App and Custom SDK feed your Core HR System and Payroll Reports.</p>
          <div className="cp-grid cp-g3">
            {benefits.map((x, i) => (
              <div className="cp-card" key={x.t}><h3>{x.t}</h3><p>{x.d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="cp-block cp-soft">
        <div className="cp-wrap">
          <p className="cp-kicker">Operations-ready</p>
          <h2>Why Modern Teams Choose InOps Mobile Attendance</h2>
          <p className="cp-intro">Built for speed, accuracy, and enterprise-grade reliability.</p>
          <div className="cp-grid cp-g2">
            {teamPoints.map((x, i) => (
              <div className="cp-card" key={x.t}><h3>{x.t}</h3><p>{x.d}</p></div>
            ))}
          </div>
          <video src="/videos/smart-attendance-mobile.mp4" poster="/images/worker-app-preview.webp" autoPlay muted loop playsInline preload="metadata" aria-label="Mobile app screens showing attendance and activity" style={{ display: 'block', width: '100%', maxWidth: 720, margin: '2rem auto 0', borderRadius: 14 }} />
        </div>
      </section>
      <section className="cp-block">
        <div className="cp-wrap">
          <h2>Frequently asked questions</h2>
          <div className="cp-faq-list"><FaqList items={faqs} /></div>
        </div>
      </section>
      <section className="cp-cta">
        <div className="cp-wrap">
          <h2>Transform attendance management with a mobile-first solution</h2>
          <p>Start your 14-day free trial today.</p>
          <div className="cp-cta-row">
            <Link className="cp-btn cp-btn-primary" href="/contact">Get Started Now</Link>
            <Link className="cp-btn cp-btn-ghost" href="/contact" data-ga-event="book_demo_click">Schedule Demo</Link>
          </div>
          <p style={{ margin: '1rem 0 0' }}>Unlimited users · Instant setup · 14-day free trial</p>
        </div>
      </section>
    </div>
  );
}
