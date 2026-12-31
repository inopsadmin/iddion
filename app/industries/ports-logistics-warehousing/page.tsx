import type { Metadata } from 'next';
import IndustryPage, { type IndustryContent } from '@/components/industry/IndustryPage';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'CLMS for Ports, 3PL & Warehousing | Iddion',
  description: 'Contract labour software for ports, terminals, 3PL and warehouses: separate vehicle and manpower gates, 24x7 shift handovers, contractor compliance and fast onboarding.',
  path: '/industries/ports-logistics-warehousing',
  keywords: ['contract labour management logistics', 'warehouse contractor attendance', 'port workforce management', '3PL contract labour compliance'],
});

const content: IndustryContent = {
  path: '/industries/ports-logistics-warehousing',
  name: 'Ports, Logistics & Warehousing',
  eyebrow: 'Iddion RegX · Ports, 3PL & warehousing',
  h1: 'Contract Labour Management for Ports, Logistics & Warehousing',
  lede: 'Docks and warehouses run around the clock with several contractors and a workforce that changes often. Iddion RegX controls who enters, records every shift and keeps contractor compliance current.',
  challengesTitle: 'Why distributed, round-the-clock sites are hard to control',
  challenges: [
    { title: 'Vehicles and people at one gate', body: 'Mixed traffic slows entry and blurs who actually came in.' },
    { title: '24x7 shift handovers', body: 'Night and relief shifts are where attendance disputes start.' },
    { title: 'Dock and 3PL contractors', body: 'Several vendors work the same floor under different paperwork.' },
    { title: 'High turnover', body: 'New workers arrive faster than manual onboarding can clear them.' },
    { title: 'Proxy attendance', body: 'Cards and registers can be shared or filled in for someone else.' },
    { title: 'Many sites', body: 'Headcount and compliance are scattered across locations.' },
  ],
  solutionTitle: 'Separate the gates, unify the record',
  solution: [
    { title: 'Vehicle and manpower gates', body: 'UHF vehicle barriers and separate pedestrian access, supplied by InOps, keep the two flows apart.' },
    { title: 'Round-the-clock attendance', body: 'Face-verified punches are matched to each shift, including night shifts.' },
    { title: 'Zone rules', body: 'Entry to docks and restricted stores can be limited to cleared workers.' },
    { title: 'Contractor compliance', body: 'Licences, documents, PF and ESI are tracked vendor by vendor.' },
    { title: 'Batch onboarding', body: 'Register workers and their documents in one flow for seasonal peaks.' },
    { title: 'Multi-site view', body: 'Headcount and compliance across every location in one dashboard.' },
  ],
  faqTitle: 'Ports, Logistics & Warehousing questions',
  faqs: [
    { q: 'Can vehicle access and worker attendance be handled separately?', a: 'Yes. Vehicle barriers and pedestrian gates are set up as separate flows, and worker attendance is recorded at the manpower gate.' },
    { q: 'Does it work across night shifts and handovers?', a: 'Yes. Attendance is matched to registered shifts, including those that cross midnight.' },
    { q: 'Can seasonal workers be onboarded in bulk?', a: 'Yes. Workers and documents are registered in batches, and access is issued once your checks are complete.' },
    { q: 'Can we keep our existing biometric devices?', a: 'Often, if they are compatible. Iddion RegX is hardware-agnostic and works with common face, fingerprint, card and QR readers, or with native InOps hardware. Share your device makes and models and we will check compatibility.' },
  ],
  ctaTitle: 'See Iddion RegX on a logistics site',
  ctaBody: 'Tell us about your sites, gates and contractors, and we will show you how it would run.',
  related: [
    { label: 'Gate and access hardware on InOps', href: 'https://inops.tech/turnstiles-access' },
  ],
};

export default function PortsLogisticsWarehousingPage() {
  return <IndustryPage c={content} />;
}
