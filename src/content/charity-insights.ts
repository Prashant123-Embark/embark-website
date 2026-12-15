// Embark for Charities insights. Drafts for review. No client figures are used in these articles.
import type { Block } from './insights';
import { CH_ARTICLES_MORE } from './charity-insights-more';
import { CH_ARTICLES_PROBLEMS } from './charity-insights-problems';

export type CharityArticle = {
  slug: string; title: string; dek: string; topic: string; date: string; read: string; fluid: string;
  metaTitle: string; metaDescription: string; keypoints: string[]; body: Block[];
  next: { label: string; href: string; text: string };
  /** true keeps the article off the live site. Deploy previews and branch deploys show drafts (SHOW_DRAFTS=true). */
  draft?: boolean;
};

export const CH_TOPICS = ['Donor growth performance', 'Ramadan', 'Trust', 'Brand', 'Organic growth', 'Content', 'Search', 'Donor relationships', 'Planning'];

const CH_ARTICLES_BASE: CharityArticle[] = [
  {
    slug: 'roi-vs-roas',
    title: 'ROI vs ROAS: what should charities actually measure?',
    dek: 'A campaign can look excellent in an ad dashboard and still be a poor use of donor money.',
    topic: 'Donor growth performance', date: '2026-12-13', read: '6 min read', fluid: 'l-loop-midnight-right',
    metaTitle: 'ROI vs ROAS for charities: what to measure | Embark for Charities',
    metaDescription: 'Why return on ad spend is not the same as return on investment for charities, and the measures donor growth teams should use instead.',
    keypoints: ['ROAS tells you what an ad platform credits to an ad. ROI tells you what the charity gained after all its costs.', 'A first gift is rarely the full value of a donor. Measure what donors give over time.', 'Agree a small set of measures with finance before the campaign, not after.'],
    body: [
      { t: 'p', text: 'Most paid donor acquisition reports lead with ROAS, return on ad spend. Spend 10,000 and record 40,000 in donations, and the report says 4x. It is a useful number. It is also the number most likely to mislead a charity\'s leadership.' },
      { t: 'p', text: 'ROAS is calculated by the ad platform, using its own view of which ads deserve credit. It counts the donation on the day, not what that donor goes on to give. And it leaves out every other cost of bringing in the donations: creative, staff, agency fees, platform fees, payment processing and the cost of looking after the donor afterwards.' },
      { t: 'h2', text: 'What each number tells you' },
      { t: 'chart', kind: 'compare', title: 'ROAS and ROI side by side', note: 'A comparison of definitions.', cols: ['', 'ROAS', 'ROI'], rows: [['The question', 'What did the ads bring in, according to the platform?', 'What did the charity gain for everything it spent?'], ['Costs counted', 'Media spend only', 'Media, creative, people, fees and donor care'], ['Income counted', 'Donations the platform credits to an ad', 'All income the activity generated, over a set period'], ['Best used for', 'Comparing ads, audiences and creative within a channel', 'Deciding how much to invest, and where']] },
      { t: 'p', text: 'Neither number is wrong. ROAS is the right tool for day-to-day optimisation: which creative, which audience, which price point. ROI is the right tool for decisions that leadership and trustees care about: how much to spend next Ramadan, whether to enter a new market, whether a channel is worth keeping.' },
      { t: 'h2', text: 'Why a strong ROAS can still be a weak strategy' },
      { t: 'ul', items: ['It may be recruiting donors who give once and never return, while a lower-ROAS campaign brings in regular givers.', 'It may be taking credit for donations that would have happened anyway, from people already on your email list or searching for your name.', 'It may rely on a single emergency appeal that cannot be repeated.', 'It may be achieved on such a small budget that it tells you little about what would happen at scale.'] },
      { t: 'quote', text: 'The question is not whether the ads worked. It is whether the money was well spent.' },
      { t: 'h2', text: 'A better set of measures' },
      { t: 'p', text: 'You do not need a complex model to do better. Agree a short list with your finance team before the campaign starts, and report on it every week.' },
      { t: 'chart', kind: 'flow', title: 'Five measures worth tracking', note: 'Our recommended starting set.', steps: [{ label: 'Donation income', text: 'By appeal, market and channel.' }, { label: 'New donors', text: 'And the cost to recruit each one.' }, { label: 'Cost per donor', text: 'All costs divided by new donors.' }, { label: 'Second gift rate', text: 'How many give again within a set period.' }, { label: 'Value over time', text: 'What a donor gives in their first 12 months.' }] },
      { t: 'p', text: 'Twelve months is a practical window for most charities: long enough to include the next big giving season, short enough to act on. Where regular giving matters, track how many monthly or weekly donors are still active after three and six months.' },
      { t: 'h2', text: 'Questions to ask your agency or team' },
      { t: 'ul', items: ['Which costs are included in the return you are reporting?', 'How many of these donors were new to us?', 'What did donors recruited in last Ramadan give in the following year?', 'If we cut this campaign, how much income do we think we would actually lose?', 'What would you change if we doubled the budget?'] },
      { t: 'p', text: 'Good partners welcome these questions. They make the work better, and they make it easier to defend donor growth spend to trustees and donors who want to know their money is used responsibly.' },
    ],
    next: { label: 'Digital Marketing & Performance', href: '/charity/what-we-do/digital-marketing-performance/', text: 'How we plan and assess digital campaigns.' },
  },
  {
    slug: 'ramadan-starts-before-ramadan',
    title: 'Ramadan marketing starts before Ramadan: what charities should plan',
    dek: 'The decisions that shape Ramadan income are made in the autumn, not in the first week of the month.',
    topic: 'Ramadan', date: '2026-12-10', read: '7 min read', fluid: 'l-arc-midnight',
    metaTitle: 'Ramadan donor growth planning for charities | Embark for Charities',
    metaDescription: 'What charities should plan before Ramadan begins: products, calendar, content, search, ambassadors and paid media, with a working timeline.',
    keypoints: ['Ramadan moves about eleven days earlier each year, so last year\'s plan cannot simply repeat.', 'Products, prices, pages and content need to be ready before the first night.', 'Plan each phase of the month separately. The last ten nights are a campaign in their own right.'],
    body: [
      { t: 'p', text: 'For many Muslim charities, Ramadan brings in a large share of the year\'s income in about thirty days. That makes it tempting to treat it as one big campaign that starts when the month does. In practice, the charities that do well in Ramadan have usually made their most important decisions three to five months earlier.' },
      { t: 'p', text: 'The Hijri calendar adds a further complication. Ramadan arrives about eleven days earlier each year, so it moves through the seasons, school holidays and financial years. Last year\'s timings, media costs and even weather-related appeals may not apply.' },
      { t: 'h2', text: 'What needs to be decided early' },
      { t: 'ul', items: ['Which products and appeals you will lead with: Zakat, Iftar, food packs, Fidya, orphan sponsorship, water, Sadaqah Jariyah.', 'The price points for each, and which markets they apply to.', 'What last Ramadan taught you: which appeals, markets and days brought in the most, and which did not.', 'The campaign idea that ties the month together, and how each product fits inside it.', 'Budgets by market and phase, including how much to hold back for the last ten nights.'] },
      { t: 'h2', text: 'A working timeline' },
      { t: 'chart', kind: 'flow', title: 'Planning backwards from the first night', note: 'An indicative timeline. Adjust it to your charity\'s size and approval process.', steps: [{ label: '5 months out', text: 'Review last Ramadan. Set targets and priorities.' }, { label: '4 months', text: 'Agree products, prices and the campaign idea.' }, { label: '3 months', text: 'Brief creative, ambassadors and the website team.' }, { label: '6 weeks', text: 'Pages, calculators and content ready for review.' }, { label: '2 weeks', text: 'Warm-up content live. Paid media tested.' }] },
      { t: 'h2', text: 'Plan the month in phases' },
      { t: 'p', text: 'Donor behaviour changes through Ramadan. Early in the month, many people are deciding which charity to support. Around the start of the last ten nights, searches for how to calculate Zakat rise sharply. In the final week, attention turns to Laylat al-Qadr and giving on the odd nights. Each phase needs its own message, content and budget.' },
      { t: 'chart', kind: 'compare', title: 'What donors are doing, and what to give them', note: 'A planning framework.', cols: ['Phase', 'Donor mindset', 'What to prepare'], rows: [['Before Ramadan', 'Planning their giving', 'Warm-up content, Zakat explainers, early Iftar appeals'], ['First ten days', 'Choosing who to give to', 'Trust content, flagship appeal, clear products and prices'], ['Middle ten days', 'Giving regularly', 'Daily giving prompts, proof of delivery, ambassador posts'], ['Last ten nights', 'Giving the most', 'Zakat calculator, Laylat al-Qadr appeals, automated nightly giving']] },
      { t: 'h2', text: 'Search and the website' },
      { t: 'p', text: 'Pages that answer Ramadan questions need to be live and indexed weeks before they are needed, because search engines take time to find and rank them. That includes a Zakat calculator that works well on a phone, clear pages for Fidya and Kaffarah, and an explanation of how you deliver each product. The same content helps AI assistants give accurate answers when donors ask them.' },
      { t: 'h2', text: 'Ambassadors and partners' },
      { t: 'p', text: 'Ambassadors and creators need briefs, content plans and their giving pages set up before the month begins. A creator asked to post in the first week of Ramadan will often already be committed elsewhere.' },
      { t: 'quote', text: 'Ramadan rewards the charity that is ready on the first night, and still has something new to say on the twenty-seventh.' },
      { t: 'h2', text: 'After Eid' },
      { t: 'p', text: 'Plan the follow-up as carefully as the appeal. Thank donors, show them what their gifts delivered and invite them into giving that continues through the year. The review you write in the weeks after Eid is the first document of next year\'s plan.' },
    ],
    next: { label: 'Strategy & Growth Advisory', href: '/charity/what-we-do/strategy-growth-advisory/', text: 'How we plan Ramadan and the rest of the year.' },
  },
  {
    slug: 'donor-trust-beyond-the-donation-page',
    title: 'How charities build donor trust beyond the donation page',
    dek: 'Most of the work of earning trust happens before a donor arrives on your site, and after they leave it.',
    topic: 'Trust', date: '2026-12-06', read: '6 min read', fluid: 'l-drift-midnight',
    metaTitle: 'Building donor trust for charities | Embark for Charities',
    metaDescription: 'Where donor trust is really won and lost, and the practical communications that help charities keep the donors they recruit.',
    keypoints: ['Donors check a charity in several places before giving. Each one needs to reassure them.', 'Reporting back after a gift is the most reliable way to earn a second one.', 'Transparency works best as a routine, not a one-off annual report.'],
    body: [
      { t: 'p', text: 'Charities spend a great deal of effort on the donation page: fewer fields, clearer amounts, faster payment. All of that matters. But by the time a donor reaches the page, most of their decision about whether to trust you has already been made.' },
      { t: 'h2', text: 'Where donors decide' },
      { t: 'p', text: 'Before giving, especially for the first time or a larger amount, people look for reassurance. They search your name, read comments on your posts, check what others say about you, and increasingly ask AI assistants whether you are legitimate. Each of those places is part of your donor experience, whether you manage it or not.' },
      { t: 'chart', kind: 'flow', title: 'The places a donor checks', note: 'A typical path. Each step can lose them.', steps: [{ label: 'An appeal', text: 'A post, ad or ambassador story.' }, { label: 'Your profile', text: 'Comments, recent posts, proof of work.' }, { label: 'Search', text: 'Your name, reviews, news, AI answers.' }, { label: 'Your website', text: 'How you work, where money goes.' }, { label: 'The gift', text: 'A simple, secure donation.' }] },
      { t: 'h2', text: 'Five habits of charities donors trust' },
      { t: 'ul', items: ['They show delivery, not just need. A photo of a completed well or a food distribution answers the question every donor has.', 'They explain how they work: who delivers projects, how costs are covered, how Zakat is handled.', 'They answer questions in public. A comment left unanswered is read by many people besides the person who asked.', 'They report back to donors personally, with updates linked to what the donor actually gave.', 'They are consistent. The same name, look and tone everywhere makes a charity easier to recognise and harder to impersonate.'] },
      { t: 'quote', text: 'The best reason to give again is seeing what your last gift did.' },
      { t: 'h2', text: 'Make transparency routine' },
      { t: 'p', text: 'An annual report is read by few donors. A regular rhythm of short updates is seen by many. Agree with your programmes and finance teams what you can share, how quickly field updates can reach the marketing team, and who signs them off. Then build it into the weekly content plan, alongside appeals.' },
      { t: 'h2', text: 'After the first gift' },
      { t: 'p', text: 'The days after a first donation are when a donor is most interested in you. A thank you that arrives quickly, an update when the project is delivered and an invitation to give again at the right moment will do more for retention than any acquisition campaign. Map what a new donor receives in their first 90 days, and fix the gaps.' },
      { t: 'h2', text: 'Questions for your team' },
      { t: 'ul', items: ['What does a new donor find when they search our name today?', 'How long does it take a field update to reach our social channels?', 'Who answers comments and messages, and how quickly?', 'What does a donor hear from us between their first and second gift?'] },
    ],
    next: { label: 'Audience Engagement & Impact Communications', href: '/charity/what-we-do/audience-engagement-impact/', text: 'How we help charities report back and keep supporters engaged.' },
  },
  {
    slug: 'how-donors-search',
    title: 'How donors use Google and AI search when choosing a charity',
    dek: 'Donors ask search engines and AI assistants the same questions they once asked friends and imams.',
    topic: 'Search', date: '2026-12-02', read: '6 min read', fluid: 'l-arc-midnight-right',
    metaTitle: 'How donors use Google and AI search | Embark for Charities',
    metaDescription: 'What donors search for before they give, how AI assistants are changing charity discovery, and what charities can do to be found and described accurately.',
    keypoints: ['Donors search for causes, giving types and answers, not only charity names.', 'Search interest follows the giving calendar. Pages must be ready before demand peaks.', 'AI assistants draw on clear, consistent, well-structured information. Give them some.'],
    body: [
      { t: 'p', text: 'When a donor decides to give, they often start with a question rather than a charity: how much Zakat do I owe, what is Fidya, where can I sponsor an orphan, which charities are working in Sudan. Whoever answers that question clearly has a good chance of receiving the gift.' },
      { t: 'h2', text: 'Three kinds of search' },
      { t: 'chart', kind: 'compare', title: 'What donors search for', note: 'A planning framework.', cols: ['Type', 'Examples', 'What helps you appear'], rows: [['Questions', 'How to calculate Zakat, what is Sadaqah Jariyah', 'Clear explainer pages and tools'], ['Causes and products', 'Sponsor an orphan, build a water well, Gaza appeal', 'A dedicated page for each product'], ['Your name', 'Your charity plus reviews, Zakat, contact', 'Consistent information and good reputation']] },
      { t: 'p', text: 'Many charities focus on the third and neglect the first two. Yet question and cause searches are where new donors come from. Someone searching your name already knows you.' },
      { t: 'h2', text: 'Search follows the calendar' },
      { t: 'p', text: 'Interest in giving terms rises and falls through the year. For Muslim charities, searches about calculating Zakat tend to rise as the last ten nights of Ramadan begin. Qurban searches climb in the weeks before Dhul Hijjah. Winter appeals follow the first cold weather in donor countries. Pages need to be published and indexed before these peaks, not during them.' },
      { t: 'h2', text: 'What AI search changes' },
      { t: 'p', text: 'More donors now ask ChatGPT, Gemini, Copilot or Google\'s AI Overviews for advice. These tools summarise information from across the web, and they tend to repeat what is clear, consistent and widely cited. If your charity\'s details are vague, contradictory or hard to find, the answer may leave you out, or describe you inaccurately.' },
      { t: 'ul', items: ['Explain who you are, where you work and how you deliver in plain sentences on your own site.', 'Answer common donor questions directly, one question per section, with a short factual answer first.', 'Keep your name, registration details and description consistent everywhere they appear.', 'Use structured data for your organisation, FAQs and articles so machines can read the facts.', 'Earn mentions from credible sources: news, partners and platforms that donors trust.'] },
      { t: 'quote', text: 'Write for the donor\'s question first. Search engines and AI assistants follow.' },
      { t: 'h2', text: 'A simple audit you can run' },
      { t: 'ul', items: ['Search ten questions your donors ask. Do you appear? Who does?', 'Ask two AI assistants to recommend a charity for your main cause. Are you mentioned, and is what they say correct?', 'Check that every main product has its own page that loads quickly on a phone.', 'List the giving moments in your year and check which have a page ready in time.'] },
      { t: 'p', text: 'The results usually show a few clear gaps. Closing them is slower than launching an ad campaign, but the pages keep working year after year.' },
    ],
    next: { label: 'Organic Growth and Visibility', href: '/charity/what-we-do/organic-growth/', text: 'How we approach SEO and AI search for charities.' },
  },
];

const SHOW_DRAFTS = process.env.SHOW_DRAFTS === 'true';

/** All published charity articles, newest first. */
export const CH_ARTICLES: CharityArticle[] = [...CH_ARTICLES_PROBLEMS, ...CH_ARTICLES_BASE, ...CH_ARTICLES_MORE]
  .filter(a => SHOW_DRAFTS || !a.draft)
  .sort((a, b) => b.date.localeCompare(a.date));
