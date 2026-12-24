// Embark contact form handler (Netlify Function).
// Validates on the server, filters spam, then delivers the enquiry by ONE of:
//   1. Email via Resend:   RESEND_API_KEY, CONTACT_TO, CONTACT_FROM (a verified sender domain)
//   2. A webhook/CRM:      CONTACT_WEBHOOK_URL (receives the enquiry as JSON)
// If neither is configured the function returns 503 and the page shows an error,
// so a visitor is never told their message was sent when it wasn't.

const MAX = { name: 120, company: 160, email: 200, phone: 40, country: 80, heard: 60, need: 80, message: 4000, origin_site: 80, origin_page: 200, service: 120 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[0-9+()\- ]{6,40}$/;
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'https://embark-growth.com,https://www.embark-growth.com').split(',');

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const html = (status, msg) => new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Embark</title><body style="font-family:Arial,sans-serif;max-width:560px;margin:15vh auto;padding:0 20px"><h1>${msg}</h1><p><a href="/">Back to Embark</a></p></body>`, { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export default async (req) => {
  if (req.method !== 'POST') return json(405, { ok: false, error: 'method_not_allowed' });
  const wantsJson = (req.headers.get('accept') || '').includes('application/json');
  const fail = (status, error, msg) => wantsJson ? json(status, { ok: false, error }) : html(status, msg);

  const origin = req.headers.get('origin');
  if (origin && process.env.CONTEXT === 'production' && !ALLOWED_ORIGINS.includes(origin)) return fail(403, 'forbidden', 'Sorry, this request was not allowed.');

  let d = {};
  try {
    const type = req.headers.get('content-type') || '';
    d = type.includes('application/json') ? await req.json() : Object.fromEntries(new URLSearchParams(await req.text()));
  } catch { return fail(400, 'bad_request', 'Sorry, something went wrong. Please try again.'); }

  // Spam: honeypot field must be empty; form must have been open for at least 3 seconds.
  if (d.website) return wantsJson ? json(200, { ok: true }) : html(200, 'Thank you. We will be in touch.');
  const started = Number(d.started || 0);
  if (started && Date.now() - started < 3000) return fail(400, 'too_fast', 'Sorry, please try again.');

  const v = {}; const errors = [];
  for (const k of Object.keys(MAX)) v[k] = String(d[k] ?? '').trim().slice(0, MAX[k]);
  if (!v.name) errors.push('name');
  if (!v.company) errors.push('company');
  if (!EMAIL.test(v.email)) errors.push('email');
  if (v.phone && !PHONE.test(v.phone)) errors.push('phone');
  if (!v.need) errors.push('need');
  if (errors.length) return wantsJson ? json(422, { ok: false, error: 'invalid', fields: errors }) : html(422, 'Please go back and check the form.');

  const subject = `New enquiry: ${v.company} (${v.need})`;
  const text = `Name: ${v.name}\nOrganisation: ${v.company}\nEmail: ${v.email}\nPhone or WhatsApp: ${v.phone || '-'}\nCountry: ${v.country || '-'}\nHeard about us: ${v.heard || '-'}\nArea of interest: ${v.need}\nService: ${v.service || '-'}\nOriginating site: ${v.origin_site || '-'}\nPage: ${v.origin_page || '-'}\n\n${v.message || '(No additional information)'}`;

  try {
    if (process.env.RESEND_API_KEY && process.env.CONTACT_TO && process.env.CONTACT_FROM) {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: process.env.CONTACT_FROM, to: process.env.CONTACT_TO.split(','), reply_to: v.email, subject, text, html: `<pre style="font-family:Arial,sans-serif;white-space:pre-wrap">${esc(text)}</pre>` }),
      });
      if (!r.ok) throw new Error(`resend ${r.status}`);
    } else if (process.env.CONTACT_WEBHOOK_URL) {
      const r = await fetch(process.env.CONTACT_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...v, subject, receivedAt: new Date().toISOString(), source: v.origin_site || 'embark-growth.com' }) });
      if (!r.ok) throw new Error(`webhook ${r.status}`);
    } else {
      return fail(503, 'not_configured', 'Sorry, the form is not connected yet. Please email prashant@embark.media.');
    }
  } catch (e) {
    console.error('contact delivery failed', e);
    return fail(502, 'delivery_failed', 'Sorry, your message could not be sent. Please email prashant@embark.media.');
  }
  return wantsJson ? json(200, { ok: true }) : html(200, 'Thank you. We will be in touch.');
};
