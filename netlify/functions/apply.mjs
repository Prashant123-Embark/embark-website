// Embark careers application handler (Netlify Function).
// Accepts multipart/form-data with a CV file, validates it, then delivers by ONE of:
//   1. Email via Resend with the CV attached: RESEND_API_KEY, CAREERS_TO (or CONTACT_TO), CONTACT_FROM
//   2. A webhook/ATS: CAREERS_WEBHOOK_URL (receives JSON, CV as base64)
// If neither is configured it returns 503, so an applicant is never told it was sent when it wasn't.

const MAX = { name: 120, email: 200, phone: 40, role: 120, linkedin: 300, note: 2000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[0-9+()\- ]{6,40}$/;
const LINKEDIN = /^https:\/\/([a-z]{2,3}\.)?(www\.)?linkedin\.com\/in\/[^\s/?#]+\/?(\?.*)?$/i;
const CV_TYPES = { 'application/pdf': 'pdf', 'application/msword': 'doc', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx' };
const CV_MAX = 4 * 1024 * 1024;
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || 'https://embark-growth.com,https://www.embark-growth.com').split(',');

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export default async (req) => {
  if (req.method !== 'POST') return json(405, { ok: false, error: 'method_not_allowed' });
  const origin = req.headers.get('origin');
  if (origin && process.env.CONTEXT === 'production' && !ALLOWED_ORIGINS.includes(origin)) return json(403, { ok: false, error: 'forbidden' });

  let fd;
  try { fd = await req.formData(); } catch { return json(400, { ok: false, error: 'bad_request' }); }

  // Spam: honeypot must be empty; form open for at least 3 seconds.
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
  if (!cv || typeof cv === 'string' || !cv.size || cv.size > CV_MAX || !CV_TYPES[cv.type]) errors.push('cv');
  if (errors.length) return json(422, { ok: false, error: 'invalid', fields: errors });

  const buf = Buffer.from(await cv.arrayBuffer());
  const safe = v.name.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 60) || 'applicant';
  const filename = `CV-${safe}.${CV_TYPES[cv.type]}`;
  const subject = `Application: ${v.role} (${v.name})`;
  const text = `Role: ${v.role}\nName: ${v.name}\nEmail: ${v.email}\nPhone: ${v.phone || '-'}\nLinkedIn: ${v.linkedin}\n\n${v.note || '(no note)'}`;

  try {
    const to = process.env.CAREERS_TO || process.env.CONTACT_TO;
    if (process.env.RESEND_API_KEY && to && process.env.CONTACT_FROM) {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: process.env.CONTACT_FROM, to: to.split(','), reply_to: v.email, subject, text, attachments: [{ filename, content: buf.toString('base64') }] }),
      });
      if (!r.ok) throw new Error(`resend ${r.status}`);
    } else if (process.env.CAREERS_WEBHOOK_URL) {
      const r = await fetch(process.env.CAREERS_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...v, subject, cv: { filename, type: cv.type, base64: buf.toString('base64') }, receivedAt: new Date().toISOString(), source: 'embark-growth.com/careers' }) });
      if (!r.ok) throw new Error(`webhook ${r.status}`);
    } else {
      return json(503, { ok: false, error: 'not_configured' });
    }
  } catch (e) {
    console.error('application delivery failed', e);
    return json(502, { ok: false, error: 'delivery_failed' });
  }
  return json(200, { ok: true });
};
