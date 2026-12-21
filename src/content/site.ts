// Content layer for the Embark website.
// Sources: Embark 2.0 positioning brief (Growth Partners), Faisal's Embark Business Plan 2027,
// the Embark Company Profile, approved case study credentials and Prashant's review of the
// "Embark website refinement" doc (10 Dec 2026). Nothing here is invented.
// Items marked TODO need evidence or approval before launch.
// Voice: an experienced operator across the table. British English, sentence case, no em dashes.

export const SITE = {
  name: 'Embark',
  legalName: 'Embark Growth Marketing Agency', // legal entity name, used on the privacy page only
  url: 'https://embark-growth.com',
  descriptor: 'Growth Partners',
  strapline: 'Make growth make sense.',
  proposition: 'We help ambitious businesses and charities identify opportunities, make better decisions and turn them into measurable growth.',
  belief: 'Growth should never be left to guesswork.',
  email: 'prashant@embark.media', // TODO: confirm the public contact address
  phone: '+971 50 345 9871',
  phoneHref: '+971503459871',
  city: 'Dubai, United Arab Emirates',
  embarkPlusUrl: '/embark-plus/',
  embarkPlusVideo: '/video/embark-plus-overview.mp4',
  masterVideo: '/video/make-growth-make-sense.mp4',
  linkedin: 'https://www.linkedin.com/company/embarkgrowthpartners/',
};

/* Legal approval gate (Implementation Brief actions 17, 24, 25 and 33). Copy for these actions is
   built and ready, but only renders when this is set to true after UAE legal counsel approves it. */
export const LEGAL_APPROVED = false;

/* Action 17: operational scope statement for the footer. Publish only if accurate and approved. */
export const OPERATIONAL_SCOPE = [
  'Embark is an independent marketing, communications and growth consultancy providing professional services to organisations, including charitable and non-profit institutions.',
  'Embark is not a charitable organisation and does not receive, hold, administer or distribute charitable donations. Charitable activities and donation-related operations remain the responsibility of the relevant authorised organisations.',
  'All engagements are subject to applicable laws, regulatory requirements, necessary approvals and agreed contractual scopes of work.',
];

export const NAV = [
  { label: 'Services', href: '/what-we-do/' },
  { label: 'Intelligence', href: '/what-we-do/intelligence/' },
  { label: 'Industries', href: '/industries/' },
  { label: 'Charities', href: '/charity/' },
  { label: 'Work', href: '/case-studies/' },
  { label: 'Insights', href: '/insights/' },
  { label: 'About', href: '/about/' },
  { label: 'Embark+', href: '/embark-plus/' },
  { label: 'Group brands', href: '/barakah/', group: true },
];

/* Two routes in. */
/* Social profiles. */
export const SOCIAL: { name: 'LinkedIn' | 'Instagram' | 'Facebook' | 'TikTok' | 'YouTube'; href: string }[] = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/embarkgrowthpartners/' },
  { name: 'Instagram', href: 'https://www.instagram.com/embarkgrowth/' },
  { name: 'Facebook', href: 'https://www.facebook.com/embarkgrowthllc' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@embarkgrowth' },
  { name: 'YouTube', href: 'https://www.youtube.com/@EmbarkGrowthPartners' },
];

/* Profiles listed in the Organization schema only (no footer icon). */
export const GBP_URL = 'https://www.google.com/maps?cid=10332093590903363454';
export const SCHEMA_ONLY_PROFILES: string[] = [GBP_URL, 'https://www.crunchbase.com/organization/embark-growth-partners', 'https://www.wikidata.org/wiki/Q142857881'];

/* Results disclaimer for MATW Project figures (Implementation Brief, action 13). */
export const MATW_DISCLAIMER = 'The results presented reflect the collective efforts of MATW Project, its internal teams, field operations and external partners, including Embark. Figures are based on available programme and campaign reporting and should not be interpreted as outcomes attributable solely to Embark or as a guarantee of future performance.';

export const DOORS = [
  {
    key: 'entering', label: 'Enter a new market',
    text: 'Understand the opportunity, validate demand and enter the UAE or Saudi Arabia with a commercially sound strategy.',
    href: '/what-we-do/#market-readiness-opportunity', cta: 'Explore market entry',
  },
  {
    key: 'growing', label: 'Grow your existing business',
    text: 'Identify new revenue opportunities, improve marketing efficiency and build a sustainable growth plan.',
    href: '/what-we-do/#growth-performance-management', cta: 'Explore business growth',
  },
  {
    key: 'charity', label: 'Grow your charity',
    text: 'Access specialist charity marketing expertise, technology and an experienced execution team without building everything internally.',
    href: '/charity/', cta: 'Explore Embark for Charities',
  },
  {
    key: 'efficiency', label: 'Make marketing more efficient',
    text: 'Reduce operational costs, improve content production and use technology to deliver more with your existing resources.',
    href: '/what-we-do/#ai-strategy-implementation', cta: 'Explore marketing efficiency',
  },
];

/* Services, intelligence and people: how the three fit together. */
export const PILLARS = [
  { key: 'services', kicker: 'What we deliver', title: 'Consultancy services', text: 'Five services that follow a business from the first question about a market to launching, running and growing in it. You can start at any one of them.', href: '/what-we-do/' },
  { key: 'intelligence', kicker: 'How we deliver it', title: 'Intelligence', text: 'Market, Demand, Launch and Growth Intelligence: data from our own campaigns, marketplaces, search and research, used to test a recommendation before you spend on it.', href: '/what-we-do/intelligence/' },
  { key: 'people', kicker: 'Who makes it pay', title: 'People', text: 'Consultants, analysts and specialists who take the plan into the market and stay accountable for the commercial result.', href: '/about/' },
];

