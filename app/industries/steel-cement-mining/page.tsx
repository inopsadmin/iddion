import type { Metadata } from 'next';
import IndustryPage, { type IndustryContent } from '@/components/industry/IndustryPage';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'CLMS for Steel, Cement & Mining Sites | Iddion',
  description: 'Contract labour software for steel, cement and mining: IP65 face terminals, remote and on-premises sites, contractor muster rolls and safety-check entry rules.',
  path: '/industries/steel-cement-mining',
  keywords: ['contract labour management steel plant', 'CLMS cement', 'mining contractor attendance', 'OSH Code contract workers'],
});

const content: IndustryContent = {
  path: '/industries/steel-cement-mining',
  name: 'Steel, Cement & Mining',
  eyebrow: 'Iddion RegX · Steel, cement & mining',
  h1: 'Contract Labour Management for Steel, Cement & Mining',
  lede: 'Dust, heat and distance make manual attendance unreliable. Iddion RegX works with rugged face terminals at the gate, keeps contractor muster rolls, and checks safety clearances before a worker goes on site.',
  challengesTitle: 'What makes these sites different',
  challenges: [
    { title: 'Dust and heat', body: 'Fingerprints wear and consumer-grade devices fail at exposed gates.' },
    { title: 'Remote sites', body: 'Pits, quarries and outlying units may have weak or no internet.' },
    { title: 'Contractor muster rolls', body: 'Large contractor crews rotate across areas and shifts.' },
    { title: 'Safety clearance', body: 'Medical fitness and safety training must be current before entry.' },
    { title: 'Statutory duties', body: 'Mines Act, DGMS and OSH Code requirements add to CLRA obligations.' },
    { title: 'Perimeter control', body: 'Several gates and weighbridges make headcount hard to know at any moment.' },
  ],
  solutionTitle: 'Verified entry, even at the far gate',
  solution: [
    { title: 'Rugged terminals', body: 'IP65 face terminals from InOps are matched to each gate’s dust and weather conditions.' },
    { title: 'On-premises option', body: 'Run the system in your own data centre where connectivity or policy requires it.' },
    { title: 'Muster rolls from attendance', body: 'Contractor-wise muster rolls come from verified punches, not from paper.' },
    { title: 'Entry rules', body: 'Induction, medical, licence and background-verification rules block workers who are not cleared.' },
    { title: 'Live headcount', body: 'See who is inside, by gate and contractor.' },
    { title: 'Contractor billing', body: 'Invoices are reconciled against verified man-days.' },
  ],
  faqTitle: 'Steel, Cement & Mining questions',
  faqs: [
    { q: 'Does it cover Mines Act and DGMS requirements?', a: 'Iddion RegX enforces the entry checks you configure and keeps attendance and contractor records. Confirm the specific Mines Act and DGMS registers you need during scoping.' },
    { q: 'What if a site has poor connectivity?', a: 'Tell us about each gate. An on-premises deployment is available, and the device and sync setup is decided during the site survey.' },
    { q: 'Can we keep our existing biometric devices?', a: 'Often, if they are compatible. Iddion RegX is hardware-agnostic and works with common face, fingerprint, card and QR readers, or with native InOps hardware. Share your device makes and models and we will check compatibility.' },
    { q: 'Can it be deployed on our own servers?', a: 'Yes. Iddion RegX can run in your own data centre where data-residency or IT policy requires it. Your IT team provides the servers, network, database and backups. Tell us early if the network is air-gapped so we can confirm the setup.' },
  ],
  ctaTitle: 'See Iddion RegX on a heavy-industry site',
  ctaBody: 'Tell us about your gates, contractors and connectivity, and we will propose a setup.',
  related: [
    { label: 'Face recognition terminals on InOps', href: 'https://inops.tech/face-recognition-attendance' },
    { label: 'Turnstiles and gate access on InOps', href: 'https://inops.tech/turnstiles-access' },
  ],
};

export default function SteelCementMiningPage() {
  return <IndustryPage c={content} />;
}
