// Embark for Charities. Copy for Prashant's review (13 Dec 2026).
// MATW figures follow the Islamic charity credentials evidence register (Dec 2026):
// working figures are labelled as such and never attributed to Embark alone.

export const CH = {
  base: '/charity/',
  name: 'Embark for Charities',
  category: 'Specialist Charity Marketing & Growth Consultancy',
  proposition: 'Your specialist marketing and growth partner.',
  tagline: 'Strategy. Communications. Technology. Growth.',
  sub: 'Embark is a specialist marketing and growth consultancy with five years of hands-on experience supporting Islamic charities across international markets.',
  more: [
    'We bring together strategy, creative communications, digital marketing, technology and operational expertise to help charitable organisations strengthen their brand, engage their audiences and improve marketing effectiveness.',
    'An experienced team that integrates with your organisation, without the cost and complexity of building every capability internally.',
  ],
  hero: 'Helping charities grow their reach, strengthen trust and communicate their impact.',
  close: 'Your mission. Your ambition. The team to help you grow.',
};

export const CH_NAV = [
  { label: 'Overview', href: '/charity/' },
  { label: 'What we do', href: '/charity/what-we-do/' },
  { label: 'Ramadan 2027', href: '/charity/ramadan-2027/' },
  { label: 'MATW Project', href: '/charity/our-work/matw-global/' },
  { label: 'Embark+', href: '/charity/embark-plus/' },
  { label: 'Insights', href: '/charity/insights/' },
  { label: 'White papers', href: '/charity/insights/white-papers/' },
  { label: 'FAQs', href: '/charity/faqs/' },
];

/* ---------------- Free assessment ---------------- */
export const ASSESSMENT = {
  name: 'Complimentary Charity Marketing Audit',
  headline: 'Discover where your charity could grow.',
  text: 'Get a complimentary review of your charity\'s digital marketing presence and identify practical opportunities to improve visibility, audience engagement and marketing efficiency.',
  free: 'No obligation. Just practical insights to help your organisation make better marketing decisions.',
  areas: [
    { t: 'Website user experience', d: 'How easily people find what they need on your website, on a phone as well as a laptop.' },
    { t: 'Search and AI search visibility', d: 'Whether you appear when people search for your causes, and what AI assistants say about you.' },
    { t: 'Organic social media', d: 'How your social channels are growing and how people engage with them.' },
    { t: 'Brand and campaign communications', d: 'How clear, consistent and recognisable your brand and campaigns are.' },
    { t: 'Content effectiveness', d: 'Whether your content explains the need, shows the impact and keeps pace with your campaigns.' },
    { t: 'Donor trust and impact communication', d: 'How clearly you show what your programmes deliver and how you work.' },
    { t: 'Publicly visible marketing opportunities', d: 'Gaps and opportunities we can see from the outside, across your channels.' },
  ],
  receive: ['A prioritised overview of recommendations', 'Practical opportunities to improve visibility, engagement and efficiency', 'A consultation with our charity marketing team'],
  how: 'One of our team reviews your publicly visible marketing presence and writes up a prioritised overview of recommendations, followed by a consultation with our charity marketing team. The review uses only publicly observable information. Anything that needs internal data is agreed with you first and accessed only with your authorisation. It is not an automated scan.',
  markets: ['United Kingdom', 'United States', 'Canada', 'Australia', 'UAE', 'Saudi Arabia', 'Europe', 'Several markets', 'Other'],
};

