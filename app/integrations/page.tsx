import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Integrations & Add-on Ecosystem | IDDION',
  description: 'IDDION RegX and HRIS connect to HRMS, attendance, payroll and add-on services such as earned wage access through Sambal.',
  path: '/integrations',
  keywords: ['IDDION integrations', 'HRMS payroll integration', 'earned wage access add-on'],
});

export default function IntegrationsPage() {
  return (
    <section style={{ padding: '72px 0 96px' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 24px' }}>
        <h1 style={{ fontWeight: 500, fontSize: 'clamp(32px, 4vw, 44px)', lineHeight: 1.15, letterSpacing: '-0.02em', margin: '0 0 24px' }}>
          Integrations &amp; Add-on Ecosystem
        </h1>
        <p style={{ fontSize: 18, margin: '0 0 20px' }}>
          IDDION RegX and HRIS connect with your existing HRMS, attendance and payroll systems, so gate records,
          contractor registers and wages stay in one source of truth.
        </p>
        <p style={{ fontSize: 18, margin: 0 }}>
          Add-on services plug into the same attendance data. Earned wage access is offered through our partner
          platform, <a href="https://www.sambal.work/salary-plus-plus" rel="noopener" style={{ color: 'var(--primary)' }}>Sambal</a>.
        </p>
      </div>
    </section>
  );
}
