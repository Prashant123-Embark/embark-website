/* Dedicated keyword landing pages (SEO and AI search), December 2026.
   One page per keyword group: the main keyword sits in the title tag, H1, URL and first paragraph.
   Each page opens with a direct answer and a short list of key facts, so AI answers can quote it. */

export type LandingSection = { h: string; p?: string[]; list?: { t: string; d: string }[]; steps?: string[] };
export type Landing = {
  slug: string; path: string; track: 'charity' | 'business';
  label: string; h1: string; answer: string; facts: string[];
  sections: LandingSection[];
  cases?: { title: string; text: string; href: string }[];
  links: { label: string; href: string; text: string }[];
  faqs: { q: string; a: string }[];
  metaTitle: string; metaDescription: string; author: string; date: string; keywords: string[];
};

export const LANDINGS: Landing[] = [
  {
    slug: 'ai-for-charities', path: '/charity/ai-for-charities/', track: 'charity',
    label: 'AI for charities and nonprofits',
    h1: 'AI for charities and nonprofits',
    answer: 'AI helps charities and nonprofits produce more content, understand their donors and get found in AI search, without adding headcount. It works best on the repetitive, high-volume parts of marketing. People stay in charge of the message, the donor relationship and every decision that affects trust.',
    facts: [
      'Where AI helps most: content production, donor data, campaign testing and visibility in AI search.',
      'Where people must lead: donor care, beneficiary stories, consent and anything that needs judgement.',
      'With Embark+, MATW Project produced 250+ pieces of content a day, at up to 70% lower cost and up to 80% less time (client-reported).',
      'Start with one use case, clear rules and a 90-day pilot, then scale what works.',
    ],
    sections: [
      {
        h: 'Where AI helps a charity\'s marketing',
        list: [
          { t: 'Content at scale', d: 'One approved campaign idea becomes versions for every market, language, platform and format. The team reviews and approves instead of producing every asset by hand.' },
          { t: 'Donor data and segmentation', d: 'AI finds patterns in giving history that are hard to see in a spreadsheet: who is likely to give again, who is drifting away and which appeal suits which group.' },
          { t: 'Campaign testing', d: 'More creative variations can be tested in the same time, so budget moves to what works sooner.' },
          { t: 'Being found in AI search', d: 'Donors now ask ChatGPT, Perplexity and Google\'s AI answers where and how to give. Clear, well-structured pages are what those answers quote.' },
          { t: 'Reporting', d: 'Weekly performance summaries that explain what changed and why, so leaders spend time on decisions rather than on building reports.' },
        ],
      },
      {
        h: 'Where people must stay in charge',
        p: [
          'Trust is a charity\'s most valuable asset, and AI can damage it quickly if it is used carelessly. Stories about the people a charity serves must be true, respectful and used with consent. Thanking and caring for donors is a relationship, not a content task.',
          'The rule we work to is simple: AI drafts, people decide. Every piece that goes out has been checked by someone who knows the charity, its supporters and its standards.',
        ],
      },
      {
        h: 'AI for Islamic charities',
        p: [
          'Islamic charities face a particular peak. Ramadan, the last ten nights and Qurban bring the year\'s highest giving into a few weeks, across many markets and languages at once. That is exactly where AI-assisted production helps most: more versions, faster, without lowering standards.',
          'It also needs extra care. Terms such as Zakat, Sadaqah and Sadaqah Jariyah must be used accurately, and religious content needs review by people who understand it. We build those checks into the approval flow from the start.',
        ],
      },
      {
        h: 'How to start: a 90-day plan',
        steps: [
          'Review where your team spends the most time today, and pick one use case with a clear cost or volume problem.',
          'Set the rules first: brand guidelines, what AI may and may not produce, who approves, and how donor data is protected.',
          'Run a pilot on one real campaign, with the same review standards as any other work.',
          'Measure time saved, cost per asset and campaign results against the previous campaign.',
          'Scale what worked to the next campaign or market, and stop what did not.',
        ],
      },
    ],
    cases: [
      { title: 'MATW Project', text: 'Embark+ helped MATW Project produce 250+ pieces of content a day across markets, at up to 70% lower cost and up to 80% less time (client-reported).', href: '/charity/our-work/matw-global/' },
    ],
    links: [
      { label: 'Embark+ for Charities', href: '/charity/embark-plus/', text: 'Your brand, your content studio, at scale.' },
      { label: 'Organic Growth & Visibility', href: '/charity/what-we-do/organic-growth/', text: 'SEO and AI search visibility for charities.' },
      { label: 'Marketing Technology & Operations', href: '/charity/what-we-do/marketing-technology-operations/', text: 'Systems, data and workflows that support the team.' },
      { label: 'AI and the future of charity marketing', href: '/charity/insights/white-papers/ai-future-of-charity-marketing/', text: 'Our white paper for charity leaders.' },
      { label: 'What AI search means for charity visibility', href: '/charity/insights/ai-search-charity-visibility/', text: 'How donors find charities through AI answers.' },
    ],
    faqs: [
      { q: 'Is it safe for a charity to use AI in fundraising content?', a: 'Yes, with clear rules. Use AI to draft and adapt content, keep people responsible for approving it, never invent or alter beneficiary stories, and keep donor data out of tools that do not protect it.' },
      { q: 'Will AI replace our marketing team?', a: 'No. It takes on the repetitive production work so your team has more time for strategy, supporters and the stories only they can tell. Our model adds to your team; it does not replace it.' },
      { q: 'Where should a nonprofit start with AI?', a: 'Start where volume is highest and the risk is lowest, usually adapting approved campaign content for more formats, markets and languages. Run a short pilot on one campaign and measure the result before going further.' },
      { q: 'How do charities show up in ChatGPT and other AI search?', a: 'AI answers quote pages that answer a question clearly, show who wrote them and are backed by evidence. Clear service pages, FAQs, named authors and consistent information across the web all help.' },
      { q: 'How much can AI save a charity?', a: 'It depends on how much content you produce. MATW Project reported up to 70% lower content cost and up to 80% less production time with Embark+. A pilot on one campaign will show what is realistic for you.' },
    ],
    metaTitle: 'AI for Charities and Nonprofits: Where It Helps and How to Start | Embark',
    metaDescription: 'How charities and nonprofits can use AI for content, donor data, testing and AI search visibility, where people must stay in charge, and a 90-day plan to start.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['ai for charities', 'ai for nonprofits', 'ai fundraising', 'charity marketing'],
  },
  {
    slug: 'saudi-arabia', path: '/saudi-arabia/', track: 'business',
    label: 'Saudi Arabia',
    h1: 'Market entry and marketing in Saudi Arabia',
    answer: 'Embark helps brands enter and grow in Saudi Arabia. We test demand with real Saudi shoppers, build an entry plan your board can approve, and run the launch and marketing in Arabic and English for Riyadh, Jeddah and the wider Kingdom. Our Saudi work includes YA-MAN and Madfu.',
    facts: [
      'Saudi Arabia is not a bigger UAE: the customer, the language balance and the partners all change.',
      'Arabic leads. English-first content usually underperforms.',
      'Most brands start in Riyadh or Jeddah, and the choice affects partners and logistics.',
      'Prices must account for 15% VAT, compared with 5% in the UAE.',
      'Key dates: Ramadan, Eid, Founding Day (22 February), Saudi National Day (23 September) and White Friday.',
    ],
    sections: [
      {
        h: 'Why Saudi Arabia needs its own plan',
        list: [
          { t: 'The customer', d: 'A largely Saudi customer base finds, compares and buys differently from the mixed population of the UAE. We start with research in the market, not assumptions carried over from Dubai.' },
          { t: 'Where to start', d: 'Riyadh or Jeddah first, and which distributor or retail partner, changes the whole plan.' },
          { t: 'What to change', d: 'Product range, price, packaging, claims and message often all need adjusting.' },
          { t: 'A test before the spend', d: 'For UAE businesses, a focused live test in Saudi Arabia answers most of these questions before the main budget is committed.' },
        ],
      },
      {
        h: 'How we take a brand into Saudi Arabia',
        steps: [
          'Market readiness: is there a real opportunity for your product, and are you ready for it? Usually a few weeks.',
          'Entry strategy: who to target first, which city, which channels and partners, at what price, with a forecast and budget. 3 to 4 weeks.',
          'Demand validation: 30 days of live campaigns with real Saudi shoppers, pointing to a test page or marketplace listing.',
          'Launch: brand, content and campaigns in Arabic and English, and the channels the plan calls for. 8 to 12 weeks.',
          'Growth: monthly management of every channel, with a weekly revenue report.',
        ],
      },
      {
        h: 'Setting up a business in Saudi Arabia: the marketing checklist',
        p: ['Your legal and setup advisers handle registration and licensing. These are the commercial questions to answer alongside them.'],
        list: [
          { t: 'Arabic-first brand assets', d: 'Name, messaging, packaging and website written for Saudi shoppers, not translated from English.' },
          { t: 'Claims and approvals', d: 'Food, cosmetics, supplements and health products need the right registrations and claims before launch. Plan creative around what is allowed.' },
          { t: 'Price', d: 'Set shelf and online prices that include 15% VAT and leave room for marketplace, retailer or distributor margins.' },
          { t: 'Channels', d: 'Decide between marketplaces such as Amazon.sa and Noon, quick commerce, retail and your own store, based on the economics of each.' },
          { t: 'Partners', d: 'Know what a distributor or retailer will ask for before the first meeting: proof of demand, a marketing plan and a budget.' },
          { t: 'The calendar', d: 'Plan launch timing around Ramadan, Eid, Founding Day, Saudi National Day and White Friday, when demand and advertising costs shift sharply.' },
        ],
      },
    ],
    cases: [
      { title: 'YA-MAN', text: 'Bringing a Japanese beauty technology brand to Saudi shoppers who had not heard of it, with targeted campaigns and landing pages that explain the products.', href: '/case-studies/ya-man/' },
      { title: 'Madfu', text: 'Building a customer base for a Sharia-compliant pay-later app in Saudi Arabia: 100,000+ installs.', href: '/case-studies/madfu/' },
    ],
    links: [
      { label: 'Saudi Arabia is not a bigger UAE', href: '/insights/saudi-is-not-a-bigger-uae/', text: 'What changes between Dubai and Riyadh.' },
      { label: 'UAE or Saudi first?', href: '/insights/uae-or-saudi-first/', text: 'How to choose where to start.' },
      { label: 'What a distributor wants to see', href: '/insights/what-distributors-want/', text: 'Before they say yes.' },
      { label: 'Free Readiness Score', href: '/readiness-score/', text: 'How ready are you for Saudi Arabia?' },
      { label: 'What we do', href: '/what-we-do/', text: 'Five services from the first question to lasting growth.' },
    ],
    faqs: [
      { q: 'Do I need a Saudi company to start selling?', a: 'Not always. Many brands start through a distributor, a retailer or a marketplace before setting up their own entity. Your legal adviser will confirm what your category needs; we help you decide which route makes commercial sense.' },
      { q: 'Should we launch in Riyadh or Jeddah first?', a: 'It depends on your category, your customer and your partners. Riyadh is often first for premium and corporate categories, but the right answer comes from research and a live test, not habit.' },
      { q: 'Can we test the Saudi market before committing?', a: 'Yes. A 30-day live test with real Saudi shoppers shows costs, messages, prices and audiences that work before the main budget is committed.' },
      { q: 'Do you run campaigns in Arabic?', a: 'Yes. Content and campaigns for Saudi Arabia are written in Arabic first, with English where it helps.' },
      { q: 'We already sell in the UAE. How do we move into Saudi Arabia?', a: 'Keep what is proven, change what is local and test what is uncertain. We plan the move, run a focused test in Saudi Arabia and then scale what works.' },
    ],
    metaTitle: 'Saudi Market Entry & Marketing Agency for Riyadh and Jeddah | Embark',
    metaDescription: 'Enter and grow in Saudi Arabia: demand tested with real Saudi shoppers, an entry plan your board can approve, and Arabic-first marketing for Riyadh, Jeddah and the Kingdom.',
    author: 'Prashant Lodaya, Head of Growth', date: '2026-12-21',
    keywords: ['saudi market entry', 'marketing agency riyadh', 'market entry strategy saudi arabia', 'setting up business in saudi arabia'],
  },
  {
    slug: 'uae-market-entry', path: '/uae-market-entry/', track: 'business',
    label: 'UAE market entry',
    h1: 'UAE market entry strategy for brands',
    answer: 'Embark helps brands enter the UAE with a plan built on evidence. We test demand with real UAE shoppers, choose the first customer, city and channels, set prices that work after VAT and partner margins, and then run the launch from our team in Dubai. Most brands start in Dubai and add Abu Dhabi and the northern emirates once the model is proven.',
    facts: [
      'Setting up in the UAE is quick. Standing out is the hard part: new brands arrive every week.',
      'Prices must account for 5% VAT, plus marketplace, retailer or distributor margins.',
      'English often leads, but Arabic is expected. Most categories need both.',
      'Key dates: Ramadan, Eid, Dubai Shopping Festival, White Friday, back to school and summer.',
      'A 30-day live test with UAE shoppers answers most entry questions before the main budget is spent.',
    ],
    sections: [
      {
        h: 'What makes the UAE different',
        list: [
          { t: 'Many markets in one', d: 'Residents from dozens of countries, with different languages, habits and price expectations. A brand that tries to reach everyone usually reaches no one at a sensible cost.' },
          { t: 'Channel economics', d: 'Amazon.ae, Noon, quick commerce, retail and your own website each take a different cut and need different content. We model them before you commit stock.' },
          { t: 'Seasonality', d: 'Ramadan, Eid, Dubai Shopping Festival and White Friday shift demand and advertising costs sharply. Launch dates are planned around them.' },
          { t: 'Regulation and claims', d: 'Food, cosmetics, supplements and health products need the right registrations and approved claims before launch. Creative is planned around what is allowed.' },
        ],
      },
      {
        h: 'How we take a brand into the UAE',
        steps: [
          'Market readiness: is there a real opportunity for your product in the UAE, and are you ready for it? Usually a few weeks.',
          'Entry strategy: who to target first, which emirate, which channels and partners, at what price, with a forecast and budget. 3 to 4 weeks.',
          'Demand validation: 30 days of live campaigns with real UAE shoppers, pointing to a test page or marketplace listing.',
          'Launch: brand, content and campaigns in English and Arabic, and the channels the plan calls for. 8 to 12 weeks.',
          'Growth: monthly management of every channel, with a weekly revenue report.',
        ],
      },
      {
        h: 'Setting up a business in the UAE: the marketing checklist',
        p: ['Your setup adviser handles the licence, free zone or mainland choice and visas. These are the commercial questions to answer alongside them.'],
        list: [
          { t: 'The first customer', d: 'Pick one clear audience to win first, based on research rather than assumptions from your home market.' },
          { t: 'Price', d: 'Set shelf and online prices that include 5% VAT and leave room for every margin in the chain.' },
          { t: 'Channels', d: 'Decide between marketplaces, quick commerce, retail and your own store on the economics of each.' },
          { t: 'Partners', d: 'Know what a distributor or retailer will ask for: proof of demand, a marketing plan and a budget.' },
          { t: 'Language', d: 'Write for UAE shoppers in English and Arabic. Translation alone is not enough.' },
          { t: 'Next market', d: 'If Saudi Arabia is the next step, plan for it early. It is a different market, not a bigger UAE.' },
        ],
      },
    ],
    cases: [
      { title: 'DoubleTree by Hilton Fujairah', text: '50 wedding enquiries wanted in 30 days. Reached in 15.', href: '/case-studies/doubletree-hilton-fujairah/' },
      { title: 'CFI', text: 'Ratings, reviews and search treated as one job: App Store ratings up to 4.84 in five months.', href: '/case-studies/cfi/' },
    ],
    links: [
      { label: 'Entering the Gulf on evidence', href: '/insights/entering-the-gulf-on-evidence/', text: 'Why a test comes before the big spend.' },
      { label: 'UAE or Saudi first?', href: '/insights/uae-or-saudi-first/', text: 'How to choose where to start.' },
      { label: 'What a distributor wants to see', href: '/insights/what-distributors-want/', text: 'Before they say yes.' },
      { label: 'Saudi Arabia market entry', href: '/saudi-arabia/', text: 'The next step after the UAE.' },
      { label: 'Free Readiness Score', href: '/readiness-score/', text: 'How ready are you for the UAE?' },
    ],
    faqs: [
      { q: 'How long does it take to enter the UAE market?', a: 'A typical path is a few weeks for readiness, 3 to 4 weeks for the entry strategy, 30 days of live testing and 8 to 12 weeks for the launch. Company setup can run alongside.' },
      { q: 'Should we start with Amazon.ae and Noon?', a: 'Marketplaces are often the fastest way to learn, but not always the most profitable channel. We model the economics of each channel before you commit stock.' },
      { q: 'Do we need Arabic content in the UAE?', a: 'Most categories need both English and Arabic. English often leads, but Arabic is expected and builds trust with Emirati and Arab customers.' },
      { q: 'Can we test the UAE before committing?', a: 'Yes. A 30-day live test with real UAE shoppers shows which audiences, messages and prices work before the main budget is spent.' },
      { q: 'Do you help with company setup and licences?', a: 'We work alongside your setup and legal advisers. Our part is the commercial plan: who to sell to, where, through which channels and at what price.' },
    ],
    metaTitle: 'UAE Market Entry Strategy & Consultants in Dubai | Embark',
    metaDescription: 'Enter the UAE on evidence: demand tested with real UAE shoppers, an entry plan with prices, channels and partners, and a launch run from Dubai.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['uae market entry', 'market entry strategy uae', 'market entry consultants dubai', 'setting up business in uae'],
  },
  {
    slug: 'growth-marketing-agency-dubai', path: '/growth-marketing-agency-dubai/', track: 'business',
    label: 'Growth marketing agency Dubai',
    h1: 'Growth marketing agency in Dubai',
    answer: 'Embark is a growth marketing agency and consultancy in Dubai. We decide where growth will come from first, test it with real customers, then run performance marketing, content and creators against one number: revenue. Every channel is reported weekly, and budget moves to what is working.',
    facts: [
      'Based in Dubai, working across the UAE, Saudi Arabia and 15+ markets for charities.',
      'Strategy first: we agree the customer, the channel and the target before spending on media.',
      'Channels: Meta, Google, TikTok, Snapchat, marketplaces, creators and content.',
      'Embark+, our AI-powered content studio, produces on-brand content at scale.',
      'One weekly report on revenue, not a pile of channel dashboards.',
    ],
    sections: [
      {
        h: 'What a growth marketing agency should do',
        p: [
          'Most agencies sell activity: posts, ads, impressions. Growth marketing starts from the commercial target and works back to the few activities that will move it.',
          'That means choosing the customer to win first, testing offers and messages with real people before scaling spend, and cutting what does not work quickly.',
        ],
      },
      {
        h: 'How we work',
        steps: [
          'Diagnose: where revenue comes from today, where it leaks and what is holding growth back.',
          'Plan: the customer, channels, offer and budget, with a target the whole team agrees.',
          'Test: live campaigns that show which audiences, messages and prices work.',
          'Scale: more budget behind what works, less behind what does not, every week.',
          'Report: one weekly view of revenue and the decisions it needs.',
        ],
      },
      {
        h: 'Services',
        list: [
          { t: 'Performance marketing', d: 'Paid social and search across Meta, Google, TikTok and Snapchat, managed against revenue.' },
          { t: 'Content and creators', d: 'Content in English and Arabic, creator programmes and Embark+ for content at scale.' },
          { t: 'Marketplaces', d: 'Amazon.ae, Noon and quick commerce listings, ads and pricing.' },
          { t: 'Growth strategy', d: 'Market, customer and channel choices made on evidence, with our intelligence tools.' },
        ],
      },
    ],
    cases: [
      { title: 'DoubleTree by Hilton Fujairah', text: '50 wedding enquiries wanted in 30 days. Reached in 15.', href: '/case-studies/doubletree-hilton-fujairah/' },
      { title: 'Madfu', text: 'Building a customer base for a Sharia-compliant pay-later app in Saudi Arabia: 100,000+ installs.', href: '/case-studies/madfu/' },
    ],
    links: [
      { label: 'What we do', href: '/what-we-do/', text: 'Our services from the first question to lasting growth.' },
      { label: 'Why sales flatten after year one', href: '/insights/why-sales-flatten-after-year-one/', text: 'And what to do about it.' },
      { label: 'The weekly report', href: '/insights/the-weekly-report/', text: 'What a useful growth report contains.' },
      { label: 'Creators without waste', href: '/insights/creators-without-waste/', text: 'Making creator budgets pay.' },
      { label: 'UAE market entry', href: '/uae-market-entry/', text: 'For brands new to the UAE.' },
    ],
    faqs: [
      { q: 'What is the difference between a growth marketing agency and a digital marketing agency?', a: 'A digital marketing agency usually runs channels. A growth marketing agency starts from a revenue target, tests what will move it and puts budget behind what works, across every channel.' },
      { q: 'Which industries do you work with in Dubai?', a: 'Consumer brands, beauty, food, wellness, real estate, financial services, hospitality and charities.' },
      { q: 'Do you work with brands outside the UAE?', a: 'Yes. We work across the UAE and Saudi Arabia, and with charities in 15+ markets.' },
      { q: 'How do you report results?', a: 'One weekly report on revenue and the decisions it needs, with channel detail underneath.' },
    ],
    metaTitle: 'Growth Marketing Agency in Dubai | Embark Growth Partners',
    metaDescription: 'A Dubai growth marketing agency and consultancy: strategy first, tested with real customers, then performance marketing, content and creators managed against revenue.',
    author: 'Prashant Lodaya, Head of Growth', date: '2026-12-21',
    keywords: ['growth marketing agency dubai', 'growth marketing agency uae', 'performance marketing agency dubai', 'growth consultancy dubai'],
  },
  {
    slug: 'real-estate-marketing-dubai', path: '/real-estate-marketing-dubai/', track: 'business',
    label: 'Real estate marketing Dubai',
    h1: 'Real estate marketing in Dubai for developers and brokers',
    answer: 'Embark runs real estate marketing in Dubai for developers and brokers that want buyers, not just leads. We find the buyer and investor profiles most likely to purchase, write campaigns around what they need to hear, and move budget towards the lead sources that turn into sales. For Mardi Holding, this contributed to USD 10M of closed sales.',
    facts: [
      'Cost per lead is a poor measure on its own. We track leads through to sales where your systems allow.',
      'Residents, GCC investors and overseas buyers need different messages.',
      'Off-plan and overseas purchases need clear information and a consistent presence to build confidence.',
      'Mardi Holding: USD 10M closed sales and 265+ leads from GCC investors.',
    ],
    sections: [
      {
        h: 'Why property campaigns produce leads that do not buy',
        list: [
          { t: 'Optimising for cheap leads', d: 'Platforms find the cheapest form-fillers, not the people able and ready to buy.' },
          { t: 'One message for everyone', d: 'A resident upgrading and an investor in Riyadh or London ask different questions.' },
          { t: 'No link to sales', d: 'When nobody knows which sources convert, budget keeps flowing to the wrong ones.' },
        ],
      },
      {
        h: 'How we market property in Dubai',
        steps: [
          'Profile the buyers: residents, GCC investors and overseas buyers most likely to purchase this project.',
          'Build the case: messaging, content and landing pages around what each buyer needs to trust the developer and location.',
          'Test: campaigns across Meta, Google and portals to see which audiences and messages bring qualified enquiries.',
          'Follow the sales: budget moves to the sources that produce buyers, using CRM data where available.',
          'Report weekly on qualified leads, viewings and sales, not clicks.',
        ],
      },
      {
        h: 'Selling to buyers abroad',
        p: [
          'Overseas buyers spend longer researching and need proof: the developer\'s track record, the process and legal clarity. Video calls and events often replace site visits.',
          'We also work the other way, taking projects outside the UAE to Gulf investors, as we did for Mardi Holding in Batumi, Georgia.',
        ],
      },
    ],
    cases: [
      { title: 'Mardi Holding', text: 'Opening the GCC investor market for a Georgian developer: USD 10M of closed sales.', href: '/case-studies/mardi-holding/' },
      { title: 'REMAX ZAM', text: 'A consistent presence and targeted campaigns for a Dubai property agency.', href: '/case-studies/remax-zam/' },
    ],
    links: [
      { label: 'Selling property to buyers abroad', href: '/insights/selling-property-to-buyers-abroad/', text: 'What overseas buyers need before they enquire.' },
      { label: 'Real estate', href: '/industries/real-estate/', text: 'How we work with developers and brokers.' },
      { label: 'Arabic is not a translation', href: '/insights/arabic-is-not-a-translation/', text: 'Writing for Arab buyers.' },
      { label: 'Growth marketing agency Dubai', href: '/growth-marketing-agency-dubai/', text: 'Our wider growth marketing work.' },
    ],
    faqs: [
      { q: 'How do you improve lead quality for property campaigns?', a: 'By optimising towards leads that turn into viewings and sales, using CRM feedback where available, and by writing different messages for residents, GCC investors and overseas buyers.' },
      { q: 'Do you work with developers and brokers?', a: 'Yes, both. Developers usually need project launches and investor markets; brokers need a consistent presence and steady qualified enquiries.' },
      { q: 'Can you market Dubai property to overseas investors?', a: 'Yes. We plan campaigns by investor market, with content that answers the questions buyers abroad ask about the developer, process and location.' },
      { q: 'Which channels work best for real estate in Dubai?', a: 'Usually a mix of Meta, Google, property portals and video. The right mix depends on the project and buyer, so we test before scaling.' },
    ],
    metaTitle: 'Real Estate Marketing Agency in Dubai for Developers & Brokers | Embark',
    metaDescription: 'Real estate marketing in Dubai that is judged on sales: buyer and investor targeting, campaigns that build confidence and budget moved to leads that buy.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['real estate marketing dubai', 'real estate marketing agency dubai', 'property marketing dubai', 'off plan marketing dubai'],
  },
];