/* ---------------- Home ---------------- */
export const CH_HOME = {
  plug: {
    label: 'How we work',
    title: 'The team you need. Without having to build it.',
    text: [
      'Building an experienced charity marketing department takes time, investment and specialist knowledge.',
      'Embark brings together an established team with five years of practical experience in Islamic charity marketing. Our specialists integrate with your existing organisation, systems and approval processes, allowing you to access the capabilities you need without recruiting an entire department.',
      'Whether you need a complete outsourced marketing function or additional support in specific areas, our model adapts to your organisation\'s requirements.',
    ],
    points: [
      { t: 'Ready to integrate', d: 'We work inside your existing team, structures and approval processes. Your leadership sets the direction.' },
      { t: 'The right capabilities', d: 'Strategy and execution, from marketing planning to digital media, social, content and search, without building each one in-house.' },
      { t: 'From thinking to doing', d: 'We spot the opportunity, agree the plan with you and help deliver the work, then report on what it achieved.' },
    ],
    note: 'Your leadership sets the direction. We bring the expertise, people and execution.',
    yours: ['Leadership and trustees', 'Programmes and field teams', 'Finance', 'Supporter care', 'Your marketing team'],
    ours: ['Strategy and growth advisory', 'Digital marketing and performance', 'Organic growth and visibility', 'Creative production and Embark+', 'Impact communications', 'Marketing technology and reporting'],
  },
  challenges: {
    title: 'What makes charity growth hard',
    lead: 'Behind every appeal are people waiting for help, and behind every donation is someone trusting you to use it well. Most charity teams we meet are not short of commitment. They are short of time, people and a clear view of what is working.',
    items: [
      { t: 'The need keeps growing', d: 'Emergencies, hard winters and Ramadan arrive whether the team is ready or not, and every appeal has real families depending on it.' },
      { t: 'Declining return on ad spend', d: 'For many charities, the same advertising budget now brings in less than it used to. Paid media on its own is no longer enough to grow.' },
      { t: 'Earning and keeping trust', d: 'Donors want to see that their gift arrived and what it changed. Many give once and are not heard from again.' },
      { t: 'So many versions to make', d: 'Each appeal needs content for every platform, market, language and donation value, and the moment will not wait.' },
      { t: 'Being found', d: 'Donors search, scroll and ask AI assistants before they choose where to give. Many good charities do not appear.' },
      { t: 'Small teams carrying a lot', d: 'A few people are asked to plan, create, post, report and answer donors, often all in the same week.' },
    ],
  },
  growth: {
    title: 'What growth looks like',
    items: [
      { t: 'More giving', d: 'Donors giving more, and more often, judged on what each new donor costs.' },
      { t: 'More donors', d: 'New supporters in the markets and communities you want to reach.' },
      { t: 'Donors who stay', d: 'People who give again after their first gift, and outside the busiest season.' },
      { t: 'Greater reach', d: 'An audience that grows through search, social and the people who share your work.' },
    ],
  },
  who: {
    title: 'Charity marketing specialists who also do the work',
    text: [
      'We spent five years alongside the marketing team of a large international Islamic charity, planning Ramadan, running organic social across many countries, briefing ambassadors and reviewing digital performance every week.',
      'That is where our view of charity growth comes from. We know the giving calendar, the questions supporters ask and the care that charitable work demands. We also have the people to plan the work and to carry it out.',
    ],
  },
};

