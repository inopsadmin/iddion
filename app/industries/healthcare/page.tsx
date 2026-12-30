import type { Metadata } from 'next';
import IndustryPage, { type IndustryContent } from '@/components/industry/IndustryPage';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Contract Staff Management for Healthcare | IDDION',
  description: 'Contract workforce software for hospitals and healthcare facilities: housekeeping, security and support staff attendance, entry checks and contractor billing.',
  path: '/industries/healthcare',
  keywords: ['hospital contract staff management', 'housekeeping attendance software', 'healthcare contractor compliance'],
});

const content: IndustryContent = {
  path: '/industries/healthcare',
  name: 'Healthcare',
  eyebrow: 'Iddion RegX · Healthcare',
  h1: 'Contract Staff Management for Healthcare Facilities',
  lede: 'Housekeeping, security, catering and support teams are often supplied by contractors and work around the clock. Iddion RegX records their shifts, checks clearances and verifies what contractors bill.',
  challengesTitle: 'Where contract staff are hard to manage in healthcare',
  challenges: [
    { title: 'Round-the-clock cover', body: 'Gaps in a shift are found late.' },
    { title: 'Clearances', body: 'Medical and induction records need to be current before duty.' },
    { title: 'Several service vendors', body: 'Each sends attendance in its own format.' },
    { title: 'Billing checks', body: 'Invoices are hard to compare with who was on duty.' },
  ],
  solutionTitle: 'Verified presence, checked clearances',
  solution: [
    { title: 'Shift attendance', body: 'Face-verified punches matched to each roster.' },
    { title: 'Entry checks', body: 'Induction, medical, licence and background-verification rules before duty.' },
    { title: 'Vendor records', body: 'Documents and compliance status for every contractor in one place.' },
    { title: 'Invoice reconciliation', body: 'Contractor bills checked against verified man-days.' },
  ],
  faqTitle: 'Healthcare questions',
  faqs: [
    { q: 'Is this a hospital information system?', a: 'No. It manages the contract and support workforce: attendance, entry, compliance and contractor billing. It does not handle patient data.' },
    { q: 'Can entry depend on a valid medical clearance?', a: 'Yes. Medical and induction validity can be set as entry rules.' },
    { q: 'Can we keep our existing biometric devices?', a: 'Often, if they are compatible. Iddion RegX is hardware-agnostic and works with common face, fingerprint, card and QR readers, or with native InOps hardware. Share your device makes and models and we will check compatibility.' },
  ],
  ctaTitle: 'See Iddion RegX for your facility',
  ctaBody: 'Tell us about your sites and service vendors, and we will show you how it would run.',
};

export default function HealthcarePage() {
  return <IndustryPage c={content} />;
}
