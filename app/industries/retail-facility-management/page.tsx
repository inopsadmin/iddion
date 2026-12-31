import type { Metadata } from 'next';
import IndustryPage, { type IndustryContent } from '@/components/industry/IndustryPage';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Attendance Software for Retail & Facility Teams | Iddion',
  description: 'Lightweight attendance, shift and payroll software for retail, security and facility management teams spread across many small sites.',
  path: '/industries/retail-facility-management',
  keywords: ['retail attendance software India', 'facility management attendance', 'security guard attendance software', 'shift roster software'],
});

const content: IndustryContent = {
  path: '/industries/retail-facility-management',
  name: 'Retail & Facility Management',
  eyebrow: 'Iddion · Retail, security & facility management',
  h1: 'Attendance and Workforce Software for Retail & Facility Teams',
  lede: 'Stores and client sites employ a few people each, across many locations. Iddion records their attendance on a phone, applies shifts and week-offs, and feeds payroll from the same records.',
  challengesTitle: 'What makes small, spread-out teams hard to run',
  challenges: [
    { title: 'No fixed hardware', body: 'A terminal at every store or client site is often not practical.' },
    { title: 'Rosters and week-offs', body: 'Shift changes are tracked in messages and spreadsheets.' },
    { title: 'Shops & Establishments records', body: 'Working hours and leave records have to be kept for each state.' },
    { title: 'Payroll disputes', body: 'Days worked are argued at month end.' },
  ],
  solutionTitle: 'Light to roll out, one record to pay from',
  solution: [
    { title: 'Mobile attendance', body: 'GPS-validated face check-in from the worker app.' },
    { title: 'Shifts and leave', body: 'Rosters, week-offs and leave are configured per location.' },
    { title: 'Payroll ready', body: 'Attendance feeds payroll with PF, ESI, PT and LWF computations.' },
    { title: 'Multi-site view', body: 'See presence and exceptions across every store or client site.' },
  ],
  faqTitle: 'Retail & Facility Management questions',
  faqs: [
    { q: 'Do we need biometric hardware at each site?', a: 'No. The worker app supports GPS-validated face attendance. Terminals can be added at larger sites.' },
    { q: 'Does it produce Shops and Establishments records?', a: 'Attendance, shift and leave records are held per location. State-specific formats are confirmed during scoping.' },
    { q: 'Where do background verification and earned wage access come from?', a: 'Both are Sambal services, offered separately from Iddion software.' },
  ],
  ctaTitle: 'See Iddion for distributed teams',
  ctaBody: 'Tell us how many sites and people you run, and we will show you a lightweight setup.',
  related: [
    { label: 'Background verification and Salary++ for retail teams on Sambal', href: 'https://www.sambal.work/industries/retail-facility-management' },
    { label: 'Worker app', href: '/worker-app' },
    { label: 'HRIS and payroll', href: '/hris' },
  ],
};

export default function RetailFacilityManagementPage() {
  return <IndustryPage c={content} />;
}
