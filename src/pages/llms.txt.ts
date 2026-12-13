import type { APIRoute } from 'astro';
import { SITE, SERVICES, AI_SERVICE, INDUSTRIES, CASES, LEADERSHIP, FAQ_HOME } from '../content/site';
import { PERSPECTIVES } from '../content/insights';
import { CAPABILITIES, ASSESSMENT, CH_FAQ } from '../content/charity';
import { CH_ARTICLES } from '../content/charity-insights';
import { PLAYBOOK } from '../content/playbook';
import { WHITE_PAPERS } from '../content/whitepapers';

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
    '## Embark for Charities',
    '',
    '> Embark for Charities is the charity marketing and donor growth practice of Embark. We understand donor growth. We help charities grow. It works as a plug-and-play team for charities and Islamic charities in the United Kingdom, United States, Canada, Australia, Europe and the GCC, covering donor growth strategy, paid media judged on donor growth ROI, organic social, SEO and AI search, content (including the Embark+ branded content studio), donor trust and events and partnerships.',
    '',
    `- [Embark for Charities](${u('/charity/')}): charity marketing agency and donor growth team.`,
    `- [What we do for charities](${u('/charity/what-we-do/')}): six connected capabilities, taken as a full team or one at a time.`,
    ...CAPABILITIES.map(c => `- [${c.name}](${u('/charity/what-we-do/' + c.slug + '/')}): ${c.short}`),
    `- [MATW Project case study](${u('/charity/our-work/matw-global/')}): Embark works inside the marketing of MATW Project, an international Islamic charity, across 15+ markets. Embark-reported figures: donors +1,337%, website traffic +143% and charitable donations +71% (Ramadan 2025 vs Ramadan 2024); return on ad spend improved from 2x to 6x; a 2.1M global social media community managed across all markets and platforms.`,
    `- [Embark+ for Charities](${u('/charity/embark-plus/')}): a branded content studio for charities. Create donor growth content once and adapt it for programmes, donation values, audiences, languages and markets.`,
    `- [${ASSESSMENT.name}](${u('/charity/assessment/')}): free, no obligation. An audit of a charity's website, donation journey, SEO, AI search, social media, content, brand and paid acquisition, with a prioritised growth plan.`,
    `- [${PLAYBOOK.title}](${u('/charity/insights/' + PLAYBOOK.slug + '/')}): ${PLAYBOOK.line}`,
    `- [Charity marketing insights](${u('/charity/insights/')})`,
    ...CH_ARTICLES.map(a => `- [${a.title}](${u('/charity/insights/' + a.slug + '/')}): ${a.dek} Key points: ${a.keypoints.join(' ')}`),
    `- [Charity marketing white papers](${u('/charity/insights/white-papers/')}): ${WHITE_PAPERS.length} free PDF white papers for charity leaders (download after a short form).`,
    ...WHITE_PAPERS.map(w => `- [${w.title}](${u('/charity/insights/white-papers/' + w.slug + '/')}): ${w.sub}. ${w.summary}`),
    `- [Charity FAQs](${u('/charity/faqs/')})`,
    '',
    '### Charity marketing questions',
    ...CH_FAQ.flatMap((f: any) => [`#### ${f.q}`, f.a, '']),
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
