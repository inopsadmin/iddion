import type { Metadata } from 'next';
import IndustryPage, { type IndustryContent } from '@/components/industry/IndustryPage';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'CLMS for Manufacturing & Automotive Plants | Iddion',
  description: 'Contract labour software for manufacturing and automotive plants: multi-shift overtime, assembly-line continuity, gate compliance and registers under the Labour Codes.',
  path: '/industries/manufacturing-automotive',
  keywords: ['contract labour management manufacturing', 'CLMS automotive', 'Factories Act compliance software', 'contractor overtime control'],
});

const content: IndustryContent = {
  path: '/industries/manufacturing-automotive',
  name: 'Manufacturing & Automotive',
  eyebrow: 'Iddion RegX · Manufacturing & automotive',
  h1: 'Contract Labour Management for Manufacturing & Automotive Plants',
  lede: 'Assembly lines depend on contract workers arriving, cleared and on the right shift. Iddion RegX connects gate entry, shift attendance, overtime approval and contractor billing, so the plant and the compliance team work from one record.',
  challengesTitle: 'Where contract labour breaks down on the shop floor',
  challenges: [
    { title: 'Line continuity', body: 'A short or uncleared crew at shift start slows the stations that depend on it.' },
    { title: 'Multi-shift overtime', body: 'Overtime recorded by hand across shifts is hard to approve and harder to verify later.' },
    { title: 'Factories Act and Labour Codes', body: 'Working hours, weekly offs, licences and registers have to hold up at inspection.' },
    { title: 'Many vendors, many formats', body: 'Each contractor reports attendance and documents differently.' },
    { title: 'Gate control', body: 'Workers with lapsed documents or no induction should not reach the line.' },
    { title: 'Moving off an older CLMS', body: 'Worker, contractor and attendance history has to carry over without stopping the gate.' },
  ],
  solutionTitle: 'One record from the gate to the contractor invoice',
  solution: [
    { title: 'Gate rules before entry', body: 'Induction, medical, licence and background-verification rules are enforced at the gate.' },
    { title: 'Shift-aware attendance', body: 'Punches are matched to registered shifts, with continuous-attendance alerts for weekly offs.' },
    { title: 'Overtime approval', body: 'Overtime above your threshold needs a digital supervisor approval before it is payable.' },
    { title: 'Registers and statements', body: 'CLRA registers and PF and ESI statements are produced from the same records.' },
    { title: 'Invoice reconciliation', body: 'Contractor invoices and challans are checked against verified man-days.' },
    { title: 'Phased migration', body: 'Data is loaded, devices are connected and the new system runs alongside the old process before go-live.' },
  ],
  faqTitle: 'Manufacturing & Automotive questions',
  faqs: [
    { q: 'Can we migrate from an existing CLMS?', a: 'Yes, as a planned project. Worker and contractor records are loaded, devices are connected and both processes run in parallel before cutover. What history can be carried over depends on what your current system can export.' },
    { q: 'Does it handle multiple shifts and overtime?', a: 'Yes. Attendance is matched to each worker’s registered shift, and overtime above the configured threshold needs a digital supervisor approval.' },
    { q: 'How are the new Labour Codes handled?', a: 'Registers and statutory logic are configured for each establishment. Tell us your states and we will confirm which formats apply.' },
    { q: 'Can we keep our existing biometric devices?', a: 'Often, if they are compatible. Iddion RegX is hardware-agnostic and works with common face, fingerprint, card and QR readers, or with native InOps hardware. Share your device makes and models and we will check compatibility.' },
  ],
  ctaTitle: 'See Iddion RegX on a manufacturing plant',
  ctaBody: 'Tell us about your lines, shifts and vendors, and we will show you how it would run in your plant.',
};

export default function ManufacturingAutomotivePage() {
  return <IndustryPage c={content} />;
}
