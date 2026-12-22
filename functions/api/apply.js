// Cloudflare Pages Function for careers applications.
// Behaviour matches netlify/functions/apply.mjs, which is kept as the reference.
// Applications are delivered to the public inbox below. RESEND_API_KEY and CONTACT_FROM
// come only from the Pages environment. CONTACT_FROM must be an address on a domain
// verified in Resend. Nothing secret is stored in this file.

const INBOX = 'prashant@embark.media';
const MAX = { name: 120, email: 200, phone: 40, role: 120, linkedin: 300, note: 2000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[0-9+().\- ]{6,40}$/;
const LINKEDIN = /^https:\/\/([a-z]{2,3}\.)?(www\.)?linkedin\.com\/in\/[^\s/?#]+\/?(\?.*)?$/i;
const CV_TYPES = {
  'application/pdf': 'pdf',
  'application/msword': 'doc',
  'application/vnd.ms-word': 'doc',
  'application/x-msword': 'doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
};
const CV_MAX = 4 * 1024 * 1024;

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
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

// CAREERS_TO (or CONTACT_TO) may list several inboxes. Same rules as the contact function.
function field(data, key) {
  return data.get ? data.get(key) : data[key];
}

function pageOf(request, data) {
  const sent = String(field(data, 'page') || '').trim().slice(0, 300);
  if (sent) return sent;
  const link = sourceOf(request, data);
  if (!link) return '';
  try {
    const url = new URL(link);
    return (url.pathname + url.search).slice(0, 300);
  } catch { return ''; }
}

function sourceOf(request, data) {
  const candidates = [field(data, 'source'), request.headers.get('referer')];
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

function bytesToBase64(bytes) {
  let binary = '';
  const chunk = 0x2000;
  for (let i = 0; i < bytes.length; i += chunk) binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  return btoa(binary);
}

// Browsers often send an empty or generic MIME type for Word files. The careers form
// accepts PDF and Word by extension, so the server does the same when the type is unusable.
function cvKind(file) {
  const type = String(file.type || '').split(';')[0].trim().toLowerCase();
  if (CV_TYPES[type]) return CV_TYPES[type];
  const generic = !type || type === 'application/octet-stream' || type === 'application/zip' || type === 'application/x-zip-compressed';
  if (!generic) return '';
  const ext = (String(file.name || '').match(/\.([a-z0-9]+)$/i) || [])[1]?.toLowerCase();
  if (ext === 'pdf' || ext === 'doc' || ext === 'docx') return ext;
  return '';
}

export async function onRequest(context) {
  const { request, env } = context;
  if (request.method !== 'POST') return json(405, { ok: false, error: 'method_not_allowed' });
  const origin = request.headers.get('origin');
  if (origin && !allowedOrigins(env, request).has(origin)) return json(403, { ok: false, error: 'forbidden' });

  let fd;
  try { fd = await request.formData(); } catch { return json(400, { ok: false, error: 'bad_request' }); }

  if (fd.get('website')) return json(200, { ok: true });
  const started = Number(fd.get('started') || 0);
  if (started && Date.now() - started < 3000) return json(400, { ok: false, error: 'too_fast' });

  const v = {}; const errors = [];
  for (const k of Object.keys(MAX)) v[k] = String(fd.get(k) ?? '').trim().slice(0, MAX[k]);
  if (!v.name) errors.push('name');
  if (!EMAIL.test(v.email)) errors.push('email');
  if (v.phone && !PHONE.test(v.phone)) errors.push('phone');
  if (!v.role) errors.push('role');
  if (!LINKEDIN.test(v.linkedin)) errors.push('linkedin');
  const cv = fd.get('cv');
  const kind = cv && typeof cv !== 'string' ? cvKind(cv) : '';
  if (!cv || typeof cv === 'string' || !cv.size || cv.size > CV_MAX || !kind) errors.push('cv');
  if (errors.length) return json(422, { ok: false, error: 'invalid', fields: errors });

  const bytes = new Uint8Array(await cv.arrayBuffer());
  const safe = v.name.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 60) || 'applicant';
  const filename = `CV-${safe}.${kind}`;
  const page = pageOf(request, fd);
  const source = sourceOf(request, fd);
  const subject = `Application: ${v.role} (${v.name})`;
  const text = `Page: ${page || '-'}\nSource: ${source || '-'}\nPosition: ${v.role}\nName: ${v.name}\nEmail: ${v.email}\nPhone: ${v.phone || '-'}\nLinkedIn: ${v.linkedin}\nCV: ${filename}\n\n${v.note || '(no message)'}`;
  const content = bytesToBase64(bytes);
  const to = recipients(env.CAREERS_TO || env.CONTACT_TO, INBOX);

  try {
    if (env.RESEND_API_KEY && env.CONTACT_FROM && to.length) {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: env.CONTACT_FROM, to, reply_to: v.email, subject, text, html: `${source ? `<p><a href="${esc(source)}">${esc(source)}</a></p>` : ''}<pre style="font-family:Arial,sans-serif;white-space:pre-wrap">${esc(text)}</pre>`, attachments: [{ filename, content }] }),
      });
      if (!r.ok) {
        const detail = resendDetail(await r.text().catch(() => ''));
        console.error('application delivery failed', { stage: 'resend', status: r.status, resend: detail, recipients: to.length });
        throw new Error(`resend ${r.status}`);
      }
    } else if (env.CAREERS_WEBHOOK_URL) {
      const r = await fetch(env.CAREERS_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...v, page, subject, cv: { filename, type: cv.type, base64: content }, receivedAt: new Date().toISOString(), source: 'embark-growth.com/careers' }) });
      if (!r.ok) {
        console.error('application delivery failed', { stage: 'webhook', status: r.status, recipients: to.length });
        throw new Error(`webhook ${r.status}`);
      }
    } else {
      console.error('application not configured', { hasKey: Boolean(env.RESEND_API_KEY), hasFrom: Boolean(env.CONTACT_FROM), recipients: to.length });
      return json(503, { ok: false, error: 'not_configured' });
    }
  } catch (e) {
    if (!String(e && e.message || '').startsWith('resend ') && !String(e && e.message || '').startsWith('webhook ')) {
      console.error('application delivery failed', { stage: 'exception', status: 0, resend: resendDetail(e && e.message) });
    }
    return json(502, { ok: false, error: 'delivery_failed' });
  }
  return json(200, { ok: true });
}