/* ---------------- Capabilities ---------------- */
export type Capability = {
  slug: string; n: string; name: string; short: string; intro: string; items: string[];
  why: string; how: string[]; connects: string; matw?: string; articles: string[];
  metaTitle: string; metaDescription: string;
};
export const CAPABILITIES: Capability[] = [
  {
    slug: 'strategy-growth-advisory', n: '01', name: 'Strategy & Growth Advisory',
    short: 'Marketing planning, market intelligence, audience research and organisational growth strategies.',
    intro: 'A charity\'s marketing works better when it is planned as a year and grounded in evidence. We help you understand your audiences and markets, set priorities and turn them into a marketing plan and calendar your teams can work from.',
    items: ['Charity marketing strategy', 'Annual marketing and communications calendars', 'Market intelligence and opportunity mapping', 'Audience research and segmentation', 'Ramadan, Qurban and seasonal marketing planning', 'Budget allocation and investment planning', 'Organisational growth strategy'],
    why: 'Without a plan, every campaign competes with every other for attention, budget and the same audiences. With one, each channel knows what it is doing and when, and the biggest moments are prepared months ahead.',
    how: ['Start from your objectives, your programmes and last year\'s results.', 'Map the year, from Ramadan and Qurban to winter, emergencies and regular giving periods.', 'Decide which markets, audiences and channels get priority, and what each should deliver.', 'Agree the calendar and budget with your leadership, then review it every quarter.'],
    connects: 'The plan sets the brief for digital marketing, organic growth, content and impact communications, so the whole year points in one direction.',
    matw: 'With MATW Project we wrote the Ramadan campaign briefs from 2024 onwards, and presented a Ramadan 2027 strategy to its leadership in September 2026, built from what Ramadan 2026 showed.',
    articles: ['ramadan-starts-before-ramadan'],
    metaTitle: 'Charity Marketing Strategy & Growth Advisory | Embark for Charities',
    metaDescription: 'Charity marketing strategy, market intelligence, audience research and annual and Ramadan marketing planning, from a specialist team that also delivers the work.',
  },
  {
    slug: 'digital-marketing-performance', n: '02', name: 'Digital Marketing & Performance',
    short: 'Digital media planning, analytics, marketing efficiency and campaign performance assessment.',
    intro: 'Paid digital media can reach the right audiences at scale, or it can spend a lot of money on clicks. We plan, run and assess digital campaigns so you can see what each pound, dollar or dirham achieved, and move budget accordingly.',
    items: ['Digital media planning', 'Paid social and search campaign management', 'Analytics and measurement set-up', 'ROI and ROAS assessment', 'Marketing efficiency reviews', 'Channel and campaign performance analysis', 'Performance reporting and recommendations'],
    why: 'A strong return on ad spend inside an ad platform is not the same as a good return for the charity. We look at what campaigns achieve over time, what they cost and how paid media sits alongside everything else.',
    how: ['Agree what success means for each campaign, and how it will be measured.', 'Plan spend around the year rather than a flat monthly budget.', 'Run campaigns on Meta, Google, TikTok and Snapchat, and test creative and audiences.', 'Review results every week and move budget towards the campaigns and markets that perform.'],
    connects: 'Digital marketing works best when it follows the plan, uses strong content and lands on a website that is easy to use.',
    matw: 'With MATW Project we reviewed paid media performance weekly, planned spend around the giving calendar and met Meta and TikTok every quarter.',
    articles: ['roi-vs-roas'],
    metaTitle: 'Digital Marketing & Performance for Charities | Embark for Charities',
    metaDescription: 'Digital media planning, analytics and campaign performance assessment for charities, measured on ROI as well as ROAS. Meta, Google, TikTok and Snapchat.',
  },
  {
    slug: 'organic-growth', n: '03', name: 'Organic Growth & Visibility',
    short: 'SEO, AI search visibility, social media strategy and audience development.',
    intro: 'Organic social, search and online PR build a charity\'s audience and authority over time. We plan and run that work so people find you, follow you and hear from you all year, not only during campaigns.',
    items: ['Social media strategy and management', 'Community management and audience development', 'Organic content planning and distribution', 'Search engine optimisation (SEO)', 'AI search and answer engine visibility', 'Online PR and digital authority', 'Search behaviour research and content opportunities'],
    why: 'Paid media stops the moment the budget does. An engaged following, pages that rank and clear answers that AI assistants can quote keep working, and they make every paid campaign more efficient.',
    how: ['Plan content by market and platform every week, with local versions where they matter.', 'Manage comments and messages so supporters get answers and questions become content.', 'Research what people search for at each point in the year, and build pages that answer it.', 'Structure key pages so AI assistants describe you accurately.'],
    connects: 'Organic work draws on creative production and stories from the field, and it gives paid media an audience that already knows you.',
    matw: 'We ran weekly organic social for MATW Project across 15+ countries. SEO planning was part of the Ramadan campaign brief from December 2023.',
    articles: ['how-donors-search'],
    metaTitle: 'Charity SEO, AI Search and Social Media | Embark for Charities',
    metaDescription: 'SEO, AI search visibility, social media strategy and audience development for charities, planned by market and run every week.',
  },
  {
    slug: 'creative-content-production', n: '04', name: 'Creative & Content Production',
    short: 'Brand communications, storytelling, video, localisation and scalable content production through Embark+.',
    intro: 'Charities need a steady flow of content in many versions. Our studio produces brand, static and video creative, and Embark+ lets us adapt it across campaigns, languages, markets and formats at a volume a small team could not manage alone.',
    items: ['Brand communications', 'Storytelling and campaign creative', 'Video and motion', 'Social media content', 'Market and language localisation', 'Content production workflows', 'Scalable production through Embark+'],
    why: 'The content bottleneck decides how many campaigns a charity can run well. When versions take days, teams cut corners or stop testing. When they take minutes, the team can focus on the message.',
    how: ['Agree the brand rules, approved assets and tone with your team.', 'Write the brief once for each campaign.', 'Produce the core creative, then adapt it for each market and format.', 'Your team reviews and approves everything before it goes live.'],
    connects: 'Creative production serves the plan, digital marketing, organic social and impact communications from one set of briefs.',
    articles: [],
    metaTitle: 'Charity Creative & Content Production with Embark+ | Embark for Charities',
    metaDescription: 'Brand communications, storytelling, video and localised content for charities, produced at scale with Embark+ and approved by your team.',
  },
  {
    slug: 'audience-engagement-impact', n: '05', name: 'Audience Engagement & Impact Communications',
    short: 'Supporter relationships, impact storytelling, trust building and ongoing communications.',
    intro: 'Supporters stay engaged when they can see what their support made possible. We help charities tell that story clearly and often, from field updates and impact reports to the communications a supporter receives over time.',
    items: ['Impact communications strategy', 'Field stories and programme updates', 'Supporter education and transparency content', 'Supporter journeys and ongoing communications', 'Ambassador and creator programmes', 'Reputation and online PR', 'Brand narrative and positioning'],
    why: 'Trust is built long before anyone gives and tested long after. A charity that reports back, explains how it works and answers questions openly keeps the relationships it worked hard to build.',
    how: ['Agree what you can show and say, with programmes and finance in the room.', 'Turn field footage into short videos, photo stories and posts for each market.', 'Write explainers that answer the questions supporters actually ask.', 'Plan what a supporter hears after they first engage, and over the year that follows.'],
    connects: 'Impact communications strengthen every campaign, improve the website experience and give organic social something worth sharing.',
    matw: 'For MATW Project we turned field footage into posts for each market, wrote explainers on topics such as Fidya, Zakat al-Fitr and Sadaqah Jariyah, and briefed its ambassadors in Australia, the UK and the USA.',
    articles: ['donor-trust-beyond-the-donation-page'],
    metaTitle: 'Audience Engagement & Impact Communications | Embark for Charities',
    metaDescription: 'Impact storytelling, supporter communications, ambassador programmes and trust-building content that help charities keep the relationships they build.',
  },
  {
    slug: 'marketing-technology-operations', n: '06', name: 'Marketing Technology & Operations',
    short: 'Marketing systems, workflow automation, reporting, digital infrastructure and specialist team integration.',
    intro: 'Good marketing depends on the systems and routines behind it. We help charities set up the tools, workflows and reporting their marketing needs, and integrate our specialists with your team so the work runs smoothly every week.',
    items: ['Marketing systems and tools review', 'Workflow and approval processes', 'Workflow automation', 'Analytics and reporting dashboards', 'Website and digital infrastructure assessment', 'Content production technology through Embark+', 'Specialist team integration'],
    why: 'Many charity teams lose hours each week to manual reporting, scattered files and unclear approvals. Clear systems and routines give that time back to the work that matters, and make results easier to see.',
    how: ['Review the tools, processes and reporting you use today.', 'Agree where time is lost and which fixes matter most.', 'Set up or improve workflows, approvals and reporting with your team.', 'Integrate our specialists into your planning and reporting rhythm.'],
    connects: 'Systems and reporting support every other pillar, from the annual plan to weekly content and performance reviews.',
    articles: [],
    metaTitle: 'Charity Marketing Technology & Operations | Embark for Charities',
    metaDescription: 'Marketing systems, workflow automation, reporting and digital infrastructure for charities, with specialist team integration.',
  },
];

