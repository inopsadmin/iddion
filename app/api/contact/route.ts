import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// ── Task 3: Zoho CRM field mapping ───────────────────────────────────────────
// TODO: replace [PENDING] values with real Zoho CRM field API names once confirmed.
const ZOHO_FIELD_MAP = {
  name:         'Last_Name',         // TODO [PENDING: Zoho field name for full name]
  email:        'Email',             // TODO [PENDING: Zoho field name for email]
  company:      'Company',           // TODO [PENDING: Zoho field name for company]
  phone:        'Phone',             // TODO [PENDING: Zoho field name for phone]
  message:      'Description',       // TODO [PENDING: Zoho field name for message]
  utm_source:   'utm_source1',       // TODO [PENDING: Zoho field name for utm_source]
  utm_medium:   'utm_medium1',       // TODO [PENDING: Zoho field name for utm_medium]
  utm_campaign: 'utm_campaign1',     // TODO [PENDING: Zoho field name for utm_campaign]
  referrer:     'Referrer',          // TODO [PENDING: Zoho field name for referrer]
  landing_page: 'Website',          // TODO [PENDING: Zoho field name for landing page]
};
// ─────────────────────────────────────────────────────────────────────────────

async function verifyRecaptcha(token: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return false;
  const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: `secret=${secret}&response=${token}`,
  });
  const data = await res.json();
  return data.success === true && data.score >= 0.5;
}

type ZohoTokenCache = { token: string; expiresAt: number } | null;
let zohoTokenCache: ZohoTokenCache = null;

async function getZohoAccessToken(): Promise<string | null> {
  const clientId     = process.env.ZOHO_CLIENT_ID;
  const clientSecret = process.env.ZOHO_CLIENT_SECRET;
  const refreshToken = process.env.ZOHO_REFRESH_TOKEN;
  if (!clientId || !clientSecret || !refreshToken) return null;

  if (zohoTokenCache && Date.now() < zohoTokenCache.expiresAt) {
    return zohoTokenCache.token;
  }

  const res = await fetch('https://accounts.zoho.in/oauth/v2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type:    'refresh_token',
      client_id:     clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
    }),
  });
  const data = await res.json();
  if (!data.access_token) return null;

  zohoTokenCache = { token: data.access_token, expiresAt: Date.now() + (data.expires_in - 60) * 1000 };
  return zohoTokenCache.token;
}

async function sendToZohoCrm(fields: Record<string, string>, details: string): Promise<void> {
  const token = await getZohoAccessToken();
  if (!token) {
    console.warn('Zoho CRM: no access token — skipping CRM record (env vars may be missing)');
    return;
  }

  const record: Record<string, string> = {};
  for (const [formField, zohoField] of Object.entries(ZOHO_FIELD_MAP)) {
    if (fields[formField]) record[zohoField] = fields[formField];
  }

  // Standard fields that always exist, so the source arrives even before custom fields are mapped.
  record.Company = record.Company || 'Not provided';
  record.Lead_Source = fields.utm_source || hostOf(fields.referrer) || 'direct';
  record.Description = [fields.message, details].filter(Boolean).join('\n\n');

  const res = await fetch('https://www.zohoapis.in/crm/v3/Leads', {
    method: 'POST',
    headers: { 'Authorization': `Zoho-oauthtoken ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: [record] }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Zoho CRM API error ${res.status}: ${body}`);
  }
}

function hostOf(url: string): string {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name, email, company, phone, message, recaptchaToken,
      utm_source = '', utm_medium = '', utm_campaign = '', referrer = '', landing_page = '',
    } = body;

    const details = ['Site: iddion.com', ...['page', 'landing_page', 'referrer', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']
      .filter((key) => typeof body[key] === 'string' && body[key])
      .map((key) => `${key}: ${String(body[key]).slice(0, 500)}`)].join('\n');

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email and message are required.' }, { status: 400 });
    }

    if (recaptchaToken) {
      const ok = await verifyRecaptcha(recaptchaToken);
      if (!ok) return NextResponse.json({ error: 'reCAPTCHA verification failed.' }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASS,
      },
    });

    const toAddresses = (process.env.CONTACT_TO_EMAIL || 'contact@inops.tech').split(',').map((e) => e.trim());

    const attributionRows = [
      utm_source   ? `<tr><td style="padding:8px 0;color:#6B7286;width:140px">UTM Source</td><td style="padding:8px 0">${utm_source}</td></tr>` : '',
      utm_medium   ? `<tr><td style="padding:8px 0;color:#6B7286">UTM Medium</td><td style="padding:8px 0">${utm_medium}</td></tr>` : '',
      utm_campaign ? `<tr><td style="padding:8px 0;color:#6B7286">UTM Campaign</td><td style="padding:8px 0">${utm_campaign}</td></tr>` : '',
      referrer     ? `<tr><td style="padding:8px 0;color:#6B7286">Referrer</td><td style="padding:8px 0">${referrer}</td></tr>` : '',
      landing_page ? `<tr><td style="padding:8px 0;color:#6B7286">Landing page</td><td style="padding:8px 0">${landing_page}</td></tr>` : '',
    ].filter(Boolean).join('');

    // Send email (always)
    await transporter.sendMail({
      from: `"IDDION Website" <${process.env.GMAIL_USER}>`,
      to: toAddresses,
      replyTo: email,
      subject: `New enquiry from ${name}${company ? ` — ${company}` : ''}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#141A3A">
          <h2 style="margin:0 0 24px;font-size:20px">New contact form submission</h2>
          <table style="width:100%;border-collapse:collapse;font-size:15px">
            <tr><td style="padding:8px 0;color:#6B7286;width:140px">Name</td><td style="padding:8px 0;font-weight:600">${name}</td></tr>
            <tr><td style="padding:8px 0;color:#6B7286">Email</td><td style="padding:8px 0"><a href="mailto:${email}">${email}</a></td></tr>
            ${company ? `<tr><td style="padding:8px 0;color:#6B7286">Company</td><td style="padding:8px 0">${company}</td></tr>` : ''}
            ${phone   ? `<tr><td style="padding:8px 0;color:#6B7286">Phone</td><td style="padding:8px 0">${phone}</td></tr>` : ''}
          </table>
          <div style="margin-top:24px;padding:20px;background:#F5F6FA;border-radius:10px;font-size:15px;line-height:1.6;white-space:pre-wrap">${message}</div>
          ${attributionRows ? `
          <h3 style="margin:28px 0 8px;font-size:14px;color:#6B7286">Attribution</h3>
          <table style="width:100%;border-collapse:collapse;font-size:14px">${attributionRows}</table>
          ` : ''}
          <p style="margin-top:32px;font-size:12px;color:#9BA3B8">Sent from www.iddion.com contact form</p>
        </div>
      `,
    });

    // Send to Zoho CRM (non-fatal — email already sent above)
    try {
      await sendToZohoCrm({ name, email, company: company ?? '', phone: phone ?? '', message, utm_source, utm_medium, utm_campaign, referrer, landing_page }, details);
    } catch (crmErr) {
      console.error('Zoho CRM send failed (non-fatal):', crmErr);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact form error:', err);
    return NextResponse.json({ error: 'Failed to send message. Please try again.' }, { status: 500 });
  }
}
