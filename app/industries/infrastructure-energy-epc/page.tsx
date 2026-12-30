import type { Metadata } from 'next';
import IndustryPage, { type IndustryContent } from '@/components/industry/IndustryPage';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'CLMS for Infrastructure, Energy & EPC Projects | IDDION',
  description: 'Contract labour software for infrastructure, power, renewables and EPC: temporary gates, mobile and camera attendance, sub-contractor licences and Form V and XIII.',
  path: '/industries/infrastructure-energy-epc',
  keywords: ['contract labour management construction', 'EPC contractor compliance', 'project site attendance', 'sub-contractor licence tracking'],
});

const content: IndustryContent = {
  path: '/industries/infrastructure-energy-epc',
  name: 'Infrastructure, Energy & EPC',
  eyebrow: 'Iddion RegX · Infrastructure, energy & EPC',
  h1: 'Contract Labour Management for Infrastructure, Energy & EPC',
  lede: 'Project sites open, move and close, and much of the work sits with sub-contractors. Iddion RegX records attendance where the work is and tracks each contractor’s licence and registers across sites.',
  challengesTitle: 'Why project sites are hard to govern',
  challenges: [
    { title: 'Temporary gates', body: 'Entry points move as the project moves.' },
    { title: 'Scattered work fronts', body: 'Line and solar sites may have no fixed gate at all.' },
    { title: 'Layered sub-contracting', body: 'It is unclear whose worker is on site and under which licence.' },
    { title: 'Licence limits', body: 'Headcount can exceed a licence without anyone noticing.' },
    { title: 'Register upkeep', body: 'Form V and XIII records drift out of date across sites.' },
    { title: 'Running-account bills', body: 'Contractor claims are hard to check against who was present.' },
  ],
  solutionTitle: 'One view across every site',
  solution: [
    { title: 'Gate or mobile attendance', body: 'Use terminals at fixed gates, camera-based attendance, or GPS-validated mobile check-in where there is no hardware.' },
    { title: 'Sub-contractor records', body: 'Each worker is tied to a contractor, work order and site.' },
    { title: 'Licence and headcount alerts', body: 'Expiry and headcount-limit alerts per establishment.' },
    { title: 'Form V and XIII', body: 'Digital registers built from the same records.' },
    { title: 'Quick site setup', body: 'Add a new site with its own shifts and rules.' },
    { title: 'Bill verification', body: 'Reconcile contractor invoices with verified attendance.' },
  ],
  faqTitle: 'Infrastructure, Energy & EPC questions',
  faqs: [
    { q: 'Can we record attendance without fixed hardware?', a: 'Yes. The worker app provides GPS-validated face attendance for sites without terminals.' },
    { q: 'Are sub-contractor licences and Form V and XIII tracked?', a: 'Yes. RegX tracks licence expiry and headcount limits per establishment and keeps digital Form V and Form XIII registers.' },
    { q: 'Can temporary sites be added and closed?', a: 'Yes. Each site has its own shifts, rules and contractors, and records are retained after the site closes.' },
    { q: 'Can we keep our existing biometric devices?', a: 'Often, if they are compatible. Iddion RegX is hardware-agnostic and works with common face, fingerprint, card and QR readers, or with native InOps hardware. Share your device makes and models and we will check compatibility.' },
  ],
  ctaTitle: 'See Iddion RegX on a project site',
  ctaBody: 'Tell us about your projects, sites and sub-contractors, and we will show you how it would run.',
  related: [
    { label: 'Worker app for site attendance', href: '/worker-app' },
    { label: 'CCTV attendance on InOps', href: 'https://inops.tech/cctv-attendance' },
  ],
};

export default function InfrastructureEnergyEpcPage() {
  return <IndustryPage c={content} />;
}