/* ---------------- MATW case study ---------------- */
export const MATW = {
  name: 'MATW Project',
  org: 'MATW Project',
  title: 'Five years of Islamic charity marketing experience',
  credentials: 'Embark spent five years working alongside MATW Project\'s internal teams, supporting the development and execution of its international marketing operations. Our experience covered Ramadan campaign planning, international market expansion, organic social media, digital performance, SEO, creative production, donor communications and marketing analytics. Working across diverse donor markets helped us develop a practical understanding of Islamic giving behaviour, seasonal marketing requirements and operational challenges. Today, this experience forms the foundation of Embark for Charities.',
  lead: 'MATW Project is an international Islamic charity founded by Ali Banat. It runs emergency relief, orphan care, water, food and masjid projects, and has donors in Australia, the UK, North America, Europe and Asia.',
  context: [
    'MATW offers donors many ways to give: Zakat, Sadaqah, Sadaqah Jariyah, Qurban, orphan sponsorship, water wells, food packs and emergency appeals. Each has its own donors, timing and message, and all of them rest on donors trusting the charity with their money.',
    'Its audience is spread across many countries and time zones, and Ramadan concentrates a large share of the year\'s giving into a few weeks. That puts heavy demands on planning, content and the speed of decisions.',
  ],
  challenges: [
    'Keeping every channel pointed at the same appeal at the same time, across many markets.',
    'Producing enough content for each product, price point, market and platform.',
    'Growing an organic audience that gives, not just one that follows.',
    'Making paid donor acquisition work harder, and planning it around the giving calendar.',
    'Being found when donors search for answers, especially during Ramadan.',
  ],
  partnership: 'Embark worked inside MATW Project\'s marketing function as part of the team. MATW Project\'s leadership set the direction. Its own teams ran programmes, finance, donor care and field operations. We planned the marketing, led the work across channels, brought in specialists where needed and reported back every week.',
  scope: ['Ramadan planning', 'Organic social across markets', 'Creative briefs', 'Ambassadors', 'Paid donor acquisition', 'Weekly performance reviews'],
  timeline: [
    { d: 'Oct 2023', t: 'Emergency social content reviewed for compliance' },
    { d: 'Nov 2023', t: 'Starting KPIs set across nine markets' },
    { d: 'Dec 2023', t: 'Ramadan 2024 brief: donors, data, creative, social and SEO' },
    { d: 'Feb 2024', t: 'Ramadan 2024 rollout: Feel Allah\'s Blessings' },
    { d: 'Nov 2024', t: 'Ramadan 2025 marketing brief and rollout' },
    { d: 'Nov 2025', t: 'Ramadan 2026 global rollout across every channel' },
    { d: 'Sep 2026', t: 'Ramadan 2027 strategy presented to MATW leadership' },
    { d: '2026', t: 'Weekly organic social across 15+ markets' },
  ],
  timelineNote: 'Dates come from documents in Embark\'s files. October 2023 is the earliest documented piece of work, not a contract start date.',
  results: [
    { v: '+1,337%', l: 'Donors', i: 1437 },
    { v: '+143%', l: 'Website traffic', i: 243 },
    { v: '+71%', l: 'Charitable donations', i: 171 },
  ],
  resultsNote: 'Ramadan 2025 compared with Ramadan 2024 (2024 = 100).',
  disclaimer: 'The results presented reflect the collective efforts of MATW Project, its internal teams, field operations and external partners, including Embark. Figures are based on available programme and campaign reporting and should not be interpreted as outcomes attributable solely to Embark or as a guarantee of future performance.',
};

