import type { APIRoute } from 'astro';
import { SITE, SERVICES, AI_SERVICE, INDUSTRIES, CASES, LEADERSHIP, FAQ_HOME } from '../content/site';
import { PERSPECTIVES } from '../content/insights';

const u = (p: string) => new URL(p, SITE.url).href;
export const GET: APIRoute = () => {
  const lines = [
    `# ${SITE.name} | ${SITE.descriptor}`,
    '',
    `> ${SITE.name} is a growth consultancy based in ${SITE.city}. ${SITE.proposition} ${SITE.belief}`,
    '',
    `Contact: ${SITE.email}, ${SITE.phone}. Talk to us: ${u('/contact/')}`,
    '',
    '## Services',
    ...[...SERVICES, AI_SERVICE].map(s => `- [${s.name}](${u('/what-we-do/#' + s.slug)}): ${s.short} Typical length: ${s.duration}.`),
    `- [Readiness Score](${u('/readiness-score/')}): a free three-minute check of how ready a business is to enter or grow in the Gulf.`,
    `- [Intelligence](${u('/what-we-do/intelligence/')}): the data and tools Embark uses to test a recommendation before a client spends on it.`,
    '',
    '## Industries',
    ...INDUSTRIES.map(i => `- [${i.name}](${u('/industries/' + i.slug + '/')})`),
    '',
    '## Case studies',
    ...CASES.map((c: any) => `- [${c.client}](${u('/case-studies/' + c.slug + '/')}): ${c.metaDescription}`),
    '',
    '## Insights',
    ...PERSPECTIVES.map((p: any) => `- [${p.title}](${u('/insights/' + p.slug + '/')})`),
    '',
    '## Leadership',
    ...LEADERSHIP.map(p => `- ${p.name}, ${p.role}`),
    '',
    '## Frequently asked questions',
    ...FAQ_HOME.flatMap(f => [`### ${f.q}`, f.a, '']),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
