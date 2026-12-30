import type { Metadata } from 'next';
import IndustryPage, { type IndustryContent } from '@/components/industry/IndustryPage';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Contract Labour Management for Defence & PSU | IDDION',
  description: 'Contract labour software for defence and public sector units: on-premises deployment, verified gate entry, background-verification rules and audit-ready registers.',
  path: '/industries/defence-psu',
  keywords: ['contract labour management PSU', 'defence contractor gate access', 'on-premises CLMS'],
});

const content: IndustryContent = {
  path: '/industries/defence-psu',
  name: 'Defence & PSU',
  eyebrow: 'Iddion RegX · Defence & public sector',
  h1: 'Contract Labour Management for Defence & PSU Units',
  lede: 'Secure premises need to know exactly who is inside and why, without worker data leaving the organisation. Iddion RegX verifies entry, keeps contractor records and can run in your own data centre.',
  challengesTitle: 'What secure public sector units ask of a system',
  challenges: [
    { title: 'Data stays inside', body: 'Policy may not allow worker or biometric data on outside servers.' },
    { title: 'Strict entry control', body: 'Only verified, currently authorised workers may enter.' },
    { title: 'InfoSec review', body: 'Software has to pass security assessment before use.' },
    { title: 'Audit trail', body: 'Entries, approvals and payments have to be traceable.' },
  ],
  solutionTitle: 'Controlled entry and traceable records',
  solution: [
    { title: 'On-premises deployment', body: 'Run it in your own data centre, on your servers and network.' },
    { title: 'Verification rules at the gate', body: 'Background verification, induction, medical and licence rules are enforced at entry.' },
    { title: 'Security posture', body: 'ISO/IEC 27001 certified information security management, with customer VAPT assessments.' },
    { title: 'Role-based access and logs', body: 'Record changes are logged and access is limited by role.' },
  ],
  faqTitle: 'Defence & PSU questions',
  faqs: [
    { q: 'Can it be deployed on our own servers?', a: 'Yes. Iddion RegX can run in your own data centre where data-residency or IT policy requires it. Your IT team provides the servers, network, database and backups. Tell us early if the network is air-gapped so we can confirm the setup.' },
    { q: 'Can entry require a completed background verification?', a: 'Yes. Background verification can be set as an entry rule, so a worker without clearance is not admitted.' },
    { q: 'Can we keep our existing biometric devices?', a: 'Often, if they are compatible. Iddion RegX is hardware-agnostic and works with common face, fingerprint, card and QR readers, or with native InOps hardware. Share your device makes and models and we will check compatibility.' },
  ],
  ctaTitle: 'Plan an InfoSec-friendly rollout',
  ctaBody: 'Tell us your deployment and security requirements, and we will respond point by point.',
};

export default function DefencePsuPage() {
  return <IndustryPage c={content} />;
}