/* ---------------- Embark+ ---------------- */
export const EPLUS = {
  url: '/charity/embark-plus/',
  charitiesUrl: '/charity/embark-plus/',
  line: 'Your brand. Your content studio. At scale.',
  problem: 'One appeal can need dozens of versions: different donation values, audiences, languages and formats. Each version usually means more briefing, design and review time, and charity content teams are rarely large.',
  what: 'Embark+ is a branded content studio for charities. You write the brief for an appeal once. Embark+ helps produce the concepts, headlines and designs, then adapts them for different programmes, donation values, audiences, markets and formats. Your team stays in control of the brand and approves everything.',
  steps: [
    { t: 'Brief', d: 'Create a campaign brief for the appeal.' },
    { t: 'Concepts and headlines', d: 'Generate creative concepts and headlines.' },
    { t: 'Select directions', d: 'Review and choose the creative directions to take forward.' },
    { t: 'Designs', d: 'Produce the designs.' },
    { t: 'Adapt', d: 'Adapt them for different markets and formats.' },
    { t: 'Approve', d: 'Review, check and approve the final output.' },
  ],
  formats: 'Static posts, carousels, stories and reels, in multiple languages. Reels can carry voiceovers in multiple languages too.',
  stats: [
    { v: 'Up to 70%', l: 'lower content production costs' },
    { v: 'Up to 80%', l: 'less production time' },
    { v: '250+', l: 'separate pieces of content a day across 15+ markets, for a global Islamic charity' },
  ],
  statsNote: 'Reported results. Savings are up-to figures and depend on production scope and requirements.',
  teams: [
    { t: 'Marketing teams', d: 'More creative output from the production resources you already have.' },
    { t: 'Digital donor growth teams', d: 'Creative adapted for different audiences, donation values and markets.' },
    { t: 'Donor growth teams', d: 'Relevant content for more appeals and programmes.' },
    { t: 'Content and creative teams', d: 'Less repetitive production work, with the brand kept consistent.' },
  ],
  creativesNote: 'Real creatives produced with Embark+ for a global Islamic charity. The charity\'s branding has been replaced with a placeholder.',
};

