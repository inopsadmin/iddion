import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Contact Us | Iddion',
  description: 'Get in touch with the Iddion team. We help Indian plants manage contract labour, HRIS and payroll. Office in Bengaluru — respond within 1 business day.',
  path: '/contact',
  keywords: ['contact Iddion', 'workforce management software India', 'contract labour software enquiry'],
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
