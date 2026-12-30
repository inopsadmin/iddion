import type { Metadata } from 'next';
import IndustryPage, { type IndustryContent } from '@/components/industry/IndustryPage';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Contract Labour Management for Pharma Plants | IDDION',
  description: 'Contract labour software for pharma plants: controlled-area access, medical and training checks before entry, contractor documents and audit-ready workforce records.',
  path: '/industries/pharma',
  keywords: ['contract labour management pharma', 'CLMS for pharmaceutical plants', 'controlled area access', 'contractor compliance pharma'],
});

const content: IndustryContent = {
  path: '/industries/pharma',
  name: 'Pharma',
  eyebrow: 'Iddion RegX · Pharma manufacturing',
  h1: 'Contract Labour Management for Pharma Manufacturing',
  lede: 'In a pharma plant, who is on the floor matters as much as how many. Iddion RegX checks medical clearance, training and contractor documents before a worker enters, controls access by area, and keeps workforce records ready for audit.',
  challengesTitle: 'What makes contract labour hard in a pharma plant',
  challenges: [
    { title: 'Controlled-area access', body: 'Production and other restricted areas must be open only to the people cleared for them.' },
    { title: 'Medical and training checks', body: 'Clearances and training records must be current before a worker enters, not found out afterwards.' },
    { title: 'Contractor documents', body: 'Documents and records sit with each contractor in different formats, which slows onboarding.' },
    { title: 'Audit readiness', body: 'Producing a clean record of who worked where means collecting data by hand across contractors.' },
    { title: 'Temporary workforce churn', body: 'Seasonal and project-based hiring brings new workers in faster than manual checks can keep up.' },
    { title: 'Statutory compliance', body: 'CLRA registers, PF and ESI must stay accurate for every contractor on site.' },
  ],
  solutionTitle: 'Check first, then let people in, and keep the record',
  solution: [
    { title: 'Checks before entry', body: 'Induction, medical, licence and background-verification rules are enforced at the gate, so a worker who is not cleared does not get in.' },
    { title: 'Area-wise access', body: 'Entry is tied to the worker’s pass and the areas they are cleared for, using the gate hardware you already run or add.' },
    { title: 'Contractor documents in one place', body: 'Worker and contractor documents are held centrally, with expiry visible before it becomes a problem.' },
    { title: 'Attendance records', body: 'Verified attendance and movement at the gate form a record you can pull when it is needed.' },
    { title: 'Statutory registers', body: 'CLRA registers and PF and ESI statements are produced from the same records.' },
    { title: 'Multi-site dashboards', body: 'See compliance status and contractor performance across plants in one view.' },
  ],
  faqTitle: 'Pharma manufacturing questions',
  faqs: [
    { q: 'Can workers be stopped at the gate if their medical clearance or training has lapsed?', a: 'Yes. Induction, medical, licence and background-verification rules are enforced at entry. You decide which checks apply, and a worker who fails one is not admitted.' },
    { q: 'Can access be limited by area?', a: 'Entry can be tied to the areas a worker is cleared for. Which areas and rules to set up is agreed during scoping for your plant.' },
    { q: 'What records are available for an audit?', a: 'Verified attendance, entry records, contractor documents and CLRA registers are held in one system, so you can produce them without collecting data from each contractor. Which records a particular audit needs depends on your quality and regulatory team.' },
    { q: 'Can we keep our existing biometric devices?', a: 'Often, if they are compatible. Iddion RegX is hardware-agnostic and works with common face, fingerprint, card and QR readers. Share your device makes and models and we will check compatibility.' },
    { q: 'Is there a public price list?', a: 'No. Iddion RegX is quoted for each deployment. Read how pricing works on the pricing page, or book a demo to scope your plant.' },
  ],
  ctaTitle: 'See Iddion RegX on a pharma plant',
  ctaBody: 'Tell us about your sites, controlled areas and contract workforce, and we will show you how it would run in your plant.',
};

export default function PharmaPage() {
  return <IndustryPage c={content} />;
}