/* ---------------- FAQs ---------------- */
export const CH_FAQ = [
  { q: 'Does Embark work exclusively with charities?', a: 'No. Embark is a growth consultancy that also works with consumer brands and other businesses in the UAE and Saudi Arabia. Embark for Charities is the part of our work focused on donor growth, and it draws on years of working inside a large international charity\'s marketing.' },
  { q: 'Does Embark specialise in Islamic charities?', a: 'Much of our charity experience is with an international Islamic charity, so we know Zakat, Sadaqah, Qurban and the Ramadan calendar well. The way we work, from planning and performance to content and donor trust, applies to charities more broadly, and we are happy to talk to any charity about whether we are a good fit.' },
  { q: 'Do you provide strategy, execution or both?', a: 'Both. We can help you set the plan, run the work or do both. Most charities use us for a mix, depending on the skills they already have.' },
  { q: 'Can you work alongside our existing marketing and donor growth teams?', a: 'Yes. That is how we prefer to work. We fit into your structure, your approval processes and your tools, and your team keeps ownership of the brand and the decisions.' },
  { q: 'What does plug-and-play mean in practice?', a: 'It means you get access to a team with strategy, paid media, social, content and search skills without hiring each role. We agree the scope with you, join your planning and reporting rhythm and start on the priorities you set. Getting set up properly still takes some weeks, because we need to understand your programmes, data and approvals.' },
  { q: 'Can Embark manage our day-to-day social media?', a: 'Yes. We plan content by market and platform, produce or brief the creative, publish it and manage comments and messages, with your team approving what goes out.' },
  { q: 'Can you manage our Ramadan and year-round donor growth calendar?', a: 'Yes. We plan Ramadan months in advance and build the rest of the year around it, including Qurban, winter appeals, emergencies and regular giving.' },
  { q: 'How do you measure ROI and donor growth performance?', a: 'We agree the measures with you at the start. Usually that means donation income, new donors, cost per donor and how donors give over time, alongside platform figures such as ROAS. We report weekly and explain what we are changing as a result.' },
  { q: 'Can you help reduce our dependence on paid media?', a: 'We can help you build the organic side: social, search, ambassadors and donor communications. That takes time, and paid media usually still has a role, but a stronger organic presence makes each paid campaign work harder.' },
  { q: 'Do you provide content creation and design?', a: 'Yes. Our content studio produces static and video creative, and Embark+ helps us adapt it across appeals, markets, languages and donation values.' },
  { q: 'What is Embark+ for Charities?', a: 'Embark+ is our content creation platform. You brief an appeal once and it helps produce and adapt donor growth creative for different programmes, audiences, markets and formats, with your team approving everything. You can see how it works on the Embark+ for Charities page.' },
  { q: 'Can you support multiple countries and languages?', a: 'Yes. Our weekly content plans for MATW cover more than 15 countries. We adapt content for each market, and we work with native speakers for languages that need it.' },
  { q: 'Do you plan and manage donor events?', a: 'We plan event strategy and promotion, and set up the giving pages that sit behind events. We work with your team or specialist partners on the event itself.' },
  { q: 'Can you improve our Google and AI search visibility?', a: 'We can improve the things that affect it: the pages you have, how they answer donors\' questions, how they are structured and how often you are cited elsewhere. No one can guarantee rankings or what an AI assistant will say, and we will not pretend otherwise.' },
  { q: 'What does an engagement with Embark look like?', a: 'It usually starts with the complimentary marketing audit and a conversation about your objectives. We then propose a scope, which might be a full team or a few specific capabilities, agree how we will report, and start with the priorities that matter most this quarter.' },
  { q: 'What is included in the complimentary marketing audit?', a: 'We review your website user experience, search and AI search visibility, organic social media, brand and campaign communications, content effectiveness, donor trust and impact communication, and publicly visible marketing opportunities. You receive a prioritised overview of recommendations, followed by a consultation with our charity marketing team. The review uses publicly observable information only, and there is no obligation.' },
  { q: 'What is the Charity Marketing Playbook?', a: 'A practical guide for charity leaders and their teams on planning, donor growth, communicating and growing. It covers brand, the annual calendar, Ramadan, ROI, organic social, content, donor trust, search, partnerships, measurement and team structure.' },
  { q: 'Is the Charity Marketing Playbook free?', a: 'Yes. The first sections are open to everyone. To read the rest, we ask for your name, work email, charity and role. Agreeing to marketing emails is optional.' },
];