/* What makes Embark different: kept for the About page. */
export const DIFFERENCE = [
  { title: 'Commercial first', text: 'Revenue, margin and payback come before channels and campaigns.' },
  { title: 'Evidence from this market', text: 'Our own campaign data, field research and live tests, not borrowed benchmarks.' },
  { title: 'Our own data', text: 'Benchmark data from our own campaigns makes research faster without cutting corners.' },
  { title: 'Specialists who deliver', text: 'Strategy, media, content, ecommerce and localisation people who do the work.' },
  { title: 'We stay', text: 'The team that writes the plan runs it, and reports on revenue every week.' },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */
export type Service = {
  slug: string; n: string; name: string; short: string; question: string;
  journey: string; // one-line "you get" for the home page journey
  duration: string; gate: string; established: string;
  when: string; why: string;
  stepsIntro?: string; steps: string[];
  receive: string[];
  intelligence: string;
  cases: string[]; insights: string[];
  metaTitle: string; metaDescription: string;
};

export const SERVICES: Service[] = [
  {
    slug: 'market-readiness-opportunity', n: '01', name: 'Market Readiness & Opportunity',
    short: 'Is there a real market for this, and are we ready for it?',
    question: 'Is there a real market for this, and are we ready for it?',
    journey: 'You get a sized opportunity and a go, adapt or wait recommendation.',
    duration: "Usually a few weeks", gate: "You move on when the evidence shows a market worth entering, or tells you exactly what to fix first.",
    established: "Already here? We use the same work to size a new category, a new city or a new customer group before you commit to it.",
    when: 'You are considering the UAE or Saudi Arabia, or a new category here, and you want an honest answer before you commit budget, hire people or sign a distributor.',
    why: 'A trade licence tells you that you may sell here. It does not tell you whether anyone will buy. Brands that skip this step often spend their first year learning what a few weeks of proper work would have shown them.',
    steps: [
      'Size the category: how big it is, how fast it is moving, what people search for and what is selling on the marketplaces.',
      'Check your readiness against what this market will ask of you: product fit, price, channels, regulation, budget and team.',
      'Check the rules that apply to your category, such as limits on health or beauty claims, so they shape the plan from the start.',
      'Read what shoppers in the UAE and Saudi Arabia say about the category, in Arabic and English.',
      'Give you a clear recommendation: go, adapt or wait, and the decisions to make before any serious spend.',
    ],
    receive: ['A sized view of the opportunity, with sources', 'A readiness assessment with the gaps named', 'A go, adapt or wait recommendation and the reasons'],
    intelligence: 'market-intelligence',
    cases: ['ya-man', 'mardi-holding'], insights: ['gcc-brand-entry-report', 'entering-the-gulf-on-evidence'],
    metaTitle: 'Market Readiness & Opportunity | Embark Growth Partners',
    metaDescription: 'Find out whether the UAE or Saudi Arabia is right for your business, and whether you are ready, before you commit budget.',
  },
  {
    slug: 'market-entry-strategy', n: '02', name: 'Market Entry & Strategy',
    short: 'How do we win here?',
    question: 'How do we win here?',
    journey: 'You get a plan your board can sign off: customers, price, channels, budget and payback.',
    duration: "3 to 4 weeks", gate: "You move on when you have a plan, a forecast and a budget that your board has signed off.",
    established: "Already here? The same plan answers why sales have flattened and what to change: price, range, channel or message.",
    when: 'You have decided to enter a market, or to move from the UAE into Saudi Arabia, and you need a plan that answers the questions your board will ask.',
    why: 'Setup firms handle the licence. Agencies run the ads. The commercial plan between the two is often nobody\'s job. We write it, with evidence from the market itself, and in a form your own team could run.',
    stepsIntro: 'We answer six questions:',
    steps: [
      'Is there demand, and how much? Category size, search demand, marketplace performance and shopper conversation.',
      'Who will buy? Two or three clear customer profiles and the moments that make them buy.',
      'How do we beat who is already here? Competitors on price, positioning, channels, advertising and reviews.',
      'What do we charge, and what do we say? A price range, positioning and key messages in English and Arabic, and any changes to packaging or claims.',
      'Which channel first? Your own site, marketplaces, delivery apps or retail through a distributor, with the economics of each.',
      'What will it cost, and when does it pay back? A first-year budget by channel and a forecast with three scenarios.',
    ],
    receive: ['A strategy your board can sign off', 'A working forecast you can update', 'A 90-day plan with owners and dates', 'Recommended local partners where you need them'],
    intelligence: 'market-intelligence',
    cases: ['ya-man', 'madfu'], insights: ['saudi-is-not-a-bigger-uae', 'gcc-brand-entry-report'],
    metaTitle: 'Market Entry & Strategy | Embark Growth Partners',
    metaDescription: 'A plan for entering the UAE or Saudi Arabia, built on evidence gathered in the market and ready for your board.',
  },
  {
    slug: 'demand-generation-validation', n: '03', name: 'Demand Generation & Validation',
    short: 'Will people buy, and what will it cost to win them?',
    question: 'Will people buy, and what will it cost to win them?',
    journey: 'You get live test results from real shoppers, then campaigns that build on them.',
    duration: "30 days live, then ongoing", gate: "You move on when real shoppers have bought or signed up at a price and cost that work.",
    established: "Already here? We test a new product, price or audience with real shoppers before you roll it out.",
    when: 'You are about to make a large commitment, such as stock, a distributor contract, a new product or a bigger media budget, and you want to see real behaviour first. Or demand is proven and you need it built.',
    why: 'A forecast is an opinion. A live test with real shoppers costs a fraction of a failed launch and tells you what a customer actually costs here, not in another market.',
    steps: [
      'Run live campaigns in the UAE or Saudi Arabia, pointing to a test page or marketplace listing.',
      'Measure the real cost of a click, a sign-up and a sale.',
      'Find out which messages, prices and audiences respond, in English and Arabic.',
      'Once the evidence is in, build demand: paid social and search, creators and content.',
    ],
    receive: ['A go or no-go decision backed by data', 'Acquisition costs you can plan around', 'The messages and prices that worked, and those that did not'],
    intelligence: 'demand-intelligence',
    cases: ['mardi-holding', 'madfu', 'doubletree-hilton-fujairah'], insights: ['test-before-you-ship'],
    metaTitle: 'Demand Generation & Validation | Embark Growth Partners',
    metaDescription: 'Test demand with real shoppers in the UAE or Saudi Arabia before you commit, then build it.',
  },
  {
    slug: 'market-launch-execution', n: '04', name: 'Market Launch & Execution',
    short: 'How do we launch without things falling apart between teams?',
    question: 'How do we launch without things falling apart between teams?',
    journey: 'You get one team running storefronts, content, campaigns and CRM.',
    duration: "8 to 12 weeks", gate: "You move on when you are live in the channels the plan calls for, and selling.",
    established: "Already here? We launch a new product, a new channel such as your own store, or your move into Saudi Arabia.",
    when: 'You are launching in a new market, or launching a new product, store or category here, and you want one team accountable for getting it live and selling.',
    why: 'Launches usually go wrong in the hand-offs: strategy to creative, agency to marketplace, English to Arabic. The people who wrote the plan run the launch, so nothing is lost between them.',
    steps: [
      'Set up the storefronts: a localised website or online store, and marketplaces where the plan calls for them.',
      'Make the content in Arabic and English, at launch pace.',
      'Run the launch campaign: paid media, creators and PR planned as one.',
      'Set up CRM and WhatsApp journeys that turn a first order into a second.',
      'Keep setup, regulatory, distribution and legal partners on the same timeline.',
    ],
    receive: ['A business that is live and selling', 'Content and campaigns in both languages', 'Customer journeys ready to scale'],
    intelligence: 'launch-intelligence',
    cases: ['matw-project', 'ya-man', 'al-taif-mall'], insights: ['entering-the-gulf-on-evidence'],
    metaTitle: 'Market Launch & Execution | Embark Growth Partners',
    metaDescription: 'Launch in a new market with one team for storefronts, Arabic and English content, campaigns and CRM.',
  },
  {
    slug: 'growth-performance-management', n: '05', name: 'Growth & Performance Management',
    short: 'What is driving revenue, and what should change?',
    question: 'What is driving revenue, and what should change?',
    journey: 'You get the channels run for you and a weekly revenue report.',
    duration: "Monthly", gate: "Each month's results decide where the next month's budget goes.",
    established: "Already here? This is where most established clients start: one weekly view of what is working, and a team to act on it.",
    when: 'You are already trading in the UAE or Saudi Arabia and want more from what you spend. Sales may have flattened, a channel may have stopped working, or you are ready for the next market.',
    why: 'Most of our longest client relationships are this kind of work. The gains come from steady improvement: running the channels well, comparing your numbers with the category and adjusting price, mix and message week by week.', // TODO: Faisal to confirm the first sentence
    steps: [
      'Run media, content, CRM and marketplaces as one plan.',
      'Send a weekly scorecard: what moved revenue, what it cost and what we are changing.',
      'Compare your costs and conversion rates with what we see across the category.',
      'Plan the calendar early: Ramadan, Eid, Dubai Shopping Festival, White Friday, back to school and summer.',
      'When the UAE is working, plan and test the move into Saudi Arabia before the spend.',
    ],
    receive: ['Revenue reported every week', 'A channel mix that improves over time', 'A tested route to your next market'],
    intelligence: 'growth-intelligence',
    cases: ['matw-project', 'cfi', 'mirdif-hills-avenue'], insights: ['saudi-is-not-a-bigger-uae'],
    metaTitle: 'Growth & Performance Management | Embark Growth Partners',
    metaDescription: 'For businesses already trading in the UAE or Saudi Arabia: channels run as one plan, with a weekly revenue report.',
  },
];

/* Additional service, alongside the five stages. Draft copy for approval. */
export const AI_SERVICE: Service = {
  slug: 'ai-strategy-implementation', n: '06', name: 'AI Strategy & Implementation',
  short: 'Where can AI really save time or grow revenue for us?',
  question: 'Where can AI really save time or grow revenue for us, and how do we put it to work safely?',
  journey: 'You get a ranked list of AI use cases, a tested pilot and a plan to roll out what works.',
  duration: 'Scoped to your business', gate: 'You move on when a pilot shows a measurable saving or gain.',
  established: 'Works whether you are new to the region or have been here for years.',
  when: 'You are under pressure to do something with AI, or you have tried tools that never stuck, and you want a clear view of where it pays back.',
  why: 'Most AI projects stall because they start with a tool rather than a business problem. We start with where your time and money go.',
  steps: [
    'Map where time and money go today across marketing, sales and customer service.',
    'Find the uses of AI that could realistically help, and rank them by value and effort.',
    'Check data, privacy and brand risks before anything goes live.',
    'Pilot the top one or two with your team and measure the result.',
    'Roll out what works, with guidelines, training and a simple way to track the return.',
  ],
  receive: ['A ranked list of AI use cases', 'A pilot plan and its measured results', 'Guidelines and training for your team'],
  intelligence: 'growth-intelligence',
  cases: [], insights: [],
  metaTitle: 'AI Strategy & Implementation | Embark Growth Partners',
  metaDescription: 'Find where AI can save time or grow revenue in your business, pilot it safely and roll out what works.',
};

export const SERVICE_FINDER = [
  { situation: 'Thinking about the UAE or Saudi Arabia but not yet committed', service: 'market-readiness-opportunity' },
  { situation: 'Committed to a market and need a plan your board will sign', service: 'market-entry-strategy' },
  { situation: 'About to spend heavily and want proof first', service: 'demand-generation-validation' },
  { situation: 'Ready to go live and need one team to run it', service: 'market-launch-execution' },
  { situation: 'Already established here and want better returns on what you spend', service: 'growth-performance-management' },
  { situation: 'Taking a UAE business into Saudi Arabia', service: 'market-entry-strategy' },
  { situation: 'Want to know where AI can help the business', service: 'ai-strategy-implementation' },
];

/* ------------------------------------------------------------------ */
/* Intelligence. Previews are illustrative until confirmed otherwise.  */
/* ------------------------------------------------------------------ */
export const INTELLIGENCE = [
  {
    slug: 'market-intelligence', name: 'Market Intelligence', short: 'Market',
    answers: 'Is this category worth entering, and who is already winning it?',
    line: 'Category size, competitors, price and the rules on what you can claim.',
    body: 'Before we recommend a market, we look at how big the category is, how it is changing, who leads it on price and reviews, and what the rules allow you to claim.',
    example: 'A skincare brand asks whether to launch in Riyadh or Dubai first. We compare category size, average selling price, marketplace share and claim restrictions in each city.',
    status: 'Illustrative', // TODO: Koushik to confirm which previews show screens in use today
  },
  {
    slug: 'demand-intelligence', name: 'Demand Intelligence', short: 'Demand',
    answers: 'Will people buy, and which message makes them?',
    line: 'Search demand, shopper conversation in two languages and live test results.',
    body: 'Search volumes, shopper conversation in Arabic and English, and the results of live tests show us what people want and how they respond to price and message.',
    example: 'Three messages tested in Arabic and English over two weeks, ranked by cost per sale.',
    status: 'Illustrative',
  },
  {
    slug: 'launch-intelligence', name: 'Launch Intelligence', short: 'Launch',
    answers: 'What should go live, where, and in what order?',
    line: 'Channel economics, content results and the shopping calendar.',
    body: 'Channel economics, content results and the shopping calendar tell us what to launch first and when.',
    example: 'A launch timed for the weeks before Ramadan, with marketplace listings live before paid media starts.',
    status: 'Illustrative',
  },
  {
    slug: 'growth-intelligence', name: 'Growth Intelligence', short: 'Growth',
    answers: 'What moved revenue this week, and what should change?',
    line: 'Weekly revenue by channel, category benchmarks and AI search visibility.',
    body: 'A weekly view of revenue, cost and conversion by channel, compared with what we see across the category, plus how your brand appears in AI search tools.',
    example: 'A scorecard showing marketplace revenue up and paid social cost per sale rising, with the change we are making.',
    status: 'Illustrative',
  },
];

export const INTEL_SOURCES = [
  { title: 'Campaign data', text: 'Every campaign we run adds to a library of costs, conversion rates and seasonal patterns by category. It is anonymised and used only inside client work.' },
  { title: 'Field research', text: 'Store visits, marketplace checks, and conversations with buyers and distributors.' },
  { title: 'Shopper listening', text: 'What people say about a category online, in Arabic and English.' },
  { title: 'Search and AI visibility', text: 'How people search for a category, and how brands appear in AI search tools.' },
];

/* The data and platforms Embark works with. Described as sources and platforms we use, not partners. */
export const INTEL_PLATFORMS = [
  { group: 'Consumer and market research', note: 'Category size, market share, shopper attitudes and brand health across the GCC.', items: [
    { name: 'Euromonitor International', icon: '' },
    { name: 'NielsenIQ', icon: '', logo: 'niq' },
    { name: 'Kantar', icon: '' },
    { name: 'Ipsos', icon: '' },
    { name: 'YouGov', icon: '', logo: 'yougov' },
    { name: 'GWI', icon: '', logo: 'gwi' },
    { name: 'Statista', icon: 'statista' },
  ] },
  { group: 'Digital, search and app data', note: 'Where a category\'s traffic comes from, what people search for and how apps perform.', items: [
    { name: 'Similarweb', icon: 'similarweb' },
    { name: 'Google Trends', icon: 'google' },
    { name: 'Semrush', icon: 'semrush' },
    { name: 'Sensor Tower', icon: '', logo: 'sensortower' },
    { name: 'Brandwatch', icon: '' },
  ] },
  { group: 'Marketplaces and delivery apps', note: 'Bestsellers, prices, reviews and share of shelf in the categories we work in.', items: [
    { name: 'Amazon.ae', icon: '', logo: 'amazon' },
    { name: 'Noon', icon: '' },
    { name: 'Talabat', icon: '' },
  ] },
  { group: 'Media platforms', note: 'Where we run campaigns, and where live test results and cost data come from.', items: [
    { name: 'Meta', icon: 'meta' },
    { name: 'Google Ads', icon: 'googleads' },
    { name: 'TikTok', icon: 'tiktok' },
    { name: 'Snapchat', icon: 'snapchat' },
  ] },
];

export const EVIDENCE_RULES = [
  'Every entry strategy includes at least three kinds of first-hand evidence, such as store and marketplace checks, buyer or distributor conversations, mystery shopping or a live test.',
  'Our benchmark data comes from anonymised client campaigns and is used only inside client work.',
];

/* ------------------------------------------------------------------ */
/* Industries                                                          */
/* ------------------------------------------------------------------ */
export type Industry = {
  slug: string; name: string; group: 'consumer' | 'experience'; headline: string; intro: string;
  matters: { title: string; text: string }[];
  buyers?: string; mistakes?: string[]; help?: { service: string; text: string }[]; questions?: string[]; insights?: string[];
  svc?: { service: string; title: string; text: string; examples: string[] }[];
  services: string[];
  cases: string[]; logos?: string[]; logoNote?: string; fluid: { l: string; p: string }; image?: string;
  metaTitle: string; metaDescription: string;
};

export const INDUSTRIES: Industry[] = [
  {
    slug: 'beauty-personal-care', name: 'Beauty & personal care', group: 'consumer',
    headline: 'Shoppers here know beauty. They need a reason to switch.',
    intro: 'Beauty shoppers in the UAE and Saudi Arabia are well informed, loyal to brands they trust and surrounded by choice. A new brand usually has to win in three places at once: with creators, on the marketplaces and in specialist retail.',
    matters: [
      { title: 'What you can claim', text: 'Cosmetic claims and product registration rules decide what you can say and where you can sell. We check them before the creative brief is written.' },
      { title: 'Recommendations do the selling', text: 'Creator content and reviews influence beauty purchases heavily, so they are planned into the launch from the start rather than added later.' },
      { title: 'Channel choice shapes the brand', text: 'A marketplace listing, a specialist retailer and your own site each say something different about you, and each has different margins.' },
    ],
    buyers: "Beauty shoppers in the region often discover through creators and social video, check reviews and ingredients on the marketplaces, and still like to see and test in store. Many shop in both Arabic and English, and expectations around fragrance, skin tone and modesty shape what a product page and a campaign need to show.",
    mistakes: ["Writing the creative before checking which claims are allowed, then rebuilding it for compliance.", "Treating creators as an add-on at launch rather than the main way people first hear of the brand.", "Launching on every marketplace at once without a plan to win reviews and rankings on any of them."],
    help: [
      { service: "market-readiness-opportunity", text: "We size the category, compare price bands and review scores on Amazon.ae and Noon, and check the claims and registration rules for your products." },
      { service: "demand-generation-validation", text: "We test your hero products, prices and messages with real shoppers through creators and paid social before you commit stock." },
      { service: "market-launch-execution", text: "We set up your store and marketplace listings, produce content in both languages and plan creators, sampling and launch moments together." },
    ],
    questions: ["Which of our claims can we use here, and which need changing?", "Should we lead with a marketplace, a specialist retailer or our own site?", "Which products should we launch with, and at what price?", "How many creators do we need, and what should they show?"],
    insights: ["claims-before-creative", "choosing-your-first-channel", "arabic-is-not-a-translation"],
    services: ['market-readiness-opportunity', 'demand-generation-validation', 'market-launch-execution'],
    cases: ['ya-man'], logos: ['yaman-ar'], fluid: { l: 'l-arc-midnight-right', p: 'p-drift-midnight' }, image: 'ya-man-campaign-creative',
    metaTitle: 'Launching a Beauty Brand in the UAE & Saudi | Embark',
    metaDescription: 'Entering and growing in the UAE and Saudi Arabia as a beauty or personal care brand.',
  },
  {
    slug: 'food-beverage', name: 'Food & beverage', group: 'consumer',
    headline: 'Distributors want proof that shoppers will buy.',
    intro: 'Many food and drink brands meet the region at a trade show and leave with distributor cards but no plan for demand. Distributors and retailers are far more interested when you can show them that shoppers here already want your product.',
    matters: [
      { title: 'Listing and shelf space', text: 'Retailers and distributors take on new lines carefully. Evidence of demand strengthens your position in that conversation.' },
      { title: 'Delivery apps', text: 'For many categories they are a channel in their own right, with their own fees, promotions and rankings.' },
      { title: 'Ramadan and Eid', text: 'What people eat, when they shop and how much they spend changes sharply. Most of the year\'s plan is built around these weeks.' },
    ],
    buyers: "Food and drink is bought in supermarkets, through delivery apps and quick-commerce, and increasingly online. Families shop in bigger baskets, Ramadan changes the rhythm of the whole year, and a large expatriate population means tastes from many home markets sit side by side.",
    mistakes: ["Signing with a distributor at a trade show before knowing whether shoppers want the product.", "Treating delivery apps as an afterthought when they decide visibility for many categories.", "Planning Ramadan as a single campaign instead of a season with distinct weeks."],
    help: [
      { service: "demand-generation-validation", text: "We run a live test with real shoppers so you can show distributors and retailers evidence of demand, not just a sample." },
      { service: "market-entry-strategy", text: "We choose between retail, delivery apps and online, set the price against the shelf and build a first-year forecast." },
      { service: "growth-performance-management", text: "We manage promotions, delivery-app visibility and media week by week, with Ramadan and Eid planned from what the last season showed." },
    ],
    questions: ["Is there demand for our product at a price that works after the distributor margin?", "Which retailers and delivery apps matter for our category?", "How should Ramadan and Eid change our plan?", "What does a distributor need to see before saying yes?"],
    insights: ["what-distributors-want", "ramadan-is-not-one-campaign", "test-before-you-ship"],
    services: ['demand-generation-validation', 'market-entry-strategy', 'growth-performance-management'],
    cases: [], logos: ['timhortons', 'papajohns'], fluid: { l: 'l-drift-midnight', p: 'p-drift-midnight' },
    metaTitle: 'Food & Beverage Market Entry in the UAE & GCC | Embark',
    metaDescription: 'Building demand that distributors, retailers and delivery apps want to stock, in the UAE and Saudi Arabia.',
  },
  {
    slug: 'wellness-supplements', name: 'Wellness & supplements', group: 'consumer',
    headline: 'What you are allowed to say decides how you sell.',
    intro: 'Health claims are tightly regulated, and shoppers are cautious about what they put in their bodies. A wellness brand needs messages that pass compliance, sound credible and still make people want to buy, in both languages.',
    matters: [
      { title: 'Claims and registration', text: 'The rules affect your packaging, your ads and which channels you can use. We plan around them from day one.' },
      { title: 'Credibility', text: 'Education, expert voices and reviews usually do more than discounts.' },
      { title: 'Repeat purchase', text: 'The value is in the second and third order, so CRM and subscriptions matter as much as acquisition.' },
    ],
    buyers: "Wellness shoppers read labels, look for expert endorsement and want to know where a product comes from. Many buy online after research, and the most valuable customers are the ones who reorder. Regulation shapes what can be said on packs, product pages and ads.",
    mistakes: ["Running ads with claims that later have to be withdrawn.", "Spending most of the budget on first orders and very little on bringing people back.", "Assuming a message that works in Europe will reassure shoppers here."],
    help: [
      { service: "market-readiness-opportunity", text: "We check registration and claim rules for your products and size the category before you commit." },
      { service: "market-entry-strategy", text: "We build the positioning, messages in both languages, price and channel plan around what you are allowed to say." },
      { service: "growth-performance-management", text: "We run acquisition and CRM together, so repeat orders and subscriptions are managed as closely as new customers." },
    ],
    questions: ["What do we need to register, and how long will it take?", "Which claims can we make in ads and on packs?", "Should we sell through pharmacies, marketplaces or our own site?", "How do we get customers to reorder?"],
    insights: ["claims-before-creative", "why-sales-flatten-after-year-one", "test-before-you-ship"],
    services: ['market-readiness-opportunity', 'market-entry-strategy', 'growth-performance-management'],
    cases: [], fluid: { l: 'l-loop-midnight-right', p: 'p-loop-midnight' },
    metaTitle: 'Wellness & Supplements | Embark Growth Partners',
    metaDescription: 'Compliant, credible entry and growth for wellness and supplement brands in the UAE and Saudi Arabia.',
  },
  {
    slug: 'fashion-accessories', name: 'Fashion & accessories', group: 'consumer',
    headline: 'Global brands are one click away. Why would they choose you?',
    intro: 'Fashion shoppers here can buy from almost any global label online or in the malls. A new brand needs a clear position, the right price and enough fresh content to stay visible through the year.',
    matters: [
      { title: 'Position and price', text: 'Where you sit against the brands already here, and whether shoppers will pay for the difference.' },
      { title: 'Seasonal peaks', text: 'Ramadan, Eid, Dubai Shopping Festival and White Friday each need different stock, offers and creative.' },
      { title: 'The volume of content', text: 'Fashion needs new imagery constantly, in two languages. Our content team produces it at the pace the category demands.' },
    ],
    buyers: "Fashion shoppers here travel, shop global sites and spend time in malls that carry most international labels. Seasonal moments such as Ramadan, Eid, Dubai Shopping Festival and White Friday drive much of the year, and modest fashion is a significant category in its own right.",
    mistakes: ["Entering at a price that makes sense at home but not next to the brands already here.", "Running out of fresh content a few weeks after launch.", "Discounting heavily at every sales event and training shoppers to wait."],
    help: [
      { service: "market-entry-strategy", text: "We work out where you sit against the brands already here, what shoppers will pay for and which channel to open first." },
      { service: "market-launch-execution", text: "We launch your store or marketplace presence with enough content in both languages to stay visible beyond the first month." },
      { service: "growth-performance-management", text: "We plan the year around the seasonal peaks and manage media, content and offers so each event builds on the last." },
    ],
    questions: ["Where do we sit against the brands already selling here?", "Which seasonal moments should we plan around?", "How much content will we need each month?", "Should we start with a marketplace, a retailer or our own site?"],
    insights: ["ramadan-is-not-one-campaign", "pricing-from-the-shelf", "choosing-your-first-channel"],
    services: ['market-entry-strategy', 'market-launch-execution', 'growth-performance-management'],
    cases: [], fluid: { l: 'l-arc-midnight-right', p: 'p-drift-midnight' },
    metaTitle: 'Fashion & Accessories | Embark Growth Partners',
    metaDescription: 'Positioning, launch and ongoing growth for fashion and accessories brands in the UAE and Saudi Arabia.',
  },
  {
    slug: 'home-lifestyle', name: 'Home & lifestyle', group: 'consumer',
    headline: 'People research for weeks and decide in minutes.',
    intro: 'Furniture, homeware and lifestyle purchases are considered. Shoppers compare on marketplaces, read reviews and visit stores before they buy. You need to be visible throughout that research, and convincing at the moment they decide.',
    matters: [
      { title: 'Comparison shopping', text: 'Your listings, prices and reviews sit next to every alternative on the same page.' },
      { title: 'Showroom or online', text: 'Larger items often need a physical presence. The right balance depends on your margins and range.' },
      { title: 'Timing', text: 'Moving house, new arrivals and seasonal refreshes drive many purchases, and people can be reached at those moments.' },
    ],
    buyers: "Home and lifestyle purchases are often triggered by a move, a new arrival or a seasonal refresh. Shoppers compare on marketplaces, read reviews, save ideas on social media and frequently want to see larger items before they buy. Delivery and assembly can decide the sale.",
    mistakes: ["Competing on price alone on the marketplaces against a long list of alternatives.", "Underestimating delivery, returns and assembly costs for larger items.", "Reaching people after they have already chosen, instead of during their research."],
    help: [
      { service: "market-entry-strategy", text: "We decide the balance between showroom, marketplace and your own site, and set prices that hold up after delivery and returns." },
      { service: "market-launch-execution", text: "We set up listings and a store that answer the questions shoppers ask before they buy, with content that shows products in local homes." },
      { service: "growth-performance-management", text: "We reach people at the moments that trigger a purchase and manage reviews and rankings on the marketplaces." },
    ],
    questions: ["Do we need a physical showroom, and where?", "How do delivery and returns change our margins?", "How do we stand out on Amazon.ae and Noon?", "When are people most likely to buy in our category?"],
    insights: ["choosing-your-first-channel", "pricing-from-the-shelf", "saudi-is-not-a-bigger-uae"],
    services: ['market-entry-strategy', 'demand-generation-validation', 'growth-performance-management'],
    cases: [], logos: ['jumbo', 'hp'], logoNote: 'TODO: confirm HP and Jumbo belong under this heading', fluid: { l: 'l-loop-midnight', p: 'p-loop-midnight' },
    metaTitle: 'Home & Lifestyle | Embark Growth Partners',
    metaDescription: 'Entry and growth for home and lifestyle brands in the UAE and Saudi Arabia.',
  },
  {
    slug: 'pet-products', name: 'Pet products', group: 'consumer',
    headline: 'Pet owners are loyal once you have earned it.',
    intro: 'Owners research carefully before they change food or products, then tend to stick with what works. A new pet brand has to win that first trial and make the second order effortless.',
    matters: [
      { title: 'Trust', text: 'Ingredients, origin and recommendations from vets and other owners carry more weight than advertising.' },
      { title: 'Where owners buy', text: 'Specialist stores, marketplaces and your own site play different roles in the decision.' },
      { title: 'Retention', text: 'Most pet products are bought again and again. Subscriptions and reminders are where the value lies.' },
    ],
    buyers: "Pet owners in the region are a growing and engaged group. They research ingredients and origin, ask other owners and vets for advice, and once a product works they tend to stick with it. Many reorder online, so convenience matters as much as the first impression.",
    mistakes: ["Spending on awareness without making it easy to try the product.", "Ignoring vets, groomers and specialist stores, who shape early trust.", "Treating every order as a one-off rather than building subscriptions and reminders."],
    help: [
      { service: "market-readiness-opportunity", text: "We size the category and look at who is already winning on price, reviews and range." },
      { service: "demand-generation-validation", text: "We test trial offers and messages with real pet owners before you commit to stock and distribution." },
      { service: "growth-performance-management", text: "We manage acquisition, subscriptions and reminders together so repeat orders grow alongside new customers." },
    ],
    questions: ["Is there room for a new brand in our category?", "Where do owners here buy, and where do they first hear about products?", "What would make someone switch from their current brand?", "How do we turn a first order into a regular one?"],
    insights: ["test-before-you-ship", "choosing-your-first-channel", "why-sales-flatten-after-year-one"],
    services: ['market-readiness-opportunity', 'demand-generation-validation', 'growth-performance-management'],
    cases: [], fluid: { l: 'l-drift-midnight', p: 'p-drift-midnight' },
    metaTitle: 'Pet Products | Embark Growth Partners',
    metaDescription: 'Winning the first trial and the repeat order for pet brands in the UAE and Saudi Arabia.',
  },
  {
    slug: 'charity-non-profit', name: 'Charity & non-profit', group: 'experience',
    headline: 'More donors, in more countries, without losing the message.',
    intro: 'Charities that grow donors across several countries face a hard balance: each market needs its own language and tone, but the organisation needs one plan and one view of what is working. That is the model we built with MATW Project, and used to take it into new markets in Europe, the USA, Canada and Asia.',
    matters: [
      { title: 'Many markets, one organisation', text: 'Different time zones, platforms and giving habits, managed centrally.' },
      { title: 'Volume', text: 'Hundreds of creatives a month, made and approved quickly enough to respond to events.' },
      { title: 'The giving calendar', text: 'Ramadan dominates the year. Each one should build on what was learned in the last.' },
    ],
    buyers: "Donors give through many channels and in many countries, with giving concentrated around Ramadan and moments of crisis. Trust is everything: people want to know where their money goes, and they respond to stories told in their own language and context.",
    mistakes: ["Letting every country run its own approach with no shared view of what works.", "Planning each Ramadan from scratch instead of building on the last one.", "Producing too little content to respond quickly when events happen."],
    help: [
      { service: "market-launch-execution", text: "We launched marketing in new countries with one operating model: a shared plan, localised content and campaigns on the platforms supporters use." },
      { service: "growth-performance-management", text: "We ran marketing week by week with one view of results, moving budget to the countries, platforms and campaigns that performed best." },
      { service: "market-entry-strategy", text: "We assess which new countries are worth opening and what each will need." },
    ],
    questions: ["Which countries should we open next?", "How do we keep one message across many markets?", "How should this Ramadan build on the last?", "Where is each pound, dollar or dirham doing most good?"],
    insights: ["ramadan-is-not-one-campaign", "arabic-is-not-a-translation", "why-sales-flatten-after-year-one"],
    services: ['market-launch-execution', 'growth-performance-management'],
    cases: ['matw-project'], logos: ['matw'], fluid: { l: 'l-loop-midnight-right', p: 'p-loop-midnight' },
    metaTitle: 'Charity & Non-profit | Embark Growth Partners',
    metaDescription: 'Charity marketing across many countries from one model, drawing on five years alongside MATW Project\'s teams.',
  },
  {
    slug: 'real-estate', name: 'Real estate', group: 'experience',
    headline: 'Enquiries are easy to buy. Buyers are not.',
    intro: 'Property campaigns can produce large numbers of leads that never turn into sales. The job is to reach people who are able and ready to buy, give them enough confidence to take the next step and judge the work on sales.',
    matters: [
      { title: 'The right investors', text: 'Buyers in the region and beyond, with very different motivations.' },
      { title: 'Confidence', text: 'A large purchase, often off-plan or overseas, needs clear information and a consistent presence.' },
      { title: 'Lead quality', text: 'Cost per lead is a poor measure on its own. We track leads through to sales where the client\'s systems allow.' },
    ],
    buyers: "Property buyers in the region include residents, investors from across the GCC and buyers from further afield. They compare developers, locations and payment plans across portals, agencies and social media. The sales team judges marketing on the quality of enquiries, not the number of clicks.",
    mistakes: ["Optimising campaigns for the cheapest lead rather than the leads that buy.", "Using the same message for residents and overseas investors.", "Handing leads to sales without knowing which sources convert."],
    help: [
      { service: "demand-generation-validation", text: "We identify the buyer and investor profiles most likely to purchase and test messages with them before scaling spend." },
      { service: "growth-performance-management", text: "We move budget towards the audiences and channels that produce enquiries that turn into sales." },
      { service: "market-entry-strategy", text: "We help developers open new investor markets, including Gulf investors for projects outside the region." },
    ],
    questions: ["Which buyers and investors are most likely to purchase our projects?", "Which lead sources actually convert into sales?", "Do residents and overseas investors need different messages?", "How do we open a new investor market?"],
    insights: ["why-sales-flatten-after-year-one", "arabic-is-not-a-translation", "saudi-is-not-a-bigger-uae"],
    services: ['demand-generation-validation', 'growth-performance-management'],
    cases: ['mardi-holding', 'remax-zam'], logos: ['mardi-hi', 'remaxzam', 'dubai-investments'], fluid: { l: 'l-arc-midnight', p: 'p-drift-midnight' }, image: 'mardi-holding-batumi-development',
    metaTitle: 'Real Estate Marketing for Dubai Developers & Brokers | Embark',
    metaDescription: 'Reaching buyers and investors who are ready to buy, and judging the work on sales.',
  },
  {
    slug: 'financial-services', name: 'Financial services', group: 'experience',
    headline: 'Nobody downloads a finance app they do not trust.',
    intro: 'Before someone hands over their money or their data, they check ratings, read reviews and search for the brand. We help financial services and fintech businesses look trustworthy at each of those points, then turn that trust into active customers.',
    matters: [
      { title: 'Reputation', text: 'App store ratings, reviews and search results shape the decision before anyone signs up.' },
      { title: 'Installs that last', text: 'Downloads are easy to buy. Active, verified users are what matter.' },
      { title: 'Local tone', text: 'Language and cultural cues, including Sharia-compliant positioning where relevant, need to feel right in each market.' },
    ],
    buyers: "People are cautious with financial apps and services. They check ratings and reviews, search for the brand, ask friends and look for signs of regulation and, for many, Sharia compliance. Competition for installs is strong, and trust is earned locally.",
    mistakes: ["Buying installs without measuring how many become active users.", "Ignoring ratings, reviews and search results until they become a problem.", "Using messaging written for another market in a category where trust is local."],
    help: [
      { service: "demand-generation-validation", text: "We run performance campaigns with messaging written for the market, aimed at bringing down the cost of each install." },
      { service: "growth-performance-management", text: "We treat ratings, reviews, app store listings and search as one job, and report on them weekly with acquisition." },
      { service: "market-entry-strategy", text: "We plan entry into new markets in the region, including what changes between the UAE, Saudi Arabia and the Levant." },
    ],
    questions: ["What do people see when they check whether our app can be trusted?", "Which messages work in Saudi Arabia and which in the UAE?", "How many of our installs become active users?", "How do we improve our ratings in each store?"],
    insights: ["trust-before-installs", "arabic-is-not-a-translation", "saudi-is-not-a-bigger-uae"],
    services: ['demand-generation-validation', 'growth-performance-management'],
    cases: ['madfu', 'cfi'], logos: ['madfu', 'cfi', 'cryptooasis', 'amana', 'aladdin'], fluid: { l: 'l-arc-midnight-right', p: 'p-drift-midnight' }, image: 'madfu-ramadan-campaign-creative',
    metaTitle: 'Financial Services | Embark Growth Partners',
    metaDescription: 'Helping financial services and fintech businesses earn trust and turn it into active customers.',
  },
  {
    slug: 'hospitality-leisure', name: 'Hospitality & leisure', group: 'experience',
    headline: 'Filling rooms, venues and malls on a deadline.',
    intro: 'Hotels, malls and attractions work to dates: a wedding season, a holiday weekend, a school break. Our work combines targeted digital campaigns with events and activations that give people a reason to visit.',
    matters: [
      { title: 'Fixed targets', text: 'Bookings and enquiries need to arrive before a date, not eventually.' },
      { title: 'Footfall', text: 'Visitors need a reason to come this weekend rather than another.' },
      { title: 'Familiarity', text: 'Destinations compete with many others for a place in people\'s plans.' },
    ],
    buyers: "Hotels, venues and malls compete for residents and visitors with a constant stream of new openings and events. Families plan weekends together, weddings and events are booked months ahead, and seasonal moments drive much of the year.",
    mistakes: ["Running general awareness when a specific target, such as bookings or enquiries, would focus the spend.", "Offering discounts when a genuine reason to visit would do more.", "Planning seasonal campaigns too late to influence decisions."],
    help: [
      { service: "demand-generation-validation", text: "We run campaigns against a clear target, such as wedding enquiries or bookings, and judge every decision against it." },
      { service: "market-launch-execution", text: "We plan and promote activations and events that give people a reason to visit." },
      { service: "growth-performance-management", text: "We keep a destination in people's plans through the year with regular content, events and seasonal campaigns." },
    ],
    questions: ["What target should this campaign be judged on?", "What would give people a genuine reason to visit?", "When do people in our market plan this kind of visit or booking?", "Which audiences are worth reaching, and where?"],
    insights: ["ramadan-is-not-one-campaign", "why-sales-flatten-after-year-one", "test-before-you-ship"],
    services: ['demand-generation-validation', 'market-launch-execution', 'growth-performance-management'],
    cases: ['doubletree-hilton-fujairah', 'al-taif-mall', 'mirdif-hills-avenue'], logos: ['doubletree', 'altaif', 'mirdif'], fluid: { l: 'l-drift-midnight', p: 'p-drift-midnight' }, image: 'life-resort-palms',
    metaTitle: 'Hospitality & Leisure | Embark Growth Partners',
    metaDescription: 'Bookings, enquiries and footfall for hotels, malls and destinations, delivered against a deadline.',
  },
  {
    slug: 'government-public-sector', name: 'Government & public sector', group: 'experience',
    headline: 'Getting people to understand, and then to take part.',
    intro: 'Public sector campaigns have to reach many audiences at once, in Arabic and English, and they are judged on what people do as a result. We bring strategy, creative and media together for that.',
    matters: [
      { title: 'Clarity', text: 'Information has to be understood by people of every background, in both languages.' },
      { title: 'Reach', text: 'Different audiences need different channels, from social media to events on the ground.' },
      { title: 'Participation', text: 'Success is registrations, attendance or uptake, not views.' },
    ],
    buyers: "Public sector programmes need people to understand an initiative, trust it and take part. Audiences include citizens, residents and businesses, often in both Arabic and English, and success is measured by participation rather than sales.",
    mistakes: ["Explaining a programme in the language of the organisation rather than the people it serves.", "Measuring reach instead of participation.", "Treating Arabic as a translation of English content."],
    help: [
      { service: "market-entry-strategy", text: "We clarify who a programme needs to reach, what will make them take part and how to measure it." },
      { service: "market-launch-execution", text: "We launch campaigns and content in Arabic and English, planned around the moments that matter for participation." },
      { service: "growth-performance-management", text: "We report on participation, not just reach, and adjust the plan as results come in." },
    ],
    questions: ["Who do we need to reach, and what will make them take part?", "How should we measure success?", "How do we explain this in Arabic and English so it lands?", "Which channels reach each audience?"],
    insights: ["arabic-is-not-a-translation", "entering-the-gulf-on-evidence", "trust-before-installs"],
    services: ['market-launch-execution', 'growth-performance-management'],
    cases: [], logos: ['ministry-sport', 'dubai-investments'], fluid: { l: 'l-arc-midnight-right', p: 'p-drift-midnight' },
    metaTitle: 'Government & Public Sector | Embark Growth Partners',
    metaDescription: 'Clear communication that people understand and act on, in Arabic and English.',
  },
];

/* ------------------------------------------------------------------ */
/* Markets                                                             */
/* ------------------------------------------------------------------ */
// TODO: VAT rates and calendars to be cited from official sources; shopper and language rows
// reflect client experience and need Faisal's confirmation.
export const MARKET_COMPARE = [
  { label: 'The shopper', uae: 'A mixed population of many nationalities. Who you target first is a real choice.', ksa: 'A largely Saudi customer base, with different buying cues and expectations.' },
  { label: 'Language', uae: 'English often leads. Arabic is expected.', ksa: 'Arabic leads. English-first content underperforms.' },
  { label: 'Where to start', uae: 'Dubai, then Abu Dhabi.', ksa: 'Usually Riyadh or Jeddah, and the choice affects partners and logistics.' },
  { label: 'Price', uae: 'You must account for 5% VAT.', ksa: 'You must account for 15% VAT.' },
  { label: 'Calendar', uae: 'Ramadan, Eid, Dubai Shopping Festival, White Friday, back to school, summer.', ksa: 'Ramadan, Eid, Saudi National Day, Founding Day, White Friday, seasonal events.' },
];

export const MARKETS = [
  {
    slug: 'uae', name: 'United Arab Emirates', short: 'UAE', where: 'the UAE',
    headline: 'Easy to enter. Harder to stand out.',
    intro: 'Setting up in the UAE is quick and the infrastructure is excellent. That is exactly why it is crowded. New brands arrive every week, often with the same plan: launch on the marketplaces, hire some creators, run paid social. The ones that last start with a clear choice about who they are for.',
    points: [
      { title: 'Choosing the first customer', text: 'The UAE is many markets in one. A brand that tries to reach everyone usually reaches no one at a sensible cost.' },
      { title: 'Channel economics', text: 'Marketplaces, delivery apps, retail and your own site each take a different cut and need different content. We model them before you commit stock.' },
      { title: 'The calendar', text: 'Ramadan, Eid, Dubai Shopping Festival and White Friday shift demand and advertising costs sharply. Plans are built around them.' },
      { title: 'Arabic and English', text: 'Most categories need both. Translation is not enough.' },
    ],
    cases: ['doubletree-hilton-fujairah', 'mirdif-hills-avenue', 'remax-zam', 'cfi'],
    metaTitle: 'The UAE | Embark Growth Partners',
    metaDescription: 'What it takes to enter and grow in the UAE, from a Dubai-based team.',
  },
  {
    slug: 'saudi-arabia', name: 'Saudi Arabia', short: 'KSA', where: 'Saudi Arabia',
    headline: 'What works in Dubai will not automatically work in Riyadh.',
    intro: 'For many of our clients, Saudi Arabia is the next step after the UAE. It is a bigger market with a different customer, a different language balance and different partners. Treating it as a larger UAE is a common and expensive mistake.',
    points: [
      { title: 'The customer', text: 'Saudi shoppers find, compare and buy differently. We start with research in the market, not assumptions carried over from Dubai.' },
      { title: 'Where to start', text: 'Riyadh or Jeddah first, and which distributor or retail partner, changes the whole plan.' },
      { title: 'What to change', text: 'Product range, price, packaging, claims and message often all need adjusting.' },
      { title: 'A test before the spend', text: 'For UAE businesses, a focused live test in Saudi Arabia answers most of these questions before the main budget is committed.' },
    ],
    cases: ['ya-man', 'madfu'],
    metaTitle: 'Saudi Arabia | Embark Growth Partners',
    metaDescription: 'Entering Saudi Arabia, or moving there from the UAE: what to change, where to start and what to test first.',
  },
];

/* ------------------------------------------------------------------ */
/* Case studies. Each opens with the business problem and the service  */
/* lines delivered. Results without a comparison point are left out    */
/* until a baseline is supplied.                                       */
/* ------------------------------------------------------------------ */
export type Result = { value: string; label: string };
export type CaseStudy = {
  slug: string; client: string; sector: string; market: string; headline: string; summary: string;
  challenge: string; question?: string; context?: string; takeaway?: string; approach: string; steps?: { label: string; text: string }[]; delivered: string[];
  results: Result[]; resultNote?: string; period?: string;
  scale?: Result[]; engine?: { intro: string; stats: Result[]; note: string };
  ratings?: { store: string; rows: [string, number][] }[];
  services: string[];
  images: { file: string; alt: string }[]; logo?: string;
  priority?: boolean;
  metaTitle: string; metaDescription: string;
};

export const CASES: CaseStudy[] = [
  {
    slug: 'matw-project', client: 'MATW Project', sector: 'Charity', market: '16 markets', priority: true,
    headline: 'Supporting MATW Project\'s international growth',
    summary: 'A five-year engagement alongside MATW Project\'s internal teams, supporting international marketing across 16 markets and new markets in Europe, the USA, Canada and Asia.',
    challenge: 'MATW Project runs appeals in 16 markets, across six time zones and eight platforms. Its ambition is to grow as a global charity. But each country was working on its own, with its own approach and its own idea of what worked. To grow internationally, it needed one way of launching and running donor growth in every market, and a clear view of where each dirham and dollar did most good.',
    question: "How does a charity grow internationally without losing sight of what works?",
    takeaway: "Going global is an operating challenge as much as a marketing one. One model, one view of results and weekly decisions made growth across 16 markets manageable, and made it possible to open new ones.",
    approach: 'Over a five-year engagement, Embark worked alongside MATW Project\'s internal teams to support its international marketing operations, through two of our services, including expansion into new markets in Europe, the USA, Canada and Asia.',
    steps: [
      { label: 'Market Launch & Execution', text: 'One operating model for every market: a shared plan and calendar, localised content for each country, an ambassador network of more than 12 people, and campaigns across Meta, Google, Snapchat and TikTok, supplied with more than 300 creatives a month.' },
      { label: 'Growth & Performance Management', text: 'We ran it week to week with one view of results across every market. Budget moved to the countries, platforms and campaigns that performed best, and each Ramadan was planned on what the last one taught us.' },
    ],
    delivered: ['New markets launched in Europe, the USA, Canada and Asia', 'One operating model across 16 markets and six time zones', 'Content for 8 platforms, with 300+ creatives a month', 'A network of 12+ ambassadors'],
    scale: [{ value: '16', label: 'markets' }, { value: '6', label: 'time zones' }, { value: '8', label: 'platforms' }, { value: '300+', label: 'creatives a month' }, { value: '12+', label: 'ambassadors' }],
    results: [{ value: '+1,337%', label: 'donors' }, { value: '+143%', label: 'website traffic' }, { value: '+71%', label: 'donations' }],
    resultNote: MATW_DISCLAIMER,
    period: 'Ramadan 2025 compared with Ramadan 2024.', // TODO: confirm the comparison period with MATW Project
    services: ['market-launch-execution', 'growth-performance-management'],
    images: [
      { file: 'matw-children-ramadan-food-pack', alt: 'Children holding a MATW Project Ramadan food pack' },
      { file: 'matw-child-receiving-support', alt: 'A child receiving support from MATW Project' },
    ],
    logo: 'matw',
    metaTitle: 'MATW Project: Supporting international growth | Embark',
    metaDescription: 'How Embark worked alongside MATW Project\'s internal teams for five years to support its international marketing operations across 16 markets.',
  },
  {
    slug: 'mardi-holding', client: 'Mardi Holding', sector: 'Real estate', market: 'GCC investors', priority: true,
    headline: 'Opening a new investor market for a Georgian developer',
    summary: 'Putting Georgian property in front of Gulf investors, and turning interest into USD 10M of sales.',
    challenge: 'Mardi Holding builds homes in Batumi, Georgia. Few investors in the Gulf had considered Georgian property. The task was to put it on their list and turn interest into sales.',
    question: "Will Gulf investors buy property in Batumi, and which of them?",
    context: "Selling overseas property means overcoming unfamiliarity before price. An investor has to understand the location, the developer and the case for buying before an enquiry is worth anything to a sales team.",
    takeaway: "A new market for a product can be opened when the spend follows the leads that turn into sales, not the volume of clicks.",
    approach: 'We identified the investor profiles most likely to buy, wrote campaigns around what mattered to them, and kept shifting budget towards the audiences and messages that produced leads that went on to buy.',
    steps: [
      { label: "Find the buyers", text: "We identified the GCC investor profiles most likely to consider Georgian property, and what each would need to hear before enquiring." },
      { label: "Make the case", text: "Campaign messaging was written around what mattered to those investors, rather than a general description of the development." },
      { label: "Follow the sales", text: "Budget kept moving towards the audiences and messages that produced leads who went on to buy, not simply the cheapest leads." },
    ],
    delivered: ['Investor profiles and messaging for GCC buyers', 'Targeted campaigns, optimised towards leads that converted'],
    results: [{ value: 'USD 10M', label: 'closed sales' }, { value: '265+', label: 'leads' }, { value: '4,950+', label: 'clicks' }, { value: '1.2M', label: 'impressions' }],
    period: '', // TODO: campaign period; check lead figure against REMAX ZAM
    services: ['demand-generation-validation'],
    images: [
      { file: 'mardi-holding-batumi-development', alt: 'Mardi Holding residential development in Batumi, Georgia' },
      { file: 'mardi-holding-rooftop-pool', alt: 'Rooftop pool at the Mardi Holding development' },
      { file: 'mardi-holding-apartment-interior', alt: 'Apartment interior at the Mardi Holding development' },
    ],
    logo: 'mardi-hi',
    metaTitle: 'Mardi Holding: A new investor market | Embark',
    metaDescription: 'How Embark opened the GCC investor market for a Georgian property developer, contributing to USD 10M in closed sales.',
  },
  {
    slug: 'ya-man', client: 'YA-MAN', sector: 'Beauty technology', market: 'Saudi Arabia', priority: true,
    headline: 'Bringing a Japanese beauty brand into Saudi Arabia',
    summary: 'Introducing a well-established Japanese brand to Saudi shoppers who had not heard of it.',
    challenge: 'YA-MAN is a well-established Japanese beauty technology brand. In Saudi Arabia, few shoppers knew the name, and the products need explaining before people will pay for them.',
    question: "How do you sell a premium device to shoppers who have never heard of the brand?",
    context: "Beauty devices are a considered purchase. Shoppers need to understand what a device does and why it is worth the price, and a brand with no local awareness has to do that explaining itself.",
    takeaway: "Entering a market where the brand is unknown means explaining before selling. The campaign and the page it leads to have to work as one.",
    approach: 'Targeted campaigns aimed at the Saudi shoppers most likely to be interested, and landing pages that explained what the devices do and why they are different.',
    steps: [
      { label: "Demand Generation & Validation", text: "Campaigns aimed at the Saudi shoppers most likely to be interested in beauty technology, refined as the results came in." },
      { label: "Market Launch & Execution", text: "Landing pages that explain what the devices do and why they are different, so interest from the campaigns had somewhere useful to go." },
    ],
    delivered: ['Targeted campaigns in Saudi Arabia', 'Landing pages that explain the products', 'Ongoing media optimisation'],
    results: [{ value: '1.7%', label: 'click-through rate' }],
    // TODO: "2x impressions" and "20% page visits" need a comparison point before publishing
    services: ['market-launch-execution', 'demand-generation-validation'],
    images: [
      { file: 'ya-man-campaign-creative', alt: 'YA-MAN campaign creative' },
      { file: 'ya-man-ramadan-offer-creative', alt: 'YA-MAN Ramadan offer creative' },
    ],
    logo: 'yaman-ar',
    metaTitle: 'YA-MAN: Entering Saudi Arabia | Embark',
    metaDescription: 'How Embark introduced Japanese beauty technology brand YA-MAN to Saudi shoppers.',
  },
  {
    slug: 'madfu', client: 'Madfu', sector: 'Financial services', market: 'Saudi Arabia', priority: true,
    headline: 'Building a customer base for a Saudi pay-later app',
    summary: 'Getting a Sharia-compliant pay-later app known, trusted and installed: 100,000+ installs.',
    challenge: 'Madfu is a Sharia-compliant buy now, pay later app in Saudi Arabia. In a category where people are cautious, it needed to be known, trusted and installed.',
    question: "How does a new pay-later app earn trust in a cautious category?",
    context: "Financial apps ask for more trust than most. In Saudi Arabia, being Sharia-compliant matters, and people need to understand and believe that before they install.",
    takeaway: "In a category built on trust, messaging written for the market and steady optimisation are what turn attention into installs at a cost the business can sustain.",
    approach: 'Performance campaigns with messaging written for Saudi audiences, adjusted continuously to bring down the cost of each install.',
    steps: [
      { label: "Demand Generation & Validation", text: "Performance campaigns with messaging written for Saudi audiences." },
      { label: "Growth & Performance Management", text: "Continuous adjustment of audiences, creative and budget to bring down the cost of each install." },
    ],
    delivered: ['Performance campaigns', 'Messaging written for Saudi audiences'],
    results: [{ value: '100K+', label: 'installs' }, { value: '1.08%', label: 'click-through rate' }, { value: '89%', label: 'reach' }],
    period: '', // TODO: campaign period
    services: ['demand-generation-validation', 'growth-performance-management'],
    images: [
      { file: 'madfu-ramadan-campaign-creative', alt: 'Madfu Ramadan campaign creative' },
      { file: 'madfu-app-screens', alt: 'Madfu app screens' },
    ],
    logo: 'madfu',
    metaTitle: 'Madfu: A customer base for a pay-later app | Embark',
    metaDescription: 'How Embark helped Sharia-compliant pay-later app Madfu reach 100,000+ installs in Saudi Arabia.',
  },
  {
    slug: 'cfi', client: 'CFI', sector: 'Financial services', market: 'UAE, Jordan, Lebanon',
    headline: 'Strengthening a trading platform\'s position in three markets',
    summary: 'Ratings, reviews and search treated as one job: App Store ratings up to 4.84 in five months.',
    challenge: 'People decide whether to trust a trading app before they open an account. They look at ratings, reviews and what comes up when they search. CFI wanted to be stronger at each of those points.',
    question: "What do people see when they check whether a trading app can be trusted?",
    context: "Before opening an account, people in the UAE, Jordan and Lebanon check store ratings, read reviews and search for the brand. Each of those moments can win or lose a customer.",
    takeaway: "Trust is built at several points at once. Treating ratings, store listings and search as one job made each of them stronger.",
    approach: 'We treated reviews, app store optimisation and search as one piece of work: proactive review management, store listing and keyword optimisation, and monitoring how the brand appears in AI search tools.',
    steps: [
      { label: "Reviews", text: "Proactive review management, so customers' experiences were reflected in the stores." },
      { label: "App stores", text: "Store listing, keyword and content optimisation in both the Apple App Store and Google Play." },
      { label: "Search", text: "Monitoring how the brand appears in AI search tools." },
    ],
    delivered: ['Proactive review management', 'App store optimisation', 'Store listing, keyword and content optimisation', 'AI search visibility monitoring'],
    results: [{ value: '4.84', label: 'App Store rating, Jordan' }, { value: '4.8', label: 'Google Play rating, Jordan' }, { value: '4.65', label: 'App Store rating, UAE' }],
    ratings: [
      { store: 'Google Play', rows: [['UAE', 4.4], ['Lebanon', 4.4], ['Jordan', 4.8]] },
      { store: 'Apple App Store', rows: [['UAE', 4.65], ['Lebanon', 4.70], ['Jordan', 4.84]] },
    ],
    resultNote: 'Stronger category rankings in both stores, notably in the UAE and Jordan.',
    period: 'Ratings after five months.',
    services: ['growth-performance-management'],
    images: [{ file: 'cfi-trading-app', alt: 'CFI trading app' }],
    logo: 'cfi',
    metaTitle: 'CFI: A stronger position in three markets | Embark',
    metaDescription: 'How Embark brought reviews, app store optimisation and search together for trading platform CFI: ratings up to 4.84 in five months.',
  },
  {
    slug: 'doubletree-hilton-fujairah', client: 'DoubleTree by Hilton Fujairah', sector: 'Hospitality', market: 'UAE',
    headline: 'A 30-day wedding enquiry target, met in 15 days',
    summary: '50 wedding enquiries wanted in 30 days. Reached in 15.',
    challenge: 'The hotel wanted 50 wedding enquiries within 30 days.',
    question: "Can the hotel fill its wedding pipeline within a month?",
    context: "Wedding venues compete for a small number of couples planning at any one time. The hotel set a clear, time-bound target: 50 wedding enquiries in 30 days.",
    takeaway: "A clear commercial target makes every decision easier. The hotel reached its 30-day goal in half the time.",
    approach: 'A tightly targeted campaign aimed at couples planning a wedding, with every decision judged against the enquiry target.',
    steps: [
      { label: "Aim", text: "A campaign aimed tightly at couples planning a wedding." },
      { label: "Measure", text: "Every decision on audience, creative and budget judged against the enquiry target." },
    ],
    delivered: ['Targeted campaigns for couples planning a wedding', 'Lead generation against a 50-enquiry target'],
    results: [{ value: '15 days', label: 'to reach the 50-enquiry target' }, { value: '50', label: 'wedding enquiries' }],
    // TODO: confirm what the "4x leads" and "4x impressions" are measured against
    services: ['demand-generation-validation'],
    images: [
      { file: 'life-resort-palms', alt: 'A palm-lined resort pool leading to the sea' },
      { file: 'life-beach-sunset', alt: 'A quiet beach at sunset' },
    ],
    logo: 'doubletree',
    metaTitle: 'DoubleTree by Hilton Fujairah | Embark',
    metaDescription: 'How Embark met a 30-day wedding enquiry target for DoubleTree by Hilton Fujairah in 15 days.',
  },
  {
    slug: 'al-taif-mall', client: 'Al Taif Mall', sector: 'Leisure', market: 'Regional',
    headline: 'Giving families a new reason to visit',
    summary: 'A petting zoo inside the mall, promoted to families nearby.',
    challenge: 'Al Taif Mall wanted more families visiting.',
    question: "What would make families choose this mall for a day out?",
    context: "Malls compete with each other and with every other way families spend a weekend. A discount rarely changes where people go.",
    takeaway: "Giving people a genuine reason to visit, and telling the right people about it, does more than general awareness.",
    approach: 'We gave them a reason to come: a petting zoo inside the mall, promoted with campaigns targeted at families living nearby.',
    steps: [
      { label: "A reason to come", text: "An on-ground petting zoo inside the mall, something families could not get at the malls nearby." },
      { label: "The right audience", text: "Campaigns targeted at families living close to the mall." },
    ],
    delivered: ['An on-ground petting zoo activation', 'Campaigns targeted at nearby families'],
    results: [{ value: '5.7M', label: 'views' }],
    // TODO: "378% engagement" needs a comparison point; footfall figures would strengthen this
    services: ['market-launch-execution'],
    images: [
      { file: 'life-mall-atrium', alt: 'Shoppers in a busy mall atrium' },
      { file: 'life-petting-farm', alt: 'A young goat at a petting farm' },
    ],
    logo: 'altaif',
    metaTitle: 'Al Taif Mall | Embark',
    metaDescription: 'How Embark gave families a new reason to visit Al Taif Mall.',
  },
  {
    slug: 'mirdif-hills-avenue', client: 'Mirdif Hills Avenue', sector: 'Leisure', market: 'UAE',
    headline: 'Keeping a neighbourhood destination in people\'s plans',
    summary: 'Regular content, events and seasonal activations for a Dubai destination.',
    challenge: 'Mirdif Hills Avenue competes with many places to shop and eat in Dubai. It needed people to know it and think of it.',
    question: "How does a neighbourhood destination stay in people's weekly plans?",
    context: "Being known once is not enough. A destination has to keep giving people reasons to come back through the year.",
    takeaway: "Consistency builds habit. A steady rhythm of content, events and seasonal moments keeps a destination in mind.",
    approach: 'Regular social content, events and seasonal activations that gave people reasons to visit and to talk about it.',
    steps: [
      { label: "Social content", text: "Regular content that gave people reasons to visit and to talk about it." },
      { label: "Events", text: "Events that brought people in and gave the content something to show." },
      { label: "Seasonal activations", text: "Activations around the moments in the calendar when families plan their time out." },
    ],
    delivered: ['Social content', 'Events', 'Seasonal activations'],
    results: [{ value: '1.6M', label: 'views' }],
    // TODO: "133% engagement" and "13.7% reach" need a comparison point
    services: ['growth-performance-management'],
    images: [
      { file: 'life-cafe-interior', alt: 'A busy neighbourhood café' },
      { file: 'life-cafe-table', alt: 'A café table set for guests' },
    ],
    logo: 'mirdif',
    metaTitle: 'Mirdif Hills Avenue | Embark',
    metaDescription: 'How Embark keeps Mirdif Hills Avenue in people\'s plans through content, events and seasonal activations.',
  },
  {
    slug: 'remax-zam', client: 'REMAX ZAM', sector: 'Real estate', market: 'UAE',
    headline: 'Winning enquiries in a crowded property market',
    summary: 'A consistent presence and targeted campaigns for a Dubai property agency.',
    challenge: 'Dubai has no shortage of property agencies. REMAX ZAM needed to be noticed and to bring in genuine enquiries.',
    question: "How does an agency stand out when buyers have hundreds to choose from?",
    context: "Property enquiries in Dubai are contested by agencies, developers and portals. Being visible only matters if it brings genuine enquiries.",
    takeaway: "A consistent presence, combined with campaigns aimed at people actively in the market, turns visibility into enquiries.",
    approach: 'A consistent social media presence, backed by campaigns aimed at people actively looking to buy or rent.',
    steps: [
      { label: "Presence", text: "A consistent social media presence, so the agency was recognised when buyers came across it." },
      { label: "Intent", text: "Campaigns aimed at people actively looking to buy or rent." },
    ],
    delivered: ['Social media', 'Targeted campaigns'],
    results: [{ value: '265+', label: 'leads' }, { value: '5,000+', label: 'clicks' }, { value: '1M', label: 'impressions' }],
    // TODO: double-check the lead figure against Mardi Holding
    services: ['demand-generation-validation'],
    images: [
      { file: 'remax-zam-dubai-property-campaign', alt: 'REMAX ZAM Dubai property campaign imagery' },
      { file: 'remax-zam-investment-event', alt: 'REMAX ZAM investment event' },
    ],
    logo: 'remaxzam',
    metaTitle: 'REMAX ZAM | Embark',
    metaDescription: 'How Embark helped REMAX ZAM win enquiries in a crowded Dubai property market.',
  },
];

export const CLIENT_NAMES: Record<string, string> = {
  matw: 'MATW Project', 'yaman-ar': 'YA-MAN', hp: 'HP', jumbo: 'Jumbo', papajohns: 'Papa Johns', timhortons: 'Tim Hortons',
  'mardi-hi': 'Mardi Holding', remaxzam: 'REMAX ZAM', madfu: 'Madfu', cfi: 'CFI', cryptooasis: 'Crypto Oasis', amana: 'Amana', aladdin: 'Aladdin',
  doubletree: 'DoubleTree by Hilton', altaif: 'Al Taif Mall', mirdif: 'Mirdif Hills Avenue', 'ministry-sport': 'Ministry of Sports', 'dubai-investments': 'Dubai Investments',
};
export const LOGO_ORDER = ['matw', 'timhortons', 'madfu', 'doubletree', 'yaman-ar', 'papajohns', 'mardi-hi', 'hp', 'dubai-investments', 'jumbo', 'ministry-sport', 'cfi', 'remaxzam', 'altaif', 'mirdif', 'amana', 'aladdin', 'cryptooasis'];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

// TODO: full names, titles, photographs and approved bios. Placeholders show until supplied.
export const LEADERSHIP = [
  { slug: 'faisal-contractor', name: 'Faisal Contractor', role: 'Founder & CEO', line: 'Founded Embark and leads the business and its direction as a growth consultancy.', bio: 'Faisal founded Embark and leads it as CEO. He sets the direction of the business and works with clients on the decisions that matter most: where to grow, what to invest in and how to measure the return.', photo: 'faisal' },
  { slug: 'prashant-lodaya', name: 'Prashant Lodaya', role: 'Head of Growth', line: 'Leads growth for Embark and its clients, from the plan to the weekly results.', bio: 'Prashant leads growth at Embark. He turns client plans into launches and campaigns across markets and channels, and makes sure every piece of work is measured against the commercial result.', photo: 'prashant' },
  { slug: 'saurav-singhania', name: 'Saurav Singhania', role: 'Financial Modelling & Business P&L', line: 'Builds the financial models and P&L behind every market and growth decision.', bio: 'Saurav leads financial modelling and business P&L at Embark, so every recommendation is tested against the numbers before a client commits budget.', photo: 'saurav' },
];

export const VALUES = [
  { title: 'Challenging', text: 'If the numbers do not support the plan, we will say so, even if the plan was ours.' },
  { title: 'Intelligent', text: 'Every recommendation comes with the evidence behind it.' },
  { title: 'Commercial', text: 'We talk about revenue, margin and payback before we talk about channels.' },
  { title: 'Resourceful', text: 'When a test budget is small, we find a way to get a useful answer from it.' },
  { title: 'Accountable', text: 'You get a weekly report on the number that matters to you.' },
  { title: 'Collaborative', text: 'Your team sees our working and is part of the decisions.' },
];

export const PARTNER_TYPES = [
  { title: 'Company setup and licensing', text: 'Licences, banking and visas through setup firms and free zones.' },
  { title: 'Product registration', text: 'Regulatory approvals for categories that need them, such as cosmetics and supplements.' },
  { title: 'Distribution', text: 'Introductions to distributors, with the demand evidence that makes those conversations easier.' },
  { title: 'Legal', text: 'Contracts, trademarks and commercial terms.' },
];

export const HOW_WE_WORK = [
  { n: '01', title: 'The first conversation', text: 'You tell us the decision in front of you. We ask about the numbers, the product and what has been tried. If we are not the right people, we say so.' },
  { n: '02', title: 'A short proposal', text: 'Scope, team, timing and what you will have at the end. No long credentials document.' },
  { n: '03', title: 'Evidence', text: 'We gather what we need: market data, marketplace and store checks, conversations with buyers, and where useful a live test.' },
  { n: '04', title: 'A recommendation', text: 'What we would do, what it will cost and what we expect back, with the reasoning written down.' },
  { n: '05', title: 'Delivery, if you want it', text: 'The same team runs the launch or the campaigns and reports weekly on revenue.' },
];

export const NEED_OPTIONS = [
  'Entering the UAE or Saudi Arabia',
  'Growing a business already in the region',
  'Moving from the UAE into Saudi Arabia',
  'Launching a new product or category',
  'Testing demand before a big commitment',
  'Making marketing more efficient',
  'My free Readiness Score',
  'The GCC Brand Entry Report',
  'The GCC Consumer Pulse',
  'Charity marketing and growth',
  'Ramadan 2027 readiness consultation',
  'Embark+ brand demo',
  'Barakah corporate giving consultation',
  'Working with Embark as a partner',
  'Something else',
];
export const COUNTRIES = ['United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Bahrain', 'Oman', 'United Kingdom', 'United States', 'Canada', 'Australia', 'Europe (other)', 'Asia (other)', 'Africa', 'Other'];
export const THANK_YOU = 'Thank you for getting in touch with Embark. Our team will review your requirements and contact you to arrange an introductory conversation. We look forward to understanding your organisation and exploring how we can support your objectives.';
export const PRIVACY_LINE = 'By submitting this form, you agree that Embark may use the information provided to respond to your enquiry in accordance with our';

/* Readiness Score: scored by a consultant, not software. TODO: questions and scoring model to be agreed with Faisal. */
/* Sector copy lives in content/industries/<slug>.json */
const IND_FILES = import.meta.glob<{ default: any }>('./industries/*.json', { eager: true });
for (const i of INDUSTRIES) {
  const f = IND_FILES[`./industries/${i.slug}.json`]?.default;
  if (f) Object.assign(i, { headline: f.headline, intro: f.intro, buyers: f.buyers, matters: f.matters, mistakes: f.mistakes, questions: f.questions, insights: f.insights, svc: f.services });
}

export const READINESS_AREAS = ['Product fit', 'Pricing', 'Channels', 'Regulation', 'Budget', 'Team', 'Evidence of demand', 'Timing'];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
export const serviceBySlug = (s: string) => [...SERVICES, AI_SERVICE].find(x => x.slug === s)!;
export const caseBySlug = (s: string) => CASES.find(x => x.slug === s)!;
export const industryBySlug = (s: string) => INDUSTRIES.find(x => x.slug === s)!;
export const intelBySlug = (s: string) => INTELLIGENCE.find(x => x.slug === s)!;
export const marketBySlug = (s: string) => MARKETS.find(x => x.slug === s)!;
export const servicesForCase = (slug: string) => caseBySlug(slug).services.map(serviceBySlug);

/* Questions people ask, answered from the facts on this site. Used for the FAQ blocks and FAQPage schema. */
export const FAQ_HOME: { q: string; a: string }[] = [
  { q: 'What does Embark do?', a: 'Embark is a growth consultancy combining market intelligence, commercial strategy, marketing, technology and execution.' },
  { q: 'Which markets does Embark work in?', a: 'Our business growth consultancy focuses on the UAE and Saudi Arabia. Our specialist charity practice draws on experience across Australia, the UK, North America, the Middle East and Asia.' },
  { q: 'Do you provide consultancy or execution?', a: 'Both. Clients can engage us for strategic requirements, project-based execution or ongoing specialist support.' },
  { q: 'Can we work with Embark without replacing our existing marketing team?', a: 'Yes. Our teams complement existing capabilities and work within established processes.' },
  { q: 'How do we get started?', a: 'Start with an introductory consultation. We will discuss your objectives and recommend an appropriate engagement.' },
];
export const FAQ_SERVICES: { q: string; a: string }[] = [...SERVICES, AI_SERVICE].map(s => ({
  q: `How long does ${s.name} take?`,
  a: `${s.duration}. ${s.gate}`,
}));
export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map(i => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
});

