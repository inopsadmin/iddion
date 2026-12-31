import type { Metadata } from 'next';
import IndustryPage, { type IndustryContent } from '@/components/industry/IndustryPage';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Contract Labour Management for Electronics Plants | Iddion',
  description: 'Contract labour software for electronics and EMS plants: fast onboarding, multi-shift attendance, controlled-area entry and contractor billing checks in one platform.',
  path: '/industries/electronics',
  keywords: ['contract labour management electronics manufacturing', 'EMS contract workforce', 'CLMS for electronics plants', 'multi-shift attendance'],
});

const content: IndustryContent = {
  path: '/industries/electronics',
  name: 'Electronics',
  eyebrow: 'Iddion RegX · Electronics & EMS',
  h1: 'Contract Labour Management for Electronics Manufacturing',
  lede: 'Electronics and EMS plants run large contract workforces across several shifts, and the headcount swings with every production cycle. Iddion RegX onboards workers quickly, controls who enters which area, and ties attendance to contractor billing.',
  challengesTitle: 'What makes contract labour hard on an electronics shop floor',
  challenges: [
    { title: 'Large, shifting headcount', body: 'Seasonal and order-driven spikes bring in batches of new contract workers, then release them again.' },
    { title: 'Multi-shift attendance', body: 'Several shifts, overtime and shift changes make manual registers slow and easy to dispute.' },
    { title: 'Slow onboarding', body: 'Document checks and inductions done on paper hold workers at the gate and lines short of people.' },
    { title: 'Controlled areas', body: 'Some zones need trained, cleared staff only, and a gate guard cannot check that from memory.' },
    { title: 'Gate queues at shift change', body: 'Hundreds of workers arriving together need fast, verified entry without a manual check.' },
    { title: 'Contractor billing', body: 'Invoices are hard to verify when attendance lives in separate sheets for each contractor.' },
  ],
  solutionTitle: 'One record from the gate to the contractor invoice',
  solution: [
    { title: 'Batch onboarding', body: 'Register workers with their documents in one flow, and issue access only after the checks you set are complete.' },
    { title: 'Entry rules at the gate', body: 'Induction, medical, licence and background-verification rules are enforced at entry, so a worker who is not cleared is stopped before the line.' },
    { title: 'Shift-aware attendance', body: 'Attendance follows each worker’s shift, with overtime held for supervisor approval.' },
    { title: 'Contractor billing checks', body: 'Invoices and challans are reconciled against verified attendance before they are paid.' },
    { title: 'Statutory registers', body: 'PF, ESI and CLRA registers are produced from the same attendance records.' },
    { title: 'Multi-site view', body: 'Dashboards show headcount, compliance status and contractor performance across plants.' },
  ],
  faqTitle: 'Electronics manufacturing questions',
  faqs: [
    { q: 'Can Iddion RegX handle batch onboarding for seasonal hiring?', a: 'Yes. Workers and their documents are registered in batches, and access is issued once the checks you configure are complete. The time this takes depends on your documents and how many people you onboard at once.' },
    { q: 'Does it support multiple shifts and overtime?', a: 'Yes. Attendance is matched to each worker’s registered shift, and overtime above the configured threshold needs a digital supervisor approval.' },
    { q: 'Can entry to a controlled area be limited to cleared workers?', a: 'Entry rules for induction, medical, licence and background verification are enforced at the gate. Which rules apply to which area is set during scoping for your plant.' },
    { q: 'Can we keep our existing biometric devices?', a: 'Often, if they are compatible. Iddion RegX is hardware-agnostic and works with common face, fingerprint, card and QR readers. Share your device makes and models and we will check compatibility.' },
    { q: 'Does it help with contractor invoices?', a: 'Yes. Contractor invoices and challans are reconciled against verified attendance, so you pay for the days and hours that were worked.' },
  ],
  ctaTitle: 'See Iddion RegX on an electronics plant',
  ctaBody: 'Tell us about your sites, shifts and contract workforce, and we will show you how it would run in your plant.',
};

export default function ElectronicsPage() {
  return <IndustryPage c={content} />;
}
