// Embark for Charities. Copy for Prashant's review (13 Dec 2026).
// MATW figures follow the Islamic charity credentials evidence register (Dec 2026):
// working figures are labelled as such and never attributed to Embark alone.

export const CH = {
  base: '/charity/',
  name: 'Embark for Charities',
  proposition: 'We understand donor growth. We help charities grow.',
  sub: 'We understand donor growth. We are specialists who work alongside charity leaders and their teams, bringing the strategy, people and skills to grow more, reach more donors and help the community.',
  hero: 'Every donation reaches someone in need.<br>We help charities grow their donors.',
  close: 'Your mission. Your ambition. The team to help you grow.',
};

export const CH_NAV = [
  { label: 'Overview', href: '/charity/' },
  { label: 'What we do', href: '/charity/what-we-do/' },
  { label: 'MATW Project', href: '/charity/our-work/matw-global/' },
  { label: 'Embark+', href: '/charity/embark-plus/' },
  { label: 'Insights', href: '/charity/insights/' },
  { label: 'White papers', href: '/charity/insights/white-papers/' },
  { label: 'FAQs', href: '/charity/faqs/' },
];

/* ---------------- Free assessment ---------------- */
export const ASSESSMENT = {
  name: 'Charity Digital Audit and Growth Plan',
  headline: 'A free audit of your digital donor growth, and a plan to grow it',
  text: 'Your charity could be missing donors, income and trust online without knowing where. We audit your website, donation journey, search, AI search, social media, content, brand and paid acquisition the way a donor experiences them, then give you a prioritised growth plan: what to fix, what to build and what to do first.',
  free: 'It is free, and there is no obligation to work with us afterwards.',
  areas: [
    { t: 'Website and donation journey', d: 'How easily a donor gets from a page to a completed gift, on a phone as well as a laptop.' },
    { t: 'Organic search', d: 'Whether you appear when people search for the causes and giving types you offer.' },
    { t: 'AI search and answer engines', d: 'What assistants such as ChatGPT, Gemini and Google AI Overviews say when donors ask about you.' },
    { t: 'Social media and audience', d: 'Where your audience is growing, where it is not, and how much of it gives.' },
    { t: 'Content and communications', d: 'Whether your content explains the need, shows the impact and keeps pace with your appeals.' },
    { t: 'Brand and reputation', d: 'How recognisable you are, and what people find when they check you before giving.' },
    { t: 'Digital acquisition', d: 'How paid media is planned, measured and judged against the donors it brings in.' },
    { t: 'How the channels connect', d: 'Whether social, search, email, website and paid media point to the same appeal at the same time.' },
  ],
  receive: ['An audit of where you stand today', 'What is already working', 'Where donors and income are being missed', 'A prioritised growth plan for the next stage', 'The first actions to take, and why'],
  how: 'One of our team reviews your channels, looks at them the way a donor would, and writes up the audit and a growth plan. You get a practical document and a call to talk it through. It is not an automated scan.',
  markets: ['United Kingdom', 'United States', 'Canada', 'Australia', 'UAE', 'Saudi Arabia', 'Europe', 'Several markets', 'Other'],
};

