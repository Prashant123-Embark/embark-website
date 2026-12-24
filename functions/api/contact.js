// Cloudflare Pages Function for the contact form.
// Behaviour matches netlify/functions/contact.mjs, which is kept as the reference.
// Enquiries are delivered to the public inbox below. RESEND_API_KEY and CONTACT_FROM
// come only from the Pages environment. CONTACT_FROM must be an address on a domain
// verified in Resend. Nothing secret is stored in this file.

const INBOX = 'prashant@embark.media';
const MAX = { name: 120, company: 160, email: 200, phone: 40, need: 80, country: 80, heard: 60, message: 4000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[0-9+().\- ]{6,40}$/;

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const html = (status, msg) => new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Embark</title><body style="font-family:Arial,sans-serif;max-width:560px;margin:15vh auto;padding:0 20px"><h1>${msg}</h1><p><a href="/">Back to Embark</a></p></body>`, { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function resendDetail(body) {
  const text = String(body || '').replace(/re_[A-Za-z0-9_]+/g, '[redacted]').replace(/Bearer\s+\S+/gi, 'Bearer [redacted]').slice(0, 500);
  try {
    const parsed = JSON.parse(text);
    return String(parsed.message || parsed.name || parsed.error || text).slice(0, 300);
  } catch { return text.slice(0, 300); }
}

function allowedOrigins(env, request) {
  const configured = (env.ALLOWED_ORIGINS || 'https://embark-growth.com,https://www.embark-growth.com').split(',').map(s => s.trim()).filter(Boolean);
  return new Set([...configured, new URL(request.url).origin]);
}

// CONTACT_TO may list several inboxes, separated by commas, semicolons or new lines.
// "Name <email>" is kept intact. Nothing here is a secret or a hardcoded recipient list.
function pageOf(request, data) {
  const sent = String(data.page || '').trim().slice(0, 300);
  if (sent) return sent;
  const link = sourceOf(request, data);
  if (!link) return '';
  try {
    const url = new URL(link);
    return (url.pathname + url.search).slice(0, 300);
  } catch { return ''; }
}

function sourceOf(request, data) {
  const candidates = [data.source, request.headers.get('referer')];
  for (const candidate of candidates) {
    const link = safeSource(candidate, request);
    if (link) return link;
  }
  return '';
}

function safeSource(value, request) {
  try {
    const url = new URL(String(value || '').trim());
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return '';
    const host = url.hostname.toLowerCase();
    const here = new URL(request.url).hostname.toLowerCase();
    const allowed = host === here || host === 'embark-growth.com' || host === 'www.embark-growth.com' || host === 'embark-main.pages.dev' || host.endsWith('.embark-main.pages.dev');
    if (!allowed) return '';
    return url.href.slice(0, 500);
  } catch { return ''; }
}

function recipients(value, fallback) {
  return String(value || fallback || '')
    .split(/[,;\n]+/)
    .flatMap(part => {
      const s = part.trim().replace(/^["']+|["']+$/g, '');
      if (!s) return [];
      if (s.includes('<') || s.includes('>')) return [s];
      return s.split(/\s+/).filter(Boolean);
    });
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') return json(405, { ok: false, error: 'method_not_allowed' });
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  const fail = (status, error, msg) => wantsJson ? json(status, { ok: false, error }) : html(status, msg);

  const origin = request.headers.get('origin');
  if (origin && !allowedOrigins(env, request).has(origin)) return fail(403, 'forbidden', 'Sorry, this request was not allowed.');

  let d = {};
  try {
    const type = request.headers.get('content-type') || '';
    d = type.includes('application/json') ? await request.json() : Object.fromEntries(new URLSearchParams(await request.text()));
  } catch { return fail(400, 'bad_request', 'Sorry, something went wrong. Please try again.'); }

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
  if (!v.message) v.message = '(No additional information)';

  const page = pageOf(request, d);
  const source = sourceOf(request, d);
  const subject = `New enquiry: ${v.company} (${v.need})`;
  const text = `Page: ${page || '-'}\nSource: ${source || '-'}\nName: ${v.name}\nEmail: ${v.email}\nCategory: ${v.need}\nCompany: ${v.company}\nPhone: ${v.phone || '-'}\nCountry: ${v.country || '-'}\nHeard about us: ${v.heard || '-'}\n\n${v.message}`;
  const to = recipients(env.CONTACT_TO, INBOX);

  try {
    if (env.RESEND_API_KEY && env.CONTACT_FROM && to.length) {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: env.CONTACT_FROM, to, reply_to: v.email, subject, text, html: `${source ? `<p><a href="${esc(source)}">${esc(source)}</a></p>` : ''}<pre style="font-family:Arial,sans-serif;white-space:pre-wrap">${esc(text)}</pre>` }),
      });
      if (!r.ok) {
        const detail = resendDetail(await r.text().catch(() => ''));
        console.error('contact delivery failed', { stage: 'resend', status: r.status, resend: detail, recipients: to.length });
        throw new Error(`resend ${r.status}`);
      }
    } else if (env.CONTACT_WEBHOOK_URL) {
      const r = await fetch(env.CONTACT_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...v, page, subject, receivedAt: new Date().toISOString(), source: 'embark-growth.com/contact' }) });
      if (!r.ok) {
        console.error('contact delivery failed', { stage: 'webhook', status: r.status, recipients: to.length });
        throw new Error(`webhook ${r.status}`);
      }
    } else {
      console.error('contact not configured', { hasKey: Boolean(env.RESEND_API_KEY), hasFrom: Boolean(env.CONTACT_FROM), recipients: to.length });
      return fail(503, 'not_configured', 'Sorry, the form is not connected yet. Please email prashant@embark.media.');
    }
  } catch (e) {
    if (!String(e && e.message || '').startsWith('resend ') && !String(e && e.message || '').startsWith('webhook ')) {
      console.error('contact delivery failed', { stage: 'exception', status: 0, resend: resendDetail(e && e.message) });
    }
    return fail(502, 'delivery_failed', 'Sorry, your message could not be sent. Please email prashant@embark.media.');
  }
  return wantsJson ? json(200, { ok: true }) : html(200, 'Thank you. We will be in touch.');
}
