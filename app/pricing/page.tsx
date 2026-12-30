import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { pageMeta, breadcrumbSchema } from '@/lib/seo';
import './pricing.css';

export const metadata: Metadata = pageMeta({
  title: 'CLMS Software Pricing in India | Iddion RegX by InOps',
  description:
    'How Iddion RegX contract labour management software (CLMS) is priced in India: the cost factors, deployment and integration considerations, hardware costs, and how to request a quote from InOps.',
  path: '/pricing',
});

export default function PricingPage() {
  return (
    <div className="cp-page">
      <JsonLd data={[
        breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Contract Labour Management', path: '/clms' }, { name: 'Pricing', path: '/pricing' }]),
      ]} />
      <div className="cp-wrap">
        <nav className="cp-crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/clms">Contract Labour Management</Link></li>
            <li><span aria-current="page">Pricing</span></li>
          </ol>
        </nav>
        <section className="cp-hero" aria-labelledby="cp-h1">
          <span className="cp-eyebrow">Iddion RegX · Pricing</span>
          <h1 id="cp-h1">CLMS Software Pricing in India</h1>
          <p className="cp-lede">Iddion RegX, InOps&apos;s contract labour management system, is quoted for each deployment rather than sold from a public price list. What you pay depends on how many contract workers and sites you manage, the modules you choose, where the system is hosted, what it connects to, and whether you need gate or biometric hardware.</p>
          <div className="cp-hero-actions">
            <Link
              className="cp-btn cp-btn-primary"
              href="/contact"
            >
              Get a Quote
            </Link>
            <Link className="cp-btn cp-btn-ghost" href="/contact" data-ga-event="book_demo_click">Book a demo</Link>
          </div>
          <p className="cp-hero-note">This page explains how pricing is worked out. It does not publish rates; a quote applies only when InOps issues it to you in writing.</p>
        </section>
      </div>

      <section className="cp-block" aria-labelledby="cp-h-why">
        <div className="cp-wrap">
          <p className="cp-kicker">How pricing works</p>
          <h2 id="cp-h-why">Why a CLMS is quoted, not listed</h2>
          <p className="cp-intro">A contract labour management system sits between your gates, your contractors, your payroll and your compliance records. Two plants with the same headcount can need very different setups: one may use a hosted system with a few modules, another an on-premises system with gate hardware and integrations at every site. A scoped quote reflects what you actually deploy.</p>
          <div className="cp-grid cp-g3">
            <div className="cp-card"><h3>Software</h3><p>Iddion RegX itself: the modules you choose, for the workforce and sites in scope.</p></div>
            <div className="cp-card"><h3>Services</h3><p>Implementation, configuration, data migration, integrations, training and ongoing support.</p></div>
            <div className="cp-card"><h3>Hardware</h3><p>Any biometric terminals, gate barriers, kiosks and accessories, with installation and maintenance, quoted separately.</p></div>
          </div>
        </div>
      </section>

      <section className="cp-block cp-soft" aria-labelledby="cp-h-factors">
        <div className="cp-wrap">
          <p className="cp-kicker">Cost factors</p>
          <h2 id="cp-h-factors">What affects the price of Iddion RegX</h2>
          <p className="cp-intro">These are the inputs a quote is built from. The more of them you can share up front, the faster and more accurate the quote.</p>
          <div className="cp-grid cp-g3">
            <div className="cp-card"><span className="cp-num" aria-hidden="true">1</span><h3>Contract workforce size</h3><p>How many contract workers and contractors the system will manage, including seasonal peaks.</p></div>
            <div className="cp-card"><span className="cp-num" aria-hidden="true">2</span><h3>Sites and gates</h3><p>The number of plants, offices or project sites, and the entry points at each, in this phase and later ones.</p></div>
            <div className="cp-card"><span className="cp-num" aria-hidden="true">3</span><h3>Hosting</h3><p>A hosted deployment, or on-premises in your own data centre, where your IT team typically provides servers, network, operating system, database and backups.</p></div>
            <div className="cp-card"><span className="cp-num" aria-hidden="true">4</span><h3>Integrations</h3><p>Connections to your ERP, payroll, HR or access-control systems, and how data needs to flow between them.</p></div>
            <div className="cp-card"><span className="cp-num" aria-hidden="true">5</span><h3>Data migration</h3><p>Moving contractor, worker, licence and attendance records from spreadsheets or an existing system.</p></div>
            <div className="cp-card"><span className="cp-num" aria-hidden="true">6</span><h3>Support and maintenance</h3><p>Ongoing support and annual maintenance for the application, plus on-site engineers if your operations need them.</p></div>
          </div>
          <div className="cp-card" style={{ marginTop: "1rem" }}>
            <span className="cp-num" aria-hidden="true">7</span>
            <h3>Modules you choose</h3>
            <p>Iddion RegX is modular, so you can start with the modules you need and add others later. Available modules:</p>
            <ul className="cp-modules">
              <li><a href="/clms/iddion-regx-modules/attendance-leave">Attendance management</a></li>
              <li><a href="/clms/iddion-regx-modules/wage-payroll">Contractor payroll</a></li>
              <li><a href="/clms/iddion-regx-modules/contractor-management">Vendor and contractor management</a></li>
              <li><a href="/clms/iddion-regx-modules/cxo-dashboard">HR dashboard and workforce analytics</a></li>
              <li><a href="/clms/iddion-regx-modules/background-verification">Worker verification and BGV</a></li>
              <li><a href="/clms/iddion-regx-modules/ai-assistance">AI assistance</a></li>
              <li><a href="/clms/iddion-regx-modules/compliance-report">Compliance management and registers</a></li>
              <li><a href="/clms/iddion-regx-modules/challan-reconciliation">Challan reconciliation</a></li>
              <li><a href="/clms/iddion-regx-modules/gate-compliance">Gate compliance and auto-blocking</a></li>
              <li><a href="/clms/iddion-regx-modules/onboarding-offboarding">Contractor onboarding and offboarding</a></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cp-block" aria-labelledby="cp-h-quote">
        <div className="cp-wrap">
          <p className="cp-kicker">Inside a quote</p>
          <h2 id="cp-h-quote">What an Iddion RegX quote typically covers</h2>
          <p className="cp-intro">Every line depends on your scope, and not every quote has every line. The commercial model, for example a one-time licence with annual maintenance or a recurring fee, is set out in the quote for your deployment.</p>
          <div className="cp-table-wrap">
            <table>
              <caption className="cp-sr">Typical line items in an Iddion RegX quote</caption>
              <thead><tr><th scope="col">Line item</th><th scope="col">What it covers</th><th scope="col">Mainly depends on</th></tr></thead>
              <tbody>
                <tr><th scope="row">Software</th><td>Use of Iddion RegX and the modules in scope</td><td>Workforce size, sites, modules, hosting</td></tr>
                <tr><th scope="row">Implementation</th><td>Setup and configuration of your sites, contractors, shifts and rules</td><td>Sites, modules, how much your rules vary by site</td></tr>
                <tr><th scope="row">Data migration</th><td>Importing existing contractor, worker and licence records</td><td>Data volume and the quality of current records</td></tr>
                <tr><th scope="row">Integrations</th><td>Connecting to ERP, payroll, HR or access-control systems</td><td>Number of systems and the data each one exchanges</td></tr>
                <tr><th scope="row">Training</th><td>Training for HR, compliance, security and plant teams</td><td>Number of sites and user groups</td></tr>
                <tr><th scope="row">Hardware</th><td>Terminals, barriers, kiosks, accessories and installation</td><td>Gates, throughput, existing devices</td></tr>
                <tr><th scope="row">Support and maintenance</th><td>Ongoing application support and annual maintenance</td><td>Support coverage and any on-site engineers</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="cp-block cp-soft" aria-labelledby="cp-h-impl">
        <div className="cp-wrap">
          <p className="cp-kicker">Implementation and integration</p>
          <h2 id="cp-h-impl">What to plan for before rollout</h2>
          <p className="cp-intro">Most of the effort in a CLMS rollout goes into getting sites, data and connections ready. Settling these points early keeps the quote and the project plan accurate.</p>
          <div className="cp-grid cp-g2">
            <div className="cp-card"><h3>Phasing across sites</h3><p>Multi-plant organisations can roll out site by site, so each plant moves when it is ready. The order and timing of each phase are agreed in the project plan, and the timeline depends on your sites, modules, integrations and data readiness.</p></div>
            <div className="cp-card"><h3>On-premises prerequisites</h3><ul><li>Servers sized to your workforce and sites, provided by your IT team</li><li>Network, operating system, database and backup ownership agreed</li><li>Secure remote access for application support, such as a VPN</li><li>Time for your security and infrastructure review</li></ul></div>
            <div className="cp-card"><h3>Data readiness</h3><ul><li>Contractor master list, with licence and work-order details</li><li>Worker records and identity documents</li><li>Shift, overtime and wage rules for each site</li><li>Historical attendance, if it needs to carry over</li></ul></div>
            <div className="cp-card"><h3>Systems to connect</h3><p>List the ERP, payroll, HR and access-control systems Iddion RegX must exchange data with, and which system is the source of truth for each record. Each integration is scoped separately in the quote.</p><p>See how RegX and an HR system fit together: <a href="https://inops.tech/blog/clms-vs-hrms-difference">CLMS vs HRMS</a> and <a href="/hris">Iddion HRIS</a>.</p></div>
          </div>
        </div>
      </section>

      <section className="cp-block" aria-labelledby="cp-h-hw">
        <div className="cp-wrap">
          <p className="cp-kicker">Hardware costs</p>
          <h2 id="cp-h-hw">Biometric and gate hardware is priced separately</h2>
          <p className="cp-intro">You may not need new hardware at all. Iddion RegX works with ZKTeco face and fingerprint terminals, CCTV-based attendance, QR code readers and card systems, so compatible devices you already own can often stay. Where new hardware is needed, InOps supplies and installs it, and each item appears on your quote as its own line.</p>
          <div className="cp-grid cp-g3">
            <div className="cp-card"><h3>Attendance terminals</h3><p><a href="https://inops.tech/face-recognition-attendance">Face readers</a> and <a href="https://inops.tech/biometric-devices">biometric devices</a>, sized to gate throughput and shift changes.</p></div>
            <div className="cp-card"><h3>Gate barriers</h3><p><a href="https://inops.tech/turnstiles-access">Turnstiles and gate access control</a> where entry needs to be physically controlled.</p></div>
            <div className="cp-card"><h3>Kiosks and accessories</h3><p><a href="https://inops.tech/self-service-kiosk">Self-service kiosks</a> and <a href="https://inops.tech/accessories">accessories</a> such as mounts and enclosures.</p></div>
            <div className="cp-card"><h3>Camera and mobile options</h3><p><a href="https://inops.tech/cctv-attendance">CCTV attendance</a> and the <a href="https://inops.tech/mobile-app-attendance">mobile app</a> can reduce the number of dedicated terminals at some sites.</p></div>
            <div className="cp-card"><h3>Installation</h3><p>Site survey, cabling, mounting and commissioning, which vary with each gate&apos;s layout.</p></div>
            <div className="cp-card"><h3>Device maintenance</h3><p>Ongoing upkeep through a <a href="https://inops.tech/services/biometric-amc">biometric AMC</a>, quoted separately from software support.</p></div>
          </div>
          <p className="cp-note"><strong>Note:</strong> optional gate hardware and annual maintenance (AMC) are quoted separately by <a href="https://inops.tech">InOps</a>.</p>
          <p className="cp-note"><strong>Tip:</strong> include the make, model and number of your current devices when you ask for a quote, so compatibility can be checked before any new hardware is priced.</p>
        </div>
      </section>

      <section className="cp-block cp-soft" aria-labelledby="cp-h-compare">
        <div className="cp-wrap">
          <p className="cp-kicker">Comparing quotes</p>
          <h2 id="cp-h-compare">Questions to ask any CLMS vendor</h2>
          <p className="cp-intro">Whichever system you choose, these questions make quotes comparable and avoid surprises after go-live.</p>
          <ul className="cp-checklist">
            <li>What exactly does the software fee cover, and for how many workers and sites?</li>
            <li>Which costs are one-time, and which recur every year?</li>
            <li>Are implementation, data migration and training included or extra?</li>
            <li>How is each integration scoped and priced?</li>
            <li>What does annual support or maintenance cover, and during what hours?</li>
            <li>Which of our existing devices can we keep?</li>
            <li>What happens to cost when we add sites, modules or workers?</li>
            <li>Who owns the servers, backups and security patches if we host on-premises?</li>
          </ul>
        </div>
      </section>

      <section className="cp-block" aria-labelledby="cp-h-steps">
        <div className="cp-wrap">
          <p className="cp-kicker">Getting a quote</p>
          <h2 id="cp-h-steps">How to get an Iddion RegX quote</h2>
          <ol className="cp-steps">
            <li><h3>Contact us</h3><p><a href="/contact">Fill in the contact form</a> with the details below and we&apos;ll follow up within one business day.</p></li>
            <li><h3>Scoping call</h3><p>The InOps team follows up to understand your sites, contractors and compliance needs.</p></li>
            <li><h3>Demo</h3><p>See the modules you&apos;re considering, mapped to your own workflow.</p></li>
            <li><h3>Written quote</h3><p>You receive a quote with each line item set out.</p></li>
          </ol>
          <div className="cp-card" style={{ marginTop: "1.5rem" }}>
            <h3>What to include in your email</h3>
            <ul>
              <li>Number of sites, and which you would start with</li>
              <li>Approximate number of contract workers and contractors</li>
              <li>Modules you&apos;re interested in</li>
              <li>Hosted or on-premises preference</li>
              <li>Systems to integrate (ERP, payroll, HR, access control)</li>
              <li>Existing biometric or gate devices (make, model, count)</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cp-block cp-soft" aria-labelledby="cp-h-faq">
        <div className="cp-wrap">
          <p className="cp-kicker">FAQs</p>
          <h2 id="cp-h-faq">CLMS pricing questions</h2>
          <div className="cp-faq">
            <details><summary>Does InOps publish a price list for Iddion RegX?</summary><p>No. Iddion RegX is quoted per deployment, because the cost depends on your workforce size, sites, modules, hosting, integrations and hardware. Email contact@inops.tech to start a scoping conversation.</p></details>
            <details><summary>What affects the cost of a CLMS in India?</summary><p>The main factors are the number of contract workers and contractors managed, the number of sites and gates, the modules you need, whether you host on-premises or use a hosted deployment, integrations with existing systems, data migration, support coverage and any biometric or gate hardware.</p></details>
            <details><summary>Is biometric or gate hardware included in the software price?</summary><p>Hardware is scoped separately from the software. Your quote lists any face readers, fingerprint terminals, turnstiles, kiosks, accessories, installation and device maintenance as their own items, based on your gates and existing devices.</p></details>
            <details><summary>Can Iddion RegX be deployed on-premises?</summary><p>Yes. Iddion RegX can run in your own data centre. In an on-premises deployment your IT team typically provides the servers, network, operating system, database and backups, and the support arrangement for the application is agreed in the contract.</p></details>
            <details><summary>Can we start with one site and add more later?</summary><p>Phased, site-by-site rollouts are possible, and the scope of each phase is agreed during scoping. Tell us how many sites you plan to cover and in what order when you request a quote.</p></details>
            <details><summary>Can we reuse our existing biometric devices?</summary><p>Often, if they are compatible. Iddion RegX works with ZKTeco face and fingerprint terminals, CCTV-based attendance, QR code readers and card systems. Share your current device makes and models so compatibility can be checked before you are quoted for new hardware.</p></details>
            <details><summary>How do I get a quote for Iddion RegX?</summary><p>Email contact@inops.tech with your number of sites, approximate contract workforce, modules of interest, preferred hosting and the systems you want to integrate. The InOps team will follow up to scope the requirement and then share a quote.</p></details>
          </div>
        </div>
      </section>

      <section className="cp-cta" aria-labelledby="cp-h-cta">
        <div className="cp-wrap">
          <h2 id="cp-h-cta">Get a CLMS quote for your plants</h2>
          <p>Tell us about your sites, contract workforce and systems, and we&apos;ll scope Iddion RegX for your operation.</p>
          <div className="cp-cta-row">
            <Link
              className="cp-btn cp-btn-primary"
              href="/contact"
            >
              Get a quote
            </Link>
            <Link className="cp-btn cp-btn-ghost" href="/contact" data-ga-event="book_demo_click">Book a demo</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