/* ---------------- Home ---------------- */
export const CH_HOME = {
  plug: {
    label: 'How we work',
    title: 'The team you need. Without having to build it.',
    text: [
      'Few charities have every skill their digital donor growth needs, or the people to run it every day. Hiring a strategist, a paid media specialist, a social team, designers and an SEO lead is slow and expensive, and the work does not wait.',
      'We provide a flexible team that joins your organisation and works alongside your people. We can support the team you have, fill the gaps in it, or take responsibility for moving agreed priorities forward.',
    ],
    points: [
      { t: 'Ready to integrate', d: 'We work inside your existing team, structures and approval processes. Your leadership sets the direction.' },
      { t: 'The right capabilities', d: 'Strategy and execution, from donor growth planning to paid media, social, content and search, without building each one in-house.' },
      { t: 'From thinking to doing', d: 'We spot the opportunity, agree the plan with you and help deliver the work, then report on the donor growth it delivered.' },
    ],
    note: 'We add to your team. We do not replace it.',
    yours: ['Leadership and trustees', 'Programmes and field teams', 'Finance', 'Donor care', 'Your marketing team'],
    ours: ['Donor growth strategy', 'Paid media and ROI', 'Organic social and community', 'Content studio and Embark+', 'SEO and AI search', 'Reporting and insight'],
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
    title: 'Donor growth specialists who also do the work',
    text: [
      'We have spent years inside the marketing of a large international charity, planning Ramadan, running organic social across many countries, managing ambassadors and reviewing paid donor acquisition every week.',
      'That is where our view of charity growth comes from. We know the giving calendar, the questions donors ask and the care that donor money demands. We also have the people to plan the work and to carry it out.',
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
    slug: 'donor-growth-strategy', n: '01', name: 'Donor Growth Strategy and Planning',
    short: 'Targets, priorities and the plan for the year.',
    intro: 'A year of donor growth works better when it is planned as a year. We help you set targets, choose which appeals and markets to prioritise, and turn that into a calendar your teams can work from.',
    items: ['Donor growth strategy', 'Annual marketing and donor growth calendars', 'Campaign planning and seasonal strategies', 'Ramadan, Qurban and other giving-period planning', 'Donor growth product and appeal planning', 'Market and audience opportunity mapping', 'Budget allocation and investment planning'],
    why: 'Without a plan, every appeal competes with every other for attention, budget and the same donors. With one, each channel knows what it is pushing and when, and the big moments are prepared months ahead.',
    how: ['Start from your targets, your programmes and last year\'s results.', 'Map the giving moments, from Ramadan and Qurban to winter, emergencies and weekly giving.', 'Decide which appeals, markets and channels get priority, and what each should deliver.', 'Agree the calendar and budget with your leadership, then review it every quarter.'],
    connects: 'The plan sets the brief for performance, organic, content and donor communications, so the whole year points in one direction.',
    matw: 'For MATW we wrote the Ramadan campaign briefs from 2024 onwards, and presented a Ramadan 2027 strategy to MATW leadership in September 2026, built from what Ramadan 2026 showed.',
    articles: ['ramadan-starts-before-ramadan'],
    metaTitle: 'Charity Donor Growth Strategy and Planning | Embark for Charities',
    metaDescription: 'Donor growth strategy, annual calendars and Ramadan, Qurban and seasonal campaign planning for charities, from a team that also delivers the work.',
  },
  {
    slug: 'performance-roi', n: '02', name: 'Performance and Donor Growth ROI',
    short: 'Paid donor acquisition that is judged on the donors it brings in.',
    intro: 'Paid media can bring in donors at scale, or it can spend a lot of money on clicks. We plan, run and measure paid donor acquisition so you can see what each pound, dollar or dirham brought in, and move budget accordingly.',
    items: ['Donor growth performance strategy', 'Paid media and digital acquisition', 'ROI and ROAS measurement', 'Donor acquisition and conversion optimisation', 'Channel and campaign performance analysis', 'Budget efficiency and optimisation', 'Performance reporting and recommendations'],
    why: 'A strong return on ad spend inside an ad platform is not the same as a good return for the charity. We look at what donors give over time, what it cost to recruit them and how paid media sits alongside everything else.',
    how: ['Agree what success means: income, new donors, cost per donor and return over time.', 'Plan spend around the giving calendar rather than a flat monthly budget.', 'Run campaigns on Meta, Google, TikTok and Snapchat, and test creative and audiences.', 'Review results every week and move budget towards the appeals and markets that perform.'],
    connects: 'Performance works best when it follows the plan, uses strong content and lands on a page that makes giving easy.',
    matw: 'With MATW we review paid donor acquisition weekly, plan spend around the giving calendar and meet Meta and TikTok every quarter.',
    articles: ['roi-vs-roas'],
    metaTitle: 'Charity Paid Media and Donor Growth ROI | Embark for Charities',
    metaDescription: 'Paid donor acquisition for charities planned around the giving calendar and measured on ROI, not just ROAS. Meta, Google, TikTok and Snapchat.',
  },
  {
    slug: 'organic-growth', n: '03', name: 'Organic Growth and Visibility',
    short: 'An audience and a presence you do not have to pay for every time.',
    intro: 'Organic social, search and online PR build a charity\'s audience and authority over time. We plan and run that work so donors find you, follow you and hear from you between appeals.',
    items: ['Organic social media strategy and management', 'Community management and audience development', 'Organic content planning and distribution', 'Organic search and SEO', 'AI search and answer engine visibility', 'Online PR and digital authority', 'Donor search behaviour and content opportunities'],
    why: 'Paid media stops the moment the budget does. An engaged following, pages that rank and clear answers that AI assistants can quote keep working, and they make every paid campaign cheaper.',
    how: ['Plan content by market and platform every week, with local versions where they matter.', 'Manage comments and messages so donors get answers and questions become content.', 'Research what donors search for at each point in the giving year, and build pages that answer it.', 'Structure key pages so AI assistants describe you accurately when donors ask.'],
    connects: 'Organic work feeds on the content studio and the donor stories from the field, and it gives paid media an audience that already knows you.',
    matw: 'We run weekly organic social for MATW across 15+ countries. SEO planning has been part of the Ramadan campaign brief since December 2023.',
    articles: ['how-donors-search'],
    metaTitle: 'Charity Social Media, SEO and AI Search | Embark for Charities',
    metaDescription: 'Organic social media, community management, SEO and AI search visibility for charities, planned by market and run every week.',
  },
  {
    slug: 'content-studio', n: '04', name: 'Content Studio and Embark+',
    short: 'Enough good content for every appeal, channel and market.',
    intro: 'Charities need a steady flow of donor growth content in many versions. Our studio produces static and video creative, and Embark+ lets us adapt it across appeals, donation values, languages and formats at a volume a small team could not manage alone.',
    items: ['Static and digital creative', 'Social media content', 'Appeal assets', 'Market and language adaptations', 'Content production workflows', 'Embark+ for Charities'],
    why: 'The content bottleneck decides how many appeals a charity can run well. When versions take days, teams cut corners or stop testing. When they take minutes, the team can focus on the message.',
    how: ['Agree the brand rules, approved assets and tone with your team.', 'Write the brief once for each appeal.', 'Produce the core creative, then adapt it for each market, price point and format.', 'Your team reviews and approves everything before it goes live.'],
    connects: 'The studio serves the plan, the performance team, organic social and donor communications from one set of briefs.',
    articles: [],
    metaTitle: 'Charity Content Creation and Embark+ | Embark for Charities',
    metaDescription: 'Donor growth creative for charities, adapted across appeals, markets, languages and donation values with Embark+.',
  },
  {
    slug: 'trust-communications', n: '05', name: 'Trust and Donor Communications',
    short: 'Showing donors what their money did.',
    intro: 'Donors give again when they can see the result of their last gift. We help charities tell that story clearly and often, from field updates and impact reports to the journeys a donor receives after they give.',
    items: ['Donor trust and communications strategy', 'Impact communications', 'Field stories and programme updates', 'Donor education and transparency content', 'Donor journeys and ongoing communications', 'Reputation and online PR', 'Brand narrative and positioning'],
    why: 'Trust is built long before the donation page and tested long after it. A charity that reports back, explains how it works and answers questions openly keeps more of the donors it worked hard to find.',
    how: ['Agree what you can show and say, with programmes and finance in the room.', 'Turn field footage into short videos, photo stories and posts for each market.', 'Write explainers that answer the questions donors actually ask.', 'Plan what a donor hears after their first gift, and after their tenth.'],
    connects: 'Trust content strengthens every appeal, improves conversion on the website and gives organic social something worth sharing.',
    matw: 'For MATW we turn field footage into posts for each market and write explainers on topics such as Fidya, Zakat al-Fitr and Sadaqah Jariyah.',
    articles: ['donor-trust-beyond-the-donation-page'],
    metaTitle: 'Donor Trust and Impact Communications | Embark for Charities',
    metaDescription: 'Donor communications, impact stories, field updates and transparency content that help charities keep the donors they recruit.',
  },
  {
    slug: 'events-partnerships', n: '06', name: 'Events and Partnerships',
    short: 'Reaching donors beyond your own channels.',
    intro: 'Ambassadors, creators, events and giving platforms put a charity in front of people it would not otherwise reach. We plan and manage those relationships so they bring in donors, not just awareness.',
    items: ['Event strategy and planning', 'Donor event promotion', 'Ambassador and creator programmes', 'Giving platform strategy', 'Strategic platform relationships', 'Partner and community activation'],
    why: 'A trusted voice in a community can do what an ad cannot. But ambassador and platform work only pays back when it is briefed, planned and followed up as carefully as any campaign.',
    how: ['Recruit and onboard ambassadors and creators who fit the charity.', 'Brief them on every campaign and plan their content.', 'Set up supporter campaigns on platforms such as LaunchGood and JustGiving.', 'Promote events and track the donors each partner and platform brings in.'],
    connects: 'Ambassadors and platforms follow the same calendar and messages as every other channel, so their appeals land when donors are ready.',
    matw: 'We recruit, brief and plan content for MATW\'s ambassadors in Australia, the UK and the USA, and set up their supporter campaigns.',
    articles: ['ramadan-starts-before-ramadan'],
    metaTitle: 'Charity Events, Ambassadors and Partnerships | Embark for Charities',
    metaDescription: 'Ambassador and creator programmes, donor events and platform strategy for charities, including LaunchGood and JustGiving.',
  },
];

/* ---------------- MATW case study ---------------- */
export const MATW = {
  name: 'MATW Project',
  org: 'MATW Project',
  title: 'Working inside MATW\'s marketing to grow giving across markets',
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
  partnership: 'Embark works inside MATW\'s marketing function as part of the team. MATW\'s leadership sets the direction. Its own teams run programmes, finance, donor care and field operations. We plan the marketing, lead the work across channels, bring in specialists where needed and report back every week.',
  scope: ['Ramadan planning', 'Organic social across markets', 'Creative briefs', 'Ambassadors', 'Paid donor acquisition', 'Weekly performance reviews'],
  timeline: [
    { d: 'Oct 2023', t: 'Emergency social content reviewed for compliance' },
    { d: 'Nov 2023', t: 'Starting KPIs set across nine markets' },
    { d: 'Dec 2023', t: 'Ramadan 2024 brief: donors, data, creative, social and SEO' },
    { d: 'Feb 2024', t: 'Ramadan 2024 rollout: Feel Allah\'s Blessings' },
    { d: 'Nov 2024', t: 'Ramadan 2025 marketing brief and rollout' },
    { d: 'Nov 2025', t: 'Ramadan 2026 global rollout across every channel' },
    { d: 'Sep 2026', t: 'Ramadan 2027 strategy presented to MATW leadership' },
    { d: 'Now', t: 'Weekly organic social across 15+ markets' },
  ],
  timelineNote: 'Dates come from documents in Embark\'s files. October 2023 is the earliest documented piece of work, not a contract start date.',
  results: [
    { v: '+1,337%', l: 'Donors', i: 1437 },
    { v: '+143%', l: 'Website traffic', i: 243 },
    { v: '+71%', l: 'Charitable donations', i: 171 },
  ],
  resultsNote: 'Embark-reported working figures. Ramadan 2025 compared with Ramadan 2024 (2024 = 100). These are programme results and reflect the work of MATW\'s own teams, its field operations and Embark together.',
};

/* ---------------- Embark+ ---------------- */
export const EPLUS = {
  url: '/charity/embark-plus/',
  charitiesUrl: '/charity/embark-plus/',
  line: 'More donor growth content. Less time. Less cost.',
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
  { q: 'What does an engagement with Embark look like?', a: 'It usually starts with the free audit and growth plan and a conversation about your targets. We then propose a scope, which might be a full team or a few specific capabilities, agree how we will report, and start with the priorities that matter most this quarter.' },
  { q: 'What is included in the free audit and growth plan?', a: 'We audit your website and donation journey, organic and AI search visibility, social media, content, brand and reputation, paid acquisition and how your channels connect. You receive a written audit of where you stand, what is working and what is being missed, a prioritised growth plan with the first actions to take, and a call to discuss it. There is no obligation to work with us.' },
  { q: 'What is the Charity Marketing Playbook?', a: 'A practical guide for charity leaders and their teams on planning, donor growth, communicating and growing. It covers brand, the annual calendar, Ramadan, ROI, organic social, content, donor trust, search, partnerships, measurement and team structure.' },
  { q: 'Is the Charity Marketing Playbook free?', a: 'Yes. The first sections are open to everyone. To read the rest, we ask for your name, work email, charity and role. Agreeing to marketing emails is optional.' },
];
