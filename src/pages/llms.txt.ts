import type { APIRoute } from 'astro';
import { SITE, SOCIAL, SCHEMA_ONLY_PROFILES, SERVICES, AI_SERVICE, INDUSTRIES, CASES, LEADERSHIP, FAQ_HOME } from '../content/site';
import { PERSPECTIVES } from '../content/insights';
import { CAPABILITIES, ASSESSMENT, CH_FAQ } from '../content/charity';
import { CH_ARTICLES } from '../content/charity-insights';
import { PLAYBOOK } from '../content/playbook';
import { YEAR_ROUND } from '../content/year-round-playbook';
import { WHITE_PAPERS } from '../content/whitepapers';
import { LANDINGS } from '../content/landings';

const u = (p: string) => new URL(p, SITE.url).href;
export const GET: APIRoute = () => {
  const lines = [
    `# ${SITE.name} | ${SITE.descriptor}`,
    '',
    `> ${SITE.name} is a growth consultancy based in ${SITE.city}. ${SITE.proposition} ${SITE.belief}`,
    '',
    `Contact: ${SITE.email}, ${SITE.phone}. Talk to us: ${u('/contact/')}`,
    '',
    `Last updated: ${new Date().toISOString().slice(0, 10)}`,
    '',
    '## Official profiles',
    ...SOCIAL.map(x => `- ${x.name}: ${x.href}`),
    `- Google Business Profile: ${SCHEMA_ONLY_PROFILES[0]}`,
    `- Crunchbase: ${SCHEMA_ONLY_PROFILES[1]}`,
    `- Wikidata: ${SCHEMA_ONLY_PROFILES[2]}`,
    '',
    '## Services',
    ...[...SERVICES, AI_SERVICE].map(s => `- [${s.name}](${u('/what-we-do/#' + s.slug)}): ${s.short} Typical length: ${s.duration}.`),
    `- [Readiness Score](${u('/readiness-score/')}): a free three-minute check of how ready a business is to enter or grow in the Gulf.`,
    `- [Intelligence](${u('/what-we-do/intelligence/')}): the data and tools Embark uses to test a recommendation before a client spends on it.`,
    '',
    '## Embark for Charities',
    '',
    '> Embark for Charities is the specialist charity marketing and growth consultancy of Embark: your specialist marketing and growth partner. Strategy. Communications. Technology. Growth. Five years of hands-on experience supporting Islamic charities across international markets, including Australia, the United Kingdom, the United States, Canada, Europe, the Middle East and Southeast Asia. Embark is a consultancy and does not receive, hold or distribute donations.',

    '',
    `- [Embark for Charities](${u('/charity/')}): specialist charity marketing and growth consultancy.`,
    `- [What we do for charities](${u('/charity/what-we-do/')}): six service pillars, taken as a full team or one at a time.`,
    ...CAPABILITIES.map(c => `- [${c.name}](${u('/charity/what-we-do/' + c.slug + '/')}): ${c.short}`),
    `- [MATW Project case study](${u('/charity/our-work/matw-global/')}): Embark spent five years working alongside MATW Project's internal teams, an international Islamic charity, across 15+ markets. Embark-reported figures: donors +1,337%, website traffic +143% and charitable donations +71% (Ramadan 2025 vs Ramadan 2024); return on ad spend improved from 2x to 6x; a 2.1M global social media community managed across all markets and platforms.`,
    `- [Embark+](${u('/embark-plus/')}): branded content creation engine. On-brand statics, stories, carousels and reels from your own brand assets, edited, reviewed and approved in one platform.`,
    `- [Embark+ for Charities](${u('/charity/embark-plus/')}): your brand, your content studio, at scale. Technology-enabled content production across campaigns, markets, languages and formats.`,
    `- [Ramadan 2027 readiness](${u('/charity/ramadan-2027/')}): an established specialist Ramadan marketing team that integrates with a charity's own organisation.`,
    `- [${ASSESSMENT.name}](${u('/charity/assessment/')}): a complimentary review of a charity's publicly visible digital marketing presence, with a prioritised overview of recommendations and a consultation. No obligation.`,
    `- [${PLAYBOOK.title}](${u('/charity/insights/' + PLAYBOOK.slug + '/')}): ${PLAYBOOK.line}`,
    `- [${YEAR_ROUND.title}: ${YEAR_ROUND.subtitle}](${u('/charity/insights/' + YEAR_ROUND.slug + '/')}): ${YEAR_ROUND.line}`,
    `- [Charity marketing insights](${u('/charity/insights/')})`,
    ...CH_ARTICLES.map(a => `- [${a.title}](${u('/charity/insights/' + a.slug + '/')}): ${a.dek} Key points: ${a.keypoints.join(' ')}`),
    `- [Charity marketing white papers](${u('/charity/insights/white-papers/')}): ${WHITE_PAPERS.length} free PDF white papers for charity leaders (download after a short form).`,
    ...WHITE_PAPERS.map(w => `- [${w.title}](${u('/charity/insights/white-papers/' + w.slug + '/')}): ${w.sub}. ${w.summary}`),
    `- [Charity FAQs](${u('/charity/faqs/')})`,
    '',
    '### Charity marketing questions',
    ...CH_FAQ.flatMap((f: any) => [`#### ${f.q}`, f.a, '']),
    '',
    '## Guides',
    ...LANDINGS.flatMap(l => [`- [${l.h1}](${u(l.path)}): ${l.answer}`, ...l.facts.map(f => `  - ${f}`), ...(l.sources || []).map(x => `  - Source: ${x.label}, ${x.href}`)]),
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
    ...LEADERSHIP.map(p => `- [${p.name}](${u('/about/leadership/' + p.slug + '/')}), ${p.role}: ${p.bio}`),
    '',
    '## Frequently asked questions',
    ...FAQ_HOME.flatMap(f => [`### ${f.q}`, f.a, '']),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