/* ---------------- Ramadan 2027 (Implementation Brief, action 12) ---------------- */
export const RAMADAN = {
  label: 'Ramadan 2027',
  title: 'Your Ramadan marketing team. Ready when you are.',
  intro: [
    'Ramadan is one of the most important periods in the Islamic giving calendar. Delivering an effective campaign requires the right strategy, content, technology, people and operational readiness.',
    'With five years of experience supporting Islamic charity marketing, Embark provides an established specialist team that can integrate directly into your organisation and help prepare for Ramadan.',
  ],
  support: [
    { t: 'Marketing strategy and calendars', d: 'A Ramadan plan and calendar, phased from the weeks before the month to the last ten nights and Eid.' },
    { t: 'Audience and market planning', d: 'Which audiences and markets to prioritise, and what each needs to hear.' },
    { t: 'Creative and content production', d: 'Campaign creative and versions for every market, language and format, with Embark+.' },
    { t: 'Digital media planning', d: 'Budgets and channel plans that follow the shape of the month.' },
    { t: 'Website experience assessment', d: 'A review of the journeys your audiences will use, on a phone as well as a laptop.' },
    { t: 'Organic visibility', d: 'Search, AI search and social plans for the questions people ask during Ramadan.' },
    { t: 'Impact communications', d: 'Stories and updates that show what your programmes deliver.' },
    { t: 'Performance reporting', d: 'Clear daily and weekly reporting through the month, and a review afterwards.' },
  ],
  approvals: 'Any donation-related campaign activity is subject to applicable approvals and legal review.',
  engage: 'Engage us for a specific requirement or bring in a dedicated team to support your existing operations.',
  cta: 'Book your Ramadan readiness consultation',
};

/* Markets where Embark's charity practice has delivered work (action 14). Verify before launch. */
export const INTL_MARKETS = ['Australia', 'United Kingdom', 'United States', 'Canada', 'Europe', 'Middle East', 'Southeast Asia'];

/* Disclaimer shown on every white paper (action 15). */
export const WP_DISCLAIMER = 'This publication has been developed by Embark based on its professional experience, practical observations and understanding of charity marketing. It does not constitute proprietary empirical research, an independently audited study, or legal, financial, regulatory or religious advice. The perspectives and recommendations presented are intended for general informational purposes and should be evaluated in the context of each organisation\'s circumstances.';