/* Careers. Mission and roles drafted for Prashant's review. */
export const CAREERS = {
  who: 'Embark is a growth consultancy based in Dubai. We help ambitious businesses and charities identify opportunities, make better decisions and turn them into measurable growth. Our services define what we deliver. Our intelligence shapes how we deliver it. Our people turn it into commercial outcomes.',
  why: 'Setup firms handle the licence. Agencies run the ads. The commercial plan between the two, the part that decides whether a business actually grows, is often nobody\'s job. We exist to own that part: to find the evidence, make the call and stay accountable for the result.',
  mission: 'To help businesses in the UAE and Saudi Arabia grow on evidence, not guesswork, and to stay accountable for the result.',
  work: [
    { title: 'Speak up', text: 'If the data shows a plan will not work, tell us, even if a senior colleague or a client wrote it. We would rather change course early than spend a client\'s money on the wrong thing.' },
    { title: 'Back it with evidence', text: 'Every recommendation we make comes with the data behind it. You will learn where to find that data and how to explain it in plain words.' },
    { title: 'Focus on the business result', text: 'We judge our work by what it does for a client\'s revenue and profit, not by clicks or likes. You will see that result every week.' },
    { title: 'See your work through', text: 'The people who write a plan also deliver it. You will not hand your work to another team and move on.' },
  ],
  roles: [
    {
      slug: 'growth-strategist', title: 'Growth Strategist, Market Entry', team: 'Consultancy', place: 'Dubai', type: 'Full time',
      summary: 'Help international brands decide whether, where and how to enter the UAE and Saudi Arabia, using evidence from the market itself.',
      do: "You will lead the thinking behind our Market Readiness & Opportunity and Market Entry & Strategy work. When a brand asks whether to enter the UAE or Saudi Arabia, you help answer who will buy, at what price and through which channel, using our intelligence and evidence from the market itself. You then turn that answer into an entry plan a leadership team can act on, and stay close as it moves into launch.",
      bring: ['Experience in strategy, consulting or commercial roles, ideally in consumer brands.', 'Comfort with numbers and spreadsheets, and the judgement to know which numbers matter.', 'Clear writing in English. Arabic is a strong advantage.'],
    },
    {
      slug: 'performance-marketing-lead', title: 'Performance Marketing Lead', team: 'Growth and performance', place: 'Dubai', type: 'Full time',
      summary: 'Run paid media across platforms and marketplaces for clients in the region, and report every week on the number that matters to them.',
      do: "You will drive our Demand Generation & Validation and Growth & Performance Management work. Before launch, you help prove that demand is real. After launch, you run the channels as one plan and hold them to the commercial number, whether that is revenue, orders or enquiries. Every week, you show the client what happened, why, and what we will do next.",
      bring: ['Hands-on experience running paid media budgets in the GCC.', 'A habit of testing, measuring and changing course quickly.', 'The ability to explain results plainly to people who do not work in marketing.'],
    },
    {
      slug: 'market-intelligence-analyst', title: 'Market Intelligence Analyst', team: 'Intelligence', place: 'Dubai', type: 'Full time',
      summary: 'Turn market research, digital and marketplace data and campaign results into insight our consultants and clients can act on.',
      do: "You will build the intelligence that sits underneath every Embark recommendation. You bring together market research, digital and marketplace data and campaign results, and turn them into clear views our consultants and clients can decide on. Your work shapes our advice before a client commits budget, the weekly picture after launch, and our published research, including the GCC Brand Entry Report.",
      bring: ['Strong analytical skills, with SQL, Python or advanced spreadsheet work.', 'Curiosity about how consumers in the Gulf discover and buy.', 'Care for accuracy, and the honesty to say when the data is not enough.'],
    },
    {
      slug: 'ai-automation-specialist', title: 'AI Automation Specialist', team: 'AI strategy and implementation', place: 'Dubai', type: 'Full time',
      summary: 'Find the work that AI can do well for us and our clients, build the automations, and make sure people check the output before it reaches a customer.',
      do: "You will help deliver our AI Strategy & Implementation service, for clients and for Embark itself. You find where AI can genuinely save time or improve decisions, build the automations that make it work, and measure the result. Above all, you make sure people stay in control of what reaches a customer.",
      bring: ['Hands-on experience building automations or AI workflows with tools such as large language models, APIs and no-code platforms.', 'Enough scripting, in Python or JavaScript, to connect systems and handle data.', 'Good judgement on data privacy, accuracy and when a person should stay in the loop.'],
    },
    {
      slug: 'bilingual-content-lead', title: 'Bilingual Content Lead, Arabic and English', team: 'Market launch', place: 'Dubai', type: 'Full time',
      summary: 'Lead content for client launches in both languages, written for the market rather than translated into it.',
      do: "You will lead the voice of our Market Launch & Execution work. When a brand goes live in the UAE or Saudi Arabia, you make sure its storefronts, campaigns and social content read as if they were written for this market, in Arabic and in English. You set the standard for every word that goes out, and you check that it carries the brand and the commercial message.",
      bring: ['Native-level Arabic and excellent English.', 'A portfolio of commercial content for consumer brands.', 'Understanding of the cultural differences between Gulf markets.'],
    },
  ],
};

/* Named authors for insights. Charity articles: Faisal. Business insights: split between Faisal and Prashant. */
export const authorSchema = (byline: string) => {
  const [name, jobTitle] = byline.split(', ');
  const slug = name.toLowerCase().replace(/[^a-z]+/g, '-');
  const url = `https://embark-growth.com/about/leadership/${slug}/`;
  return { '@type': 'Person', '@id': `${url}#person`, name, ...(jobTitle ? { jobTitle } : {}), url, worksFor: { '@id': 'https://embark-growth.com/#organization' } };
};
export const CHARITY_AUTHOR = 'Faisal Contractor, Founder & CEO';

export const authorHref = (byline: string) => `/about/leadership/${byline.split(', ')[0].toLowerCase().replace(/[^a-z]+/g, '-')}/`;
