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
  /* Market versions: pages in one group list each other with hreflang; xDefault is the global page. */
  market?: { group: string; lang: string; name: string; xDefault: string };
  /* Where third-party figures on the page come from. */
  sources?: { label: string; href: string }[];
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
    sources: [{ label: 'ZATCA: Value Added Tax rules (Saudi Arabia, 15%)', href: 'https://zatca.gov.sa/en/RulesRegulations/VAT' }, { label: 'UAE Federal Tax Authority: VAT (5%)', href: 'https://tax.gov.ae/en/taxes/vat.aspx' }],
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
    sources: [{ label: 'UAE Federal Tax Authority: VAT (5%)', href: 'https://tax.gov.ae/en/taxes/vat.aspx' }, { label: 'Central Bank of the UAE (dirham peg to the US dollar)', href: 'https://www.centralbank.ae/en/' }],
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
  {
    slug: 'fundraising-consultant', path: '/charity/fundraising-consultant/', track: 'charity',
    label: 'Charity fundraising consultant',
    h1: 'Charity fundraising consultant: what one does and how to choose',
    answer: 'A charity fundraising consultant helps a charity or nonprofit raise more money from the right donors, at a cost it can sustain. The best ones do more than advise: they look at your data, build the plan with your team, help deliver it and report on what it raised. Embark works this way, as an extra team alongside yours, for charities across 15+ markets.',
    facts: [
      'A good fundraising consultant starts with your numbers: income by channel, cost per donor and how donors give over time.',
      'Advice alone rarely changes results. Look for a consultant who also helps deliver and reports every week.',
      'For a global international charity, our team helped improve paid fundraising ROAS from 2x to 6x and grow a 2.1M social community.',
      'We add to your team; we do not replace it.',
      'Start with a free Charity Marketing Audit before you commit to anything.',
    ],
    sections: [
      {
        h: 'What a charity fundraising consultant does',
        list: [
          { t: 'Reviews where your income comes from', d: 'Which channels, campaigns and donor groups raise the most, what each costs, and where money is being lost.' },
          { t: 'Builds the fundraising plan', d: 'Priorities for the year, the seasonal peaks, budgets by channel and the targets each campaign should hit.' },
          { t: 'Improves donor acquisition', d: 'Paid social and search, landing pages and donation forms that bring in new donors at a cost the charity can sustain.' },
          { t: 'Grows donor value', d: 'Turning first gifts into second gifts and regular giving, through better thank-yous, reporting back and segmentation.' },
          { t: 'Sets up measurement', d: 'Clear measures agreed with finance, so the board sees return on investment and not just platform figures.' },
        ],
      },
      {
        h: 'Consultant, agency or in-house: which do you need?',
        p: [
          'A traditional consultant writes a strategy and leaves the team to deliver it. An agency delivers campaigns but may not own the wider plan. An in-house hire takes time to recruit and carries one person\'s experience.',
          'Many charities need a mix: someone senior to set direction, and a team that can step in and deliver alongside staff. That is the model we work to. We plug into your team, take on the work you do not have capacity for, and leave your people stronger.',
        ],
      },
      {
        h: 'How to choose a fundraising consultant',
        list: [
          { t: 'Charity experience', d: 'Ask for charity work at a similar scale and in similar markets, not just commercial results.' },
          { t: 'Evidence, not promises', d: 'Ask what changed for past clients, how it was measured and over what period.' },
          { t: 'Understanding of your donors', d: 'For faith-based charities, that means knowing Zakat, Sadaqah and the Ramadan and Qurbani calendar well.' },
          { t: 'How they report', d: 'Weekly or monthly, in plain language, with clear recommendations rather than dashboards alone.' },
          { t: 'Fit with your team', d: 'Will they work with your staff, share what they know and hand over cleanly?' },
          { t: 'Clear fees', d: 'A fixed fee or retainer is easier to manage than fees tied to a percentage of money raised, which many fundraising codes discourage.' },
        ],
      },
      {
        h: 'How we work with a charity',
        steps: [
          'Free Charity Marketing Audit: a review of your website, search visibility, social channels and campaigns, with practical opportunities.',
          'Growth plan: the priorities, calendar, budget and targets for the year, agreed with your leadership.',
          'Delivery alongside your team: campaigns, content, donor journeys and reporting, through the services you need.',
          'Weekly review: what raised money, what did not and what we are changing as a result.',
          'Quarterly reset: check progress against the plan and move budget to what works.',
        ],
      },
    ],
    cases: [
      { title: 'MATW Project', text: 'Working alongside MATW Project\'s team on Ramadan planning, organic social across 15+ countries, paid donor acquisition and weekly performance reviews.', href: '/charity/our-work/matw-global/' },
    ],
    links: [
      { label: 'Strategy & Growth Advisory', href: '/charity/what-we-do/strategy-growth-advisory/', text: 'Charity marketing strategy and annual planning.' },
      { label: 'Digital Marketing & Performance', href: '/charity/what-we-do/digital-marketing-performance/', text: 'Paid campaigns measured on ROI as well as ROAS.' },
      { label: 'ROI vs ROAS for charities', href: '/charity/insights/roi-vs-roas/', text: 'What charities should actually measure.' },
      { label: 'Donor value beyond the first gift', href: '/charity/insights/donor-value-beyond-first-donation/', text: 'Why the second gift matters most.' },
      { label: 'The Charity Marketing Playbook', href: '/charity/insights/charity-marketing-playbook/', text: 'Our practical guide for charity leaders.' },
      { label: 'Free Charity Marketing Audit', href: '/charity/assessment/', text: 'Find out where your charity could grow.' },
    ],
    faqs: [
      { q: 'What does a charity fundraising consultant do?', a: 'They help a charity raise more money from the right donors at a sustainable cost. That usually means reviewing income and costs by channel, building a fundraising plan, improving donor acquisition and retention, and setting up clear measurement.' },
      { q: 'How much does a fundraising consultant cost?', a: 'Fees vary with scope, from a fixed fee for a review or plan to a monthly retainer for ongoing support and delivery. Be wary of fees based on a percentage of money raised, which many fundraising codes of practice discourage.' },
      { q: 'Is a fundraising consultant worth it for a small charity?', a: 'It can be, if the work is focused. A short review and a clear plan for one or two channels often pays for itself. Start with a free audit to see where the opportunity is before you commit to more.' },
      { q: 'Do you work with Islamic charities?', a: 'Yes. Much of our charity experience is with an international Islamic charity, so we know Zakat, Sadaqah, Qurbani and the Ramadan calendar well. We also work with charities more broadly.' },
      { q: 'Which countries do you work in?', a: 'We have supported charity fundraising across 15+ markets, including the UK, US, Canada, Australia and the Gulf, from our base in Dubai.' },
    ],
    metaTitle: 'Charity Fundraising Consultant: What One Does and How to Choose | Embark',
    metaDescription: 'What a charity fundraising consultant does, how to choose one and how Embark works alongside your team to raise more from the right donors. Free audit.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['fundraising consultant', 'charity fundraising consultant', 'nonprofit fundraising consultant', 'fundraising consultancy'],
  },
  {
    slug: 'ramadan-fundraising-ideas', path: '/charity/ramadan-fundraising-ideas/', track: 'charity',
    label: 'Ramadan fundraising ideas',
    h1: 'Ramadan fundraising ideas for charities: 15 that work',
    answer: 'The best Ramadan fundraising ideas give donors an easy way to give every day, a clear reason to give more in the last ten nights, and an honest report on what their money did. For Ramadan 2027, expected to begin around 8 February subject to moon sighting, charities should be planning now: warm donors up in Rajab and Sha\'ban, run the month, then carry donors on to Eid and Qurbani.',
    facts: [
      'Ramadan 2027 is expected to begin around 8 February, with the last ten nights from about 27 February and Eid al-Fitr on 9 or 10 March (subject to moon sighting).',
      'Daily giving, last-ten-nights appeals, Zakat help and Zakat al-Fitr are the four pillars of most Ramadan campaigns.',
      'Many donors decide where to give before Ramadan starts, so preparation in January matters as much as the month itself.',
      'The biggest missed opportunity is after Eid: thanking, reporting back and inviting Ramadan donors to give again.',
    ],
    sections: [
      {
        h: 'Before Ramadan: ideas to start now',
        list: [
          { t: '1. A Ramadan sign-up list', d: 'Invite supporters to register for Ramadan updates in January. People who sign up early give more readily when the month starts.' },
          { t: '2. A Zakat calculator and explainer', d: 'Many donors pay Zakat in Ramadan and want help working it out. A simple calculator, with clear answers to common questions, builds trust and brings in search traffic.' },
          { t: '3. Schedule your giving in advance', d: 'Let donors set up their Ramadan giving once, split across all 30 nights or the last ten, so they never miss a night.' },
          { t: '4. Brief ambassadors and partners early', d: 'Give scholars, influencers, mosques and community partners their content and dates before Ramadan, not during it.' },
        ],
      },
      {
        h: 'During Ramadan: daily and community ideas',
        list: [
          { t: '5. Daily giving', d: 'A small amount every day of Ramadan, with a short daily message about where it goes.' },
          { t: '6. Feed a fasting person (iftar)', d: 'A clear, concrete gift: the cost of an iftar meal or a food pack for a family for the month.' },
          { t: '7. A daily content series', d: 'One short story, reflection or update each day, so supporters have a reason to come back.' },
          { t: '8. Matched giving days', d: 'A major donor or business matches gifts on a set day, which gives everyone a reason to act now.' },
          { t: '9. Community iftars and events', d: 'Local iftars, mosque collections and online events that bring supporters together and invite them to give.' },
          { t: '10. Business and workplace giving', d: 'Invite Muslim-owned businesses and employee groups to fundraise or match staff donations.' },
        ],
      },
      {
        h: 'The last ten nights and Eid',
        list: [
          { t: '11. Last ten nights appeal', d: 'The most generous period of the month. A clear, separate campaign for these nights, often with automated giving across all ten.' },
          { t: '12. Laylat al-Qadr', d: 'Remind donors of the significance of the odd nights, carefully and accurately, and make it easy to give on each one.' },
          { t: '13. Zakat al-Fitr reminders', d: 'Clear amounts and deadlines so it is paid before the Eid prayer, with confirmation that it reaches families in time.' },
          { t: '14. An Eid thank you', d: 'Thank every donor within days, and show what their giving made possible.' },
          { t: '15. Carry donors on to Qurbani', d: 'Eid al-Adha follows about ten weeks later. Invite Ramadan donors to give again, or to start regular giving, while their connection is strongest.' },
        ],
      },
      {
        h: 'A simple Ramadan fundraising timeline',
        steps: [
          'December and January: plan the campaign, set targets, build donation pages, the Zakat calculator and sign-up list.',
          'Late January: brief ambassadors and partners, warm up donors and open scheduled giving.',
          'Ramadan, first twenty days: daily giving, daily content, iftar and food appeals, matched days.',
          'Last ten nights: a dedicated appeal, Laylat al-Qadr reminders and Zakat al-Fitr.',
          'Eid and Shawwal: thank donors, report back and invite regular giving.',
          'Before Dhul Hijjah: move straight into Qurbani, using what Ramadan taught you about each donor.',
        ],
      },
      {
        h: 'Getting the tone right',
        p: [
          'Ramadan giving is an act of faith, not a sale. Use terms such as Zakat, Sadaqah and Sadaqah Jariyah accurately, have religious content checked by people who understand it, and be transparent about where Zakat goes.',
          'Stories about the people your charity serves should be true, respectful and used with consent. Donors trust charities that report back honestly, and that trust is what brings them back next Ramadan.',
        ],
      },
    ],
    cases: [
      { title: 'MATW Project', text: 'We wrote MATW Project\'s Ramadan campaign briefs from 2024 onwards and helped roll out Ramadan campaigns across 15+ countries.', href: '/charity/our-work/matw-global/' },
    ],
    links: [
      { label: 'Ramadan 2027', href: '/charity/ramadan-2027/', text: 'How we help charities plan Ramadan 2027.' },
      { label: 'Ramadan starts before Ramadan', href: '/charity/insights/ramadan-starts-before-ramadan/', text: 'Why preparation decides the result.' },
      { label: 'Keeping Ramadan donors after Eid', href: '/charity/insights/ramadan-donor-retention-after-eid/', text: 'Turning one gift into a relationship.' },
      { label: 'How donors search for Zakat and Sadaqah', href: '/charity/insights/zakat-sadaqah-ramadan-search/', text: 'Being found when donors are looking.' },
      { label: 'The Other 48 Weeks', href: '/charity/insights/the-other-48-weeks/', text: 'Our playbook for giving beyond Ramadan.' },
      { label: 'Free Charity Marketing Audit', href: '/charity/assessment/', text: 'Find out where your charity could grow before Ramadan.' },
    ],
    faqs: [
      { q: 'When is Ramadan 2027?', a: 'Ramadan 2027 is expected to begin around 8 February 2027, with Eid al-Fitr on 9 or 10 March. Exact dates depend on moon sighting and can differ by a day between countries.' },
      { q: 'When should a charity start planning its Ramadan campaign?', a: 'Three to four months before. Many donors decide where to give before Ramadan begins, so plans, donation pages, partners and content should be ready by January.' },
      { q: 'What are good Ramadan fundraising ideas for a small charity?', a: 'Keep it focused: a daily giving option, a clear last-ten-nights appeal, a Zakat explainer and a personal thank you after Eid. Doing a few things well beats running many small campaigns.' },
      { q: 'How do charities raise more in the last ten nights?', a: 'Make it easy to give every night with scheduled or automated giving, run a separate appeal for those nights, and remind donors about Laylat al-Qadr accurately and respectfully.' },
      { q: 'How do we keep Ramadan donors giving after Eid?', a: 'Thank them quickly, show what their gift achieved, and invite them to a next step such as Qurbani or a small monthly gift while Ramadan is still fresh.' },
    ],
    metaTitle: 'Ramadan Fundraising Ideas for Charities: 15 That Work (2027) | Embark',
    metaDescription: '15 Ramadan fundraising ideas for charities, from daily giving and Zakat help to the last ten nights and Eid, with a timeline for Ramadan 2027.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['ramadan fundraising ideas', 'ramadan appeal', 'ramadan campaign for charities', 'ramadan 2027 fundraising'],
  },
  {
    slug: 'donor-acquisition', path: '/charity/donor-acquisition/', track: 'charity',
    label: 'Donor acquisition for charities',
    h1: 'Donor acquisition for charities: how to find new donors at a cost you can sustain',
    answer: 'Donor acquisition is how a charity finds and secures new donors. Online, it usually means paid social and search, a fast donation page and a plan for the second gift. Good acquisition is judged on cost per new donor and what those donors give over time, not on the first gift or platform ROAS alone.',
    facts: [
      'Measure cost per new donor and second gift rate, not just return on ad spend.',
      'Search on Zakat, Qurbani and cause terms is often the most efficient acquisition an Islamic charity has.',
      'A slow or confusing donation page wastes more budget than weak ads.',
      'For a global international charity, our team helped improve paid fundraising ROAS from 2x to 6x.',
      'Acquisition only pays if the charity has a plan to welcome, thank and keep new donors.',
    ],
    sections: [
      {
        h: 'The main donor acquisition channels',
        list: [
          { t: 'Paid search', d: 'Donors searching for a cause, a Zakat calculator or a Qurbani price have already told you what they want. Bid on the need, not only your own name.' },
          { t: 'Paid social', d: 'Meta, TikTok, Snapchat and YouTube reach people before they search. Strong stories and many creative versions matter more than clever targeting.' },
          { t: 'Organic search and AI search', d: 'Clear pages that answer donor questions bring in new donors at no media cost, and are what AI answers quote.' },
          { t: 'Ambassadors and creators', d: 'Trusted voices reach communities that ads struggle to. Brief them well and track what each one raises.' },
          { t: 'Partners and events', d: 'Mosques, community groups, businesses and events introduce your charity to people who already care about the cause.' },
        ],
      },
      {
        h: 'Measure what matters',
        p: [
          'Ad platforms report ROAS: the donations they credit to an ad, divided by its cost. It is useful for comparing ads, but it misses the cost of staff, fees and agency work, and it ignores what a donor gives after the first gift.',
          'Agree a small set of measures with finance before you spend: cost per new donor, average first gift, second gift rate within 90 days and value over 12 months. Those show whether acquisition is building the charity or just buying one-off gifts.',
        ],
      },
      {
        h: 'A donor acquisition plan in six steps',
        steps: [
          'Check the basics: tracking, a fast mobile donation page and clear Zakat and Gift Aid information where it applies.',
          'Pick two or three channels based on where your donors already are, and set a cost per new donor you can afford.',
          'Build creative in many versions: different stories, formats, languages and calls to action.',
          'Test weekly and move budget to what brings in donors at the target cost.',
          'Welcome every new donor within days, with a thank you and a clear picture of what their gift does.',
          'Ask for the second gift at the right moment, such as the next seasonal appeal or a small monthly gift.',
        ],
      },
      {
        h: 'Common mistakes',
        list: [
          { t: 'Only advertising in Ramadan', d: 'Costs are highest when every charity is competing. Acquiring donors in quieter months is often cheaper.' },
          { t: 'Judging on the first gift', d: 'A donor who gives a small amount and then gives monthly is worth far more than one large gift.' },
          { t: 'Too few creative versions', d: 'Ads tire quickly. Without fresh versions, costs rise week after week.' },
          { t: 'No welcome journey', d: 'New donors who hear nothing until the next appeal rarely give again.' },
        ],
      },
    ],
    cases: [
      { title: 'MATW Project', text: 'Paid donor acquisition, organic social across 15+ countries and weekly performance reviews, alongside MATW Project\'s own team.', href: '/charity/our-work/matw-global/' },
    ],
    links: [
      { label: 'Digital Marketing & Performance', href: '/charity/what-we-do/digital-marketing-performance/', text: 'Paid campaigns measured on ROI as well as ROAS.' },
      { label: 'ROI vs ROAS for charities', href: '/charity/insights/roi-vs-roas/', text: 'What charities should actually measure.' },
      { label: 'Why charity ad costs keep rising', href: '/charity/insights/why-charity-ad-costs-keep-rising/', text: 'And what to do about it.' },
      { label: 'Donor value beyond the first gift', href: '/charity/insights/donor-value-beyond-first-donation/', text: 'Why the second gift matters most.' },
      { label: 'Charity fundraising consultant', href: '/charity/fundraising-consultant/', text: 'What one does and how to choose.' },
      { label: 'Free Charity Marketing Audit', href: '/charity/assessment/', text: 'Find out where your charity could grow.' },
    ],
    faqs: [
      { q: 'What is donor acquisition?', a: 'It is how a charity finds and secures new donors, through channels such as paid search and social, organic search, ambassadors, partners and events.' },
      { q: 'What is a good cost per new donor?', a: 'It depends on your average gift and how many donors give again. Work out what a donor is worth over 12 months, then set a cost per new donor that leaves a healthy return.' },
      { q: 'Which channel is best for acquiring new donors?', a: 'Search usually converts best because donors are already looking. Paid social reaches more new people. Most charities need both, plus a strong donation page.' },
      { q: 'How do Islamic charities acquire donors without religious targeting?', a: 'Through what donors do: searching for Zakat, Qurbani and Fidya, watching relevant content and engaging with trusted voices. Ad platforms do not allow targeting by religion, and charities should not try to infer it.' },
      { q: 'How quickly should we ask a new donor to give again?', a: 'Thank them first and show what their gift did. The second ask usually works best at the next natural moment, such as a seasonal appeal, or as an invitation to give monthly.' },
    ],
    metaTitle: 'Donor Acquisition for Charities: Find New Donors at a Sustainable Cost | Embark',
    metaDescription: 'How charities find new donors through search, social, ambassadors and partners, what to measure beyond ROAS, and a six-step donor acquisition plan.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['donor acquisition', 'charity donor acquisition', 'nonprofit donor acquisition', 'how to get new donors'],
  },
  {
    slug: 'qurbani-campaign', path: '/charity/qurbani-campaign/', track: 'charity',
    label: 'Qurbani campaign planning for charities',
    h1: 'Qurbani campaign planning for charities (Qurbani 2027)',
    answer: 'A strong Qurbani campaign gives donors a clear price, a named country, a delivery promise and proof afterwards. For Qurbani 2027, with Eid al-Adha expected around 16 or 17 May subject to moon sighting, charities should have prices, pages and messages ready before Ramadan ends, then invite Ramadan donors straight into Qurbani.',
    facts: [
      'Dhul Hijjah 2027 is expected to begin around 7 May, with the Day of Arafah on 15 or 16 May and Eid al-Adha on 16 or 17 May (subject to moon sighting).',
      'Donors search for Qurbani prices by country, so clear, up-to-date price pages matter.',
      'Ramadan donors are the most likely Qurbani donors. Eid al-Adha falls about ten weeks after Eid al-Fitr.',
      'Proof of delivery, such as photos, reports and distribution updates, is what brings Qurbani donors back next year.',
    ],
    sections: [
      {
        h: 'What donors look for in a Qurbani appeal',
        list: [
          { t: 'A clear price', d: 'The cost of a share or a whole animal, by country, shown upfront.' },
          { t: 'Where it goes', d: 'Named countries and communities, and why they need it this year.' },
          { t: 'A delivery promise', d: 'That the sacrifice takes place in the right days and the meat reaches families.' },
          { t: 'Easy giving for the family', d: 'Several Qurbanis in one checkout, with names for each person.' },
          { t: 'Proof afterwards', d: 'Updates, photos and a short report once distribution is complete.' },
        ],
      },
      {
        h: 'Qurbani campaign timeline for 2027',
        steps: [
          'During Ramadan: set prices by country, build Qurbani pages and plan the creative.',
          'Eid al-Fitr to April: thank Ramadan donors, report back and give them early notice of Qurbani.',
          'Late April: open Qurbani orders, start search and social campaigns, brief ambassadors and partners.',
          'First ten days of Dhul Hijjah (from about 7 May): the main appeal, with daily reminders and Day of Arafah messages.',
          'Eid al-Adha and the days after: final orders where allowed, Eid thanks and live updates from the field.',
          'June: send every donor a delivery report and invite them to the next step, such as regular giving.',
        ],
      },
      {
        h: 'Ideas that lift Qurbani giving',
        list: [
          { t: 'Pre-order before Dhul Hijjah', d: 'Let committed donors order early, which spreads the workload and secures income.' },
          { t: 'Family Qurbani', d: 'Make it simple to give for each family member in one go.' },
          { t: 'Ten days of good deeds', d: 'Daily giving across the first ten days of Dhul Hijjah, alongside the Qurbani ask.' },
          { t: 'Search pages that answer questions', d: 'Pages for Qurbani prices, rules and timing answer what donors search for and what AI answers quote.' },
          { t: 'Honest reporting', d: 'Show when and where animals were sacrificed and how meat was shared. Transparency is the strongest message for next year.' },
        ],
      },
      {
        h: 'Getting it right',
        p: [
          'Qurbani is a religious act with clear rules on timing and eligibility. Have your content checked by people who understand it, state clearly when orders close, and never promise what your field teams cannot deliver.',
          'Use images of animals and distribution with care and respect, and tell the stories of the families you serve with their consent.',
        ],
      },
    ],
    cases: [
      { title: 'MATW Project', text: 'Supporting MATW Project\'s seasonal campaigns, including Ramadan and Qurbani planning, across 15+ countries.', href: '/charity/our-work/matw-global/' },
    ],
    links: [
      { label: 'Ramadan fundraising ideas', href: '/charity/ramadan-fundraising-ideas/', text: '15 ideas and a Ramadan 2027 timeline.' },
      { label: 'Keeping Ramadan donors after Eid', href: '/charity/insights/ramadan-donor-retention-after-eid/', text: 'Turning Ramadan donors into Qurbani donors.' },
      { label: 'The Other 48 Weeks', href: '/charity/insights/the-other-48-weeks/', text: 'Our playbook for giving beyond Ramadan.' },
      { label: 'Year-round charity marketing calendar', href: '/charity/insights/year-round-charity-marketing-calendar/', text: 'Every giving moment in the year.' },
      { label: 'Donor acquisition for charities', href: '/charity/donor-acquisition/', text: 'Finding new donors at a sustainable cost.' },
      { label: 'Free Charity Marketing Audit', href: '/charity/assessment/', text: 'Find out where your charity could grow.' },
    ],
    faqs: [
      { q: 'When is Qurbani 2027?', a: 'Eid al-Adha 2027 is expected on 16 or 17 May, with the first ten days of Dhul Hijjah from about 7 May. Qurbani takes place on Eid al-Adha and the days that follow. Exact dates depend on moon sighting.' },
      { q: 'When should a charity open Qurbani orders?', a: 'Many charities open orders in late April, after thanking Ramadan donors, and run the main appeal in the first ten days of Dhul Hijjah.' },
      { q: 'How should a charity show Qurbani prices?', a: 'Clearly and by country, with what each price includes. Keep prices up to date, because donors compare them across charities.' },
      { q: 'How do we turn Ramadan donors into Qurbani donors?', a: 'Thank them quickly after Eid al-Fitr, show what their Ramadan gift achieved, then give them early notice of Qurbani with a simple way to order.' },
      { q: 'What should a Qurbani delivery report include?', a: 'Where and when the sacrifice took place, how many families received meat, and photos or short updates from the field, shared with care and consent.' },
    ],
    metaTitle: 'Qurbani Campaign Planning for Charities: Qurbani 2027 Guide | Embark',
    metaDescription: 'How charities plan a Qurbani 2027 campaign: dates, timeline, pricing pages, ideas that lift giving and how to turn Ramadan donors into Qurbani donors.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['qurbani campaign', 'qurbani 2027', 'qurbani fundraising', 'qurbani appeal charity'],
  },
  {
    slug: 'business-consultant-dubai', path: '/business-consultant-dubai/', track: 'business',
    label: 'Business growth consultant in Dubai',
    h1: 'Business growth consultant in Dubai',
    answer: 'Embark is a growth consultancy in Dubai. We help brands decide whether to enter the UAE or Saudi Arabia, build the plan their board can approve, then run the launch and marketing and report on revenue every week. Unlike a setup firm, we work on the commercial side: customers, price, channels, budget and payback.',
    facts: [
      'Setup firms handle licences and visas. A growth consultant answers whether anyone will buy, and how to win them.',
      'Our work runs in five stages: market readiness, entry strategy, demand validation, launch and growth.',
      'The team that writes the plan runs it, and reports on revenue every week.',
      'Clients include YA-MAN, Madfu, DoubleTree by Hilton, Mardi Holding and CFI.',
      'Start with the free Readiness Score to see how ready you are.',
    ],
    sections: [
      {
        h: 'What a business growth consultant in Dubai does',
        list: [
          { t: 'Tests the opportunity', d: 'Sizes the category, checks your readiness and gives a clear go, adapt or wait recommendation before you commit budget.' },
          { t: 'Builds the entry plan', d: 'Target customers, price, positioning, first channel, first-year budget and a forecast your board can sign off.' },
          { t: 'Proves demand', d: 'Runs live campaigns with real UAE or Saudi shoppers, so you know what a customer costs here before the big spend.' },
          { t: 'Launches and runs growth', d: 'Storefronts, Arabic and English content, campaigns and CRM, then monthly management with a weekly revenue report.' },
        ],
      },
      {
        h: 'Business setup consultant or growth consultant?',
        p: [
          'Business setup consultants in Dubai handle the trade licence, free zone or mainland choice, visas and bank accounts. That work is essential, but a licence only tells you that you may sell here. It does not tell you whether anyone will buy.',
          'A growth consultant works on the commercial plan between setup and sales: who the customer is, what to charge, which channel comes first and what it will cost. We work alongside your setup, legal and distribution partners and keep everyone on the same timeline.',
        ],
      },
      {
        h: 'How to choose a consultant in Dubai',
        list: [
          { t: 'Evidence from this market', d: 'Ask for results in the UAE and Saudi Arabia, not borrowed benchmarks from elsewhere.' },
          { t: 'Strategy and delivery', d: 'A plan is only as good as its execution. Check whether the consultant can also run the launch.' },
          { t: 'Arabic and English', d: 'Content, research and customer insight should work in both languages.' },
          { t: 'Commercial reporting', d: 'Revenue, cost per customer and payback, reported weekly, not just clicks and impressions.' },
          { t: 'Clear stages', d: 'Fixed scopes and decision points, so you can stop or change course when the evidence says so.' },
        ],
      },
    ],
    cases: [
      { title: 'Mardi Holding', text: 'Opening a new GCC investor market for a Georgian developer: USD 10M in closed sales.', href: '/case-studies/mardi-holding/' },
      { title: 'Madfu', text: 'Building a customer base for a Sharia-compliant pay-later app in Saudi Arabia: 100,000+ installs.', href: '/case-studies/madfu/' },
    ],
    links: [
      { label: 'What we do', href: '/what-we-do/', text: 'Five services from the first question to lasting growth.' },
      { label: 'UAE market entry', href: '/uae-market-entry/', text: 'How we take brands into the UAE.' },
      { label: 'Growth marketing agency in Dubai', href: '/growth-marketing-agency-dubai/', text: 'Marketing judged on revenue.' },
      { label: 'What an entry plan should answer', href: '/insights/what-an-entry-plan-should-answer/', text: 'The questions your board will ask.' },
      { label: 'Free Readiness Score', href: '/readiness-score/', text: 'How ready are you for the UAE or Saudi Arabia?' },
    ],
    faqs: [
      { q: 'What does a business consultant in Dubai do?', a: 'It depends on the type. Setup consultants handle licences, visas and company formation. Growth consultants like Embark help you decide whether and how to enter the market, then launch and grow sales.' },
      { q: 'Do you help with business setup in Dubai?', a: 'We do not issue licences or visas. We work on the commercial plan and the launch, alongside your setup and legal partners, and can recommend partners where you need them.' },
      { q: 'How long does a market entry plan take?', a: 'A readiness review usually takes a few weeks. A full entry strategy takes 3 to 4 weeks, and a live demand test runs for 30 days.' },
      { q: 'Do you work with businesses outside the UAE?', a: 'Yes. Many clients are brands from Europe, Asia and elsewhere entering the UAE or Saudi Arabia, and UAE businesses expanding into Saudi Arabia.' },
      { q: 'Which industries do you work in?', a: 'Mainly consumer brands, such as beauty, food and wellness, and experience sectors such as real estate, financial services, hospitality and charities.' },
    ],
    metaTitle: 'Business Growth Consultant in Dubai: Market Entry to Revenue | Embark',
    metaDescription: 'Embark is a business growth consultant in Dubai: market readiness, entry strategy, demand testing, launch and growth for the UAE and Saudi Arabia.',
    author: 'Prashant Lodaya, Head of Growth', date: '2026-12-21',
    keywords: ['business consultant dubai', 'business consultancy dubai', 'growth consultant dubai', 'management consultant dubai'],
  },
  {
    slug: 'go-to-market-strategy', path: '/go-to-market-strategy/', track: 'business',
    label: 'Go-to-market strategy for the UAE and Saudi Arabia',
    h1: 'Go-to-market strategy for the UAE and Saudi Arabia',
    answer: 'A go-to-market strategy sets out who you will sell to, what you will charge, what you will say, which channel comes first, and what it will cost before it pays back. For the UAE and Saudi Arabia, it should be built on evidence from the market itself, in Arabic and English, and tested with real shoppers before the main budget is spent.',
    facts: [
      'A good go-to-market strategy answers six questions: demand, customer, competition, price and message, first channel, and budget and payback.',
      'The UAE and Saudi Arabia need different plans. Saudi Arabia is not a bigger UAE.',
      'A 30-day live test with real shoppers turns a forecast into evidence.',
      'Our entry strategy work takes 3 to 4 weeks and ends with a plan your board can sign off.',
    ],
    sections: [
      {
        h: 'The six questions a go-to-market strategy must answer',
        steps: [
          'Is there demand, and how much? Category size, search demand, marketplace performance and shopper conversation.',
          'Who will buy? Two or three clear customer profiles and the moments that make them buy.',
          'How do we beat who is already here? Competitors on price, positioning, channels, advertising and reviews.',
          'What do we charge, and what do we say? A price range, positioning and key messages in English and Arabic.',
          'Which channel first? Your own site, marketplaces, delivery apps or retail through a distributor, with the economics of each.',
          'What will it cost, and when does it pay back? A first-year budget by channel and a forecast with three scenarios.',
        ],
      },
      {
        h: 'What changes in the Gulf',
        list: [
          { t: 'Two languages', d: 'Arabic and English content need to be written for each audience, not translated.' },
          { t: 'Two different markets', d: 'The UAE is mixed and international; Saudi Arabia is largely Saudi and Arabic-first. Most brands need a plan for each.' },
          { t: 'Marketplaces matter', d: 'Amazon and Noon often shape price and discovery, even for brands that sell through their own site.' },
          { t: 'Claims and approvals', d: 'Food, beauty, supplements and health products need the right registrations and claims before launch.' },
          { t: 'The calendar', d: 'Ramadan, Eid, Dubai Shopping Festival and White Friday shift demand and advertising costs sharply.' },
        ],
      },
      {
        h: 'From strategy to launch',
        p: [
          'A strategy is only useful if someone runs it. Ours ends with a 90-day plan with owners and dates, a forecast you can update and recommended local partners where you need them.',
          'Most clients then test demand with a 30-day live campaign before committing stock, a distributor or a large media budget. The team that wrote the plan runs the launch, so nothing is lost in the hand-off.',
        ],
      },
    ],
    cases: [
      { title: 'YA-MAN', text: 'Bringing a Japanese beauty technology brand to Saudi shoppers who had not heard of it.', href: '/case-studies/ya-man/' },
      { title: 'Madfu', text: 'Building a customer base for a Sharia-compliant pay-later app in Saudi Arabia: 100,000+ installs.', href: '/case-studies/madfu/' },
    ],
    links: [
      { label: 'What an entry plan should answer', href: '/insights/what-an-entry-plan-should-answer/', text: 'The questions your board will ask.' },
      { label: 'Choosing your first channel', href: '/insights/choosing-your-first-channel/', text: 'Own site, marketplace or retail.' },
      { label: 'Your year-one budget', href: '/insights/year-one-budget/', text: 'What to spend, and where.' },
      { label: 'Saudi Arabia is not a bigger UAE', href: '/insights/saudi-is-not-a-bigger-uae/', text: 'What changes between Dubai and Riyadh.' },
      { label: 'UAE market entry', href: '/uae-market-entry/', text: 'How we take brands into the UAE.' },
      { label: 'Free Readiness Score', href: '/readiness-score/', text: 'How ready are you?' },
    ],
    faqs: [
      { q: 'What is a go-to-market strategy?', a: 'A plan for how a product reaches and wins customers in a market: who to target, price, positioning, channels, budget and the forecast that shows when it pays back.' },
      { q: 'How long does it take to build a go-to-market strategy?', a: 'Our entry strategy takes 3 to 4 weeks, after a readiness review of a few weeks if you need one.' },
      { q: 'Should we enter the UAE or Saudi Arabia first?', a: 'It depends on your product, price and partners. The UAE is often a faster test; Saudi Arabia is a larger market that needs its own plan. We help you decide on evidence.' },
      { q: 'Do we need a distributor?', a: 'Not always. Many brands start with their own site or marketplaces. A distributor makes sense for retail, and they will want to see proof of demand and a marketing plan first.' },
      { q: 'What do we get at the end?', a: 'A strategy your board can sign off, a working forecast, a 90-day plan with owners and dates, and recommended local partners.' },
    ],
    metaTitle: 'Go-to-Market Strategy for the UAE and Saudi Arabia | Embark',
    metaDescription: 'A go-to-market strategy for the UAE and Saudi Arabia built on market evidence: customers, price, channels, budget and payback, ready for your board.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['go to market strategy', 'go-to-market strategy uae', 'gtm strategy', 'go to market strategy saudi arabia'],
  },
  {
    slug: 'amazon-noon-marketing-uae', path: '/amazon-noon-marketing-uae/', track: 'business',
    label: 'Selling on Amazon and Noon in the UAE and Saudi Arabia',
    h1: 'Selling on Amazon and Noon in the UAE and Saudi Arabia',
    answer: 'Amazon and Noon are often the fastest way for a brand to reach shoppers in the UAE and Saudi Arabia, and they show quickly whether a product will sell. Success depends on listings written in Arabic and English, a price that still works after fees and VAT, reviews, and advertising managed alongside your other channels.',
    sources: [{ label: 'UAE Federal Tax Authority: VAT (5%)', href: 'https://tax.gov.ae/en/taxes/vat.aspx' }, { label: 'ZATCA: Value Added Tax rules (Saudi Arabia, 15%)', href: 'https://zatca.gov.sa/en/RulesRegulations/VAT' }],
    facts: [
      'Amazon.ae, Amazon.sa and Noon are the main general marketplaces in the UAE and Saudi Arabia.',
      'Marketplace data, such as search, reviews and best sellers, is one of the fastest ways to read a category.',
      'Prices must work after marketplace fees and VAT: 5% in the UAE, 15% in Saudi Arabia.',
      'Listings need Arabic and English content written for shoppers, not translated.',
    ],
    sections: [
      {
        h: 'Why start on Amazon or Noon',
        list: [
          { t: 'Speed', d: 'A marketplace listing can be live much faster than a full retail or distributor launch.' },
          { t: 'Evidence', d: 'Real sales, reviews and search data tell you whether the product, price and message work here.' },
          { t: 'Trust', d: 'Many shoppers already trust the marketplace for delivery and returns, which lowers the barrier for a new brand.' },
          { t: 'Proof for partners', d: 'Marketplace sales give distributors and retailers the evidence of demand they ask for.' },
        ],
      },
      {
        h: 'What makes a brand succeed on Amazon and Noon',
        steps: [
          'Check the category: what sells, at what price, with what reviews, and where the gaps are.',
          'Set a price that works after fees, fulfilment, advertising and VAT.',
          'Write listings in Arabic and English, with images and claims that meet the rules for your category.',
          'Build reviews early, and answer questions and complaints quickly.',
          'Run sponsored ads on the marketplace and drive traffic from social and search, measured as one plan.',
          'Plan for the peaks: Ramadan, Eid, Yellow Friday, White Friday and the Dubai Shopping Festival.',
        ],
      },
      {
        h: 'Marketplace, own store or both?',
        p: [
          'Marketplaces bring reach and trust but take fees and limit your relationship with the customer. Your own store keeps the customer data and margin but needs more traffic. Many brands use marketplaces to prove demand and learn, then build their own store and CRM to win repeat orders.',
          'We help you decide which channel comes first, based on the economics of each, and run them as one plan with a weekly revenue report.',
        ],
      },
    ],
    cases: [
      { title: 'YA-MAN', text: 'Bringing a Japanese beauty technology brand to Saudi shoppers, with campaigns and landing pages that explain the products.', href: '/case-studies/ya-man/' },
    ],
    links: [
      { label: 'What marketplaces tell you', href: '/insights/what-marketplaces-tell-you/', text: 'Reading a category from marketplace data.' },
      { label: 'Choosing your first channel', href: '/insights/choosing-your-first-channel/', text: 'Own site, marketplace or retail.' },
      { label: 'Pricing from the shelf', href: '/insights/pricing-from-the-shelf/', text: 'Setting a price that works here.' },
      { label: 'UAE market entry', href: '/uae-market-entry/', text: 'How we take brands into the UAE.' },
      { label: 'Saudi Arabia market entry', href: '/saudi-arabia/', text: 'Plans built for Saudi shoppers.' },
    ],
    faqs: [
      { q: 'Should we sell on Amazon or Noon in the UAE?', a: 'Many brands use both. Compare where your category sells best, the fees and the advertising options, and start where the evidence is strongest.' },
      { q: 'Can a foreign brand sell on Amazon.ae or Noon?', a: 'Usually yes, often through a local seller, importer or fulfilment partner. Registration and product rules vary by category, so check them early.' },
      { q: 'How do we price products for UAE and Saudi marketplaces?', a: 'Start from competitor shelf prices, then work back through VAT, marketplace fees, fulfilment and advertising to check the margin still works.' },
      { q: 'Do we need Arabic listings?', a: 'Yes, especially in Saudi Arabia. Arabic listings written for shoppers improve search visibility and conversion.' },
      { q: 'Do you manage marketplace advertising?', a: 'We plan and manage marketplace advertising as part of the overall channel mix, alongside social, search and CRM, with a weekly revenue report.' },
    ],
    metaTitle: 'Selling on Amazon and Noon in the UAE and Saudi Arabia | Embark',
    metaDescription: 'How brands launch and grow on Amazon.ae, Amazon.sa and Noon: category checks, pricing after fees and VAT, Arabic listings, reviews and advertising.',
    author: 'Prashant Lodaya, Head of Growth', date: '2026-12-21',
    keywords: ['amazon marketing uae', 'noon marketing', 'sell on noon uae', 'amazon agency dubai', 'marketplace marketing uae'],
  },
  {
    slug: 'gcc-market-research', path: '/gcc-market-research/', track: 'business',
    label: 'GCC market research',
    h1: 'GCC market research for brands entering the UAE and Saudi Arabia',
    answer: 'GCC market research tells a brand whether there is a real market for its product in the UAE or Saudi Arabia, who will buy, at what price, and against whom. Embark combines category sizing, search and marketplace data, shopper conversation in Arabic and English, and live tests with real shoppers, and ends with a clear go, adapt or wait recommendation.',
    facts: [
      'Desk research alone is not enough: real shopper behaviour in the market is the strongest evidence.',
      'Research should cover the UAE and Saudi Arabia separately; the customers and channels differ.',
      'A readiness review usually takes a few weeks and ends with a go, adapt or wait recommendation.',
      'A 30-day live test shows what a customer actually costs here.',
    ],
    sections: [
      {
        h: 'What GCC market research should cover',
        list: [
          { t: 'Category size and growth', d: 'How big the category is, how fast it is moving and which segments are growing.' },
          { t: 'Search and marketplace demand', d: 'What people search for, and what sells on Amazon and Noon, at what price, with what reviews.' },
          { t: 'Shopper conversation', d: 'What UAE and Saudi shoppers say about the category online, in Arabic and English.' },
          { t: 'Competitors', d: 'Who is already here, on price, positioning, channels, advertising and reviews.' },
          { t: 'Rules and claims', d: 'Registrations and limits on claims that apply to your category, so they shape the plan from the start.' },
          { t: 'Your readiness', d: 'Product fit, price, channels, budget and team, measured against what this market will ask of you.' },
        ],
      },
      {
        h: 'From research to evidence',
        steps: [
          'Market readiness: size the opportunity and check your readiness. A few weeks.',
          'Recommendation: go, adapt or wait, with the decisions to make before any serious spend.',
          'Entry strategy, if the answer is go: customers, price, channels, budget and forecast. 3 to 4 weeks.',
          'Demand validation: 30 days of live campaigns with real shoppers, to confirm the plan before the main budget.',
        ],
      },
      {
        h: 'Why our research is different',
        p: [
          'We are not a research agency that hands over a report and leaves. We run campaigns in the UAE and Saudi Arabia every week, so our research draws on our own benchmark data as well as public sources, and our recommendations are written by people who will have to deliver them.',
        ],
      },
    ],
    cases: [
      { title: 'Mardi Holding', text: 'Finding the GCC investor profiles most likely to buy Georgian property, then turning interest into USD 10M of sales.', href: '/case-studies/mardi-holding/' },
      { title: 'YA-MAN', text: 'Bringing a Japanese beauty technology brand to Saudi shoppers who had not heard of it.', href: '/case-studies/ya-man/' },
    ],
    links: [
      { label: 'GCC brand entry report', href: '/insights/gcc-brand-entry-report/', text: 'Our report on entering the Gulf.' },
      { label: 'Entering the Gulf on evidence', href: '/insights/entering-the-gulf-on-evidence/', text: 'Why a test comes before the big spend.' },
      { label: 'Go, adapt or stop', href: '/insights/go-adapt-or-stop/', text: 'Making the call on evidence.' },
      { label: 'Market intelligence', href: '/what-we-do/intelligence/', text: 'The data behind our recommendations.' },
      { label: 'Go-to-market strategy', href: '/go-to-market-strategy/', text: 'The plan that follows the research.' },
      { label: 'Free Readiness Score', href: '/readiness-score/', text: 'How ready are you?' },
    ],
    faqs: [
      { q: 'What is GCC market research?', a: 'Research into whether a product or service has a real market in Gulf countries such as the UAE and Saudi Arabia: demand, customers, competitors, pricing and rules.' },
      { q: 'How long does market research for the UAE or Saudi Arabia take?', a: 'Our readiness review usually takes a few weeks. A live demand test adds 30 days if you want real shopper evidence.' },
      { q: 'Do you research both the UAE and Saudi Arabia?', a: 'Yes, and we treat them separately, because the customers, language balance, channels and partners differ.' },
      { q: 'Do you do research in Arabic?', a: 'Yes. We read shopper conversation and test messages in Arabic and English.' },
      { q: 'What do we get at the end?', a: 'A sized view of the opportunity with sources, a readiness assessment with gaps named, and a go, adapt or wait recommendation with the reasons.' },
    ],
    metaTitle: 'GCC Market Research for the UAE and Saudi Arabia | Embark',
    metaDescription: 'GCC market research for brands entering the UAE and Saudi Arabia: category sizing, search and marketplace data, shopper insight, live tests and a clear recommendation.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['gcc market research', 'market research uae', 'market research saudi arabia', 'market research company dubai'],
  },
  {
    slug: 'charity-crm', path: '/charity/charity-crm/', track: 'charity',
    label: 'Charity CRM and donor data',
    h1: 'Charity CRM and donor data: how to use what you already know',
    answer: 'A charity CRM holds every donor\'s gifts, contact details and consent in one place. Used well, it lets a charity thank donors properly, send the right appeal to the right people and grow regular giving. Most charities do not need a new CRM; they need clean data, clear segments and simple routines that use it every week.',
    facts: [
      'Your donor database is often the cheapest growth channel you have: past donors give again at a fraction of the cost of finding new ones.',
      'Start with a few segments: first-time, regular, lapsed, high-value and Ramadan-only donors.',
      'Consent and data protection come first: know who you can contact, how, and for what.',
      'We help charities set up the systems, workflows and reporting their marketing needs, alongside their team.',
    ],
    sections: [
      {
        h: 'What a charity CRM should do for fundraising',
        list: [
          { t: 'One record per donor', d: 'Every gift, channel, campaign and contact preference in one place, without duplicates.' },
          { t: 'Consent tracking', d: 'Who agreed to hear from you, by which channel and when, so every message is lawful and welcome.' },
          { t: 'Gift Aid and receipts', d: 'Tax relief and receipts handled automatically where they apply, such as Gift Aid in the UK.' },
          { t: 'Segments and journeys', d: 'Welcome, thank-you and second-gift journeys triggered by what donors do.' },
          { t: 'Reporting', d: 'Retention, second gift rate and value over time, not just income by campaign.' },
        ],
      },
      {
        h: 'Before you buy a new CRM',
        p: [
          'Many charities change systems hoping it will fix their fundraising, then move the same messy data and habits into a more expensive tool. Check first whether the problem is the software, the data or the way the team uses it.',
          'A short review usually shows the quick wins: merging duplicates, fixing how online gifts flow in, agreeing a small set of segments and setting up a weekly report that leaders actually read.',
        ],
      },
      {
        h: 'A 90-day donor data plan',
        steps: [
          'Audit the data: duplicates, missing consent, gaps in how online, offline and event gifts are recorded.',
          'Connect your donation platform, payment tools and email so gifts reach the CRM without manual work.',
          'Agree five segments and what each should hear next.',
          'Build the welcome and thank-you journey for new donors, and the second-gift ask.',
          'Set up a weekly report: new donors, second gift rate, lapsed donors won back and income by segment.',
        ],
      },
    ],
    cases: [
      { title: 'MATW Project', text: 'Weekly performance reviews and donor communications alongside MATW Project\'s team, across 15+ countries.', href: '/charity/our-work/matw-global/' },
    ],
    links: [
      { label: 'Marketing Technology & Operations', href: '/charity/what-we-do/marketing-technology-operations/', text: 'Systems, workflows and reporting for charities.' },
      { label: 'Your donor database is the cheapest growth channel', href: '/charity/insights/donor-database-segmentation/', text: 'Where to start with segmentation.' },
      { label: 'Donor value beyond the first gift', href: '/charity/insights/donor-value-beyond-first-donation/', text: 'Why the second gift matters most.' },
      { label: 'Donor acquisition', href: '/charity/donor-acquisition/', text: 'Finding new donors at a sustainable cost.' },
      { label: 'Free Charity Marketing Audit', href: '/charity/assessment/', text: 'Find out where your charity could grow.' },
    ],
    faqs: [
      { q: 'What is a charity CRM?', a: 'A database built to manage donors and supporters: their gifts, contact details, consent, tax relief and communications, so fundraising can be personal and measurable.' },
      { q: 'Does a small charity need a CRM?', a: 'Once you have more than a few hundred donors, yes. A spreadsheet cannot track consent, gifts and journeys reliably. Start simple and grow into it.' },
      { q: 'Which CRM is best for charities?', a: 'The best one is the one your team will use. Choose on how well it connects to your donation and email tools, how it handles consent and tax relief, and what it costs to run, not on features alone.' },
      { q: 'Do you sell or implement CRM software?', a: 'We are not a software reseller. We help charities review their systems and data, set up workflows and reporting, and use donor data in campaigns, working with your CRM provider where needed.' },
    ],
    metaTitle: 'Charity CRM and Donor Data: How to Use What You Already Know | Embark',
    metaDescription: 'What a charity CRM should do for fundraising, what to fix before buying a new one, and a 90-day plan to turn donor data into more second gifts.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['charity crm', 'nonprofit crm', 'donor database', 'donor management software'],
  },
  {
    slug: 'mosque-fundraising', path: '/charity/mosque-fundraising/', track: 'charity',
    label: 'Mosque and masjid fundraising',
    h1: 'Mosque fundraising: ideas and a plan for masjid projects',
    answer: 'Mosque fundraising works best with a clear project, a visible target, regular small gifts from the community and an honest report on progress. Online giving now matters as much as the Friday collection: a simple donation page, monthly giving and Ramadan campaigns help mosques and masjid projects raise more, more steadily.',
    facts: [
      'Monthly giving gives a mosque predictable income for running costs, not just one-off appeals.',
      'Building a masjid is often presented as Sadaqah Jariyah, continuing charity, a strong reason to give.',
      'Ramadan, the last ten nights and Fridays are the main giving moments.',
      'Transparency, with targets, progress and accounts, builds trust for the next appeal.',
    ],
    sections: [
      {
        h: 'Mosque fundraising ideas',
        list: [
          { t: 'Monthly giving', d: 'Ask the congregation to give a small amount every month towards running costs.' },
          { t: 'A clear building target', d: 'Show the total, what has been raised and what each part costs, such as a brick, a prayer mat or a square metre.' },
          { t: 'Online and QR giving', d: 'A fast mobile donation page and QR codes in the mosque, so people can give without cash.' },
          { t: 'Ramadan and the last ten nights', d: 'Nightly giving campaigns, iftar sponsorship and Laylat al-Qadr appeals.' },
          { t: 'Friday reminders', d: 'Short updates after Jumu\'ah prayer, with progress and a simple way to give.' },
          { t: 'Community events', d: 'Open days, dinners and youth events that bring people together and invite support.' },
        ],
      },
      {
        h: 'Fundraising for a masjid project abroad',
        p: [
          'Many charities fund mosques and masjid projects in other countries, often as Sadaqah Jariyah. Donors want to know where the mosque is, who will use it, what it costs and when it will open.',
          'Photos, updates and a short report on completion are what bring donors back. Names on a plaque, where offered, should be handled accurately and respectfully.',
        ],
      },
      {
        h: 'A simple plan for a mosque appeal',
        steps: [
          'Set the target and break it into parts people can picture.',
          'Build a donation page with monthly and one-off options, and Gift Aid or tax receipts where they apply.',
          'Launch at Jumu\'ah and online, with a short video from the imam or committee.',
          'Share progress every month, and thank donors personally.',
          'Plan a Ramadan push, then report back after Eid.',
        ],
      },
    ],
    cases: [
      { title: 'MATW Project', text: 'MATW Project runs emergency relief, orphan care, water, food and masjid projects, with donors in many countries. We support its marketing team.', href: '/charity/our-work/matw-global/' },
    ],
    links: [
      { label: 'Ramadan fundraising ideas', href: '/charity/ramadan-fundraising-ideas/', text: '15 ideas and a Ramadan 2027 timeline.' },
      { label: 'Everyday transparency', href: '/charity/insights/everyday-transparency/', text: 'Building trust between appeals.' },
      { label: 'Donor acquisition', href: '/charity/donor-acquisition/', text: 'Finding new donors at a sustainable cost.' },
      { label: 'Charity video production', href: '/charity/charity-video-production/', text: 'Video that helps people give.' },
      { label: 'Free Charity Marketing Audit', href: '/charity/assessment/', text: 'Find out where your charity could grow.' },
    ],
    faqs: [
      { q: 'How can a mosque raise money?', a: 'Through monthly giving from the congregation, clear building or project appeals, online and QR giving, Ramadan campaigns, Friday reminders and community events.' },
      { q: 'How do we get more regular donations for our masjid?', a: 'Ask for a small monthly amount, make it easy to set up online, and show regularly what it pays for.' },
      { q: 'Is giving to build a mosque Sadaqah Jariyah?', a: 'It is widely described that way, as continuing charity. Have your messaging checked by a scholar you trust.' },
      { q: 'Can you help a mosque or Islamic centre with its fundraising?', a: 'Yes. We help with the plan, donation pages, campaigns and content, alongside your committee and volunteers.' },
    ],
    metaTitle: 'Mosque Fundraising Ideas and a Plan for Masjid Projects | Embark',
    metaDescription: 'Mosque fundraising ideas that work: monthly giving, clear building targets, online and QR giving, Ramadan campaigns and honest reporting for masjid projects.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['mosque fundraising', 'masjid fundraising', 'mosque fundraising ideas', 'build a mosque donation'],
  },
  {
    slug: 'charity-video-production', path: '/charity/charity-video-production/', track: 'charity',
    label: 'Charity video production',
    h1: 'Charity video production that helps people give',
    answer: 'Good charity video shows one real person or need, explains what a gift does and asks clearly, in the first few seconds. Most charities now need many short versions for every platform, market and language, not one long film. Embark produces charity video and adapts it at scale through Embark+, with your team approving every piece.',
    facts: [
      'Short vertical video for Reels, TikTok, Shorts and Stories now does most of the work in fundraising.',
      'The first three seconds decide whether anyone watches; the ask should be clear without sound.',
      'Embark+ produced 250+ pieces of content a day for a global client, at up to 70% lower cost and up to 80% less time (client-reported).',
      'Stories from the field must be true, respectful and used with consent.',
    ],
    sections: [
      {
        h: 'What makes charity video work',
        list: [
          { t: 'One person, one need', d: 'A single story is more powerful than statistics about thousands.' },
          { t: 'A clear ask', d: 'What a gift does, how much, and where to give, on screen and in captions.' },
          { t: 'Made for the platform', d: 'Vertical, captioned and quick to start for social; longer for websites and events.' },
          { t: 'Many versions', d: 'Different openings, lengths, languages and calls to action, so the best can win.' },
          { t: 'Honest and respectful', d: 'No staged suffering. Dignity and consent come before impact.' },
        ],
      },
      {
        h: 'Types of charity video',
        list: [
          { t: 'Appeal videos', d: 'Short, direct asks for a specific campaign, such as Ramadan, Qurbani or an emergency.' },
          { t: 'Impact updates', d: 'Showing donors what their gift achieved, from the field.' },
          { t: 'Ambassador and creator content', d: 'Trusted voices talking to their own audiences.' },
          { t: 'Explainers', d: 'Zakat, Sadaqah Jariyah or how a project works, in under a minute.' },
          { t: 'Thank-you videos', d: 'Personal thanks after a gift or campaign.' },
        ],
      },
      {
        h: 'How we produce charity video',
        steps: [
          'Agree the brand rules, tone and approved footage with your team.',
          'Write one brief per campaign, with the story, ask and versions needed.',
          'Produce the core video from field footage, ambassadors or new filming.',
          'Adapt it for every platform, market and language through Embark+.',
          'Your team reviews and approves everything, then we test versions and move budget to what works.',
        ],
      },
    ],
    cases: [
      { title: 'Embark+ for Charities', text: 'With Embark+, MATW Project produced 250+ pieces of content a day across markets, at up to 70% lower cost and up to 80% less time (client-reported).', href: '/charity/embark-plus/' },
    ],
    links: [
      { label: 'Creative & Content Production', href: '/charity/what-we-do/creative-content-production/', text: 'Brand, static and video creative for charities.' },
      { label: 'Embark+ for Charities', href: '/charity/embark-plus/', text: 'Your branded content studio, at scale.' },
      { label: 'More content, less pressure', href: '/charity/insights/more-content-less-pressure/', text: 'Producing more without burning out the team.' },
      { label: 'AI for charities', href: '/charity/ai-for-charities/', text: 'Where AI helps, and where people must lead.' },
      { label: 'Free Charity Marketing Audit', href: '/charity/assessment/', text: 'Find out where your charity could grow.' },
    ],
    faqs: [
      { q: 'How long should a charity fundraising video be?', a: 'For social, 15 to 45 seconds, with the ask clear in the first few seconds. Longer films suit websites, events and major donors.' },
      { q: 'Do we need new filming?', a: 'Not always. Many campaigns can be built from existing field footage, photos and ambassador clips, adapted into many versions.' },
      { q: 'Can you produce video in Arabic and other languages?', a: 'Yes. We adapt video for different markets and languages, and your team approves every version.' },
      { q: 'How do you protect beneficiaries in video?', a: 'We use stories with consent, avoid images that strip people of dignity, and follow your charity\'s safeguarding rules.' },
    ],
    metaTitle: 'Charity Video Production That Helps People Give | Embark',
    metaDescription: 'Charity video production for fundraising: short appeal videos, impact updates and explainers, adapted at scale for every platform and market with Embark+.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['charity video production', 'nonprofit video production', 'fundraising video', 'charity video'],
  },
  {
    slug: 'google-ad-grants', path: '/charity/google-ad-grants/', track: 'charity',
    label: 'Google Ad Grants for charities',
    h1: 'Google Ad Grants for charities: get the most from up to $10,000 a month',
    answer: 'Google Ad Grants gives eligible charities and nonprofits up to US$10,000 a month in free Google Search ads. Many charities never spend most of it, or lose the grant for breaking the rules. We help charities apply, set up accounts that meet Google\'s requirements, and manage them so the grant brings in donors, volunteers and Zakat enquiries, not just clicks.',
    sources: [{ label: 'Google for Nonprofits: Google Ad Grants (up to US$10,000 a month)', href: 'https://www.google.com/nonprofits/find-solutions/ad-grants/' }, { label: 'Google for Nonprofits Help: Ad Grants account management policy (5% click-through rate, conversion tracking, keyword rules)', href: 'https://support.google.com/nonprofits/answer/117827' }],
    facts: [
      'Up to US$10,000 a month in Google Search ads, for eligible charities and nonprofits through Google for Nonprofits.',
      'Accounts must keep a click-through rate of at least 5% each month; two months below can lead to suspension.',
      'Conversion tracking is required, with at least one conversion recorded each month.',
      'Single-word keywords (except your brand), overly generic keywords and keywords with a Quality Score of 1 or 2 are not allowed.',
      'The grant works best alongside paid search, which can bid on the competitive terms the grant cannot reach.',
    ],
    sections: [
      {
        h: 'Who is eligible',
        p: [
          'Registered charities and nonprofits in the countries where Google for Nonprofits runs, such as 501(c)(3) organisations in the US and registered charities in the UK, Canada and Australia. Government bodies, hospitals and schools are not eligible, though their charitable foundations often are.',
          'Your website must be your own, secure (HTTPS), with substantial content about your work and limited commercial activity. Check Google\'s current rules for your country before you apply.',
        ],
      },
      {
        h: 'The rules that keep the grant active',
        list: [
          { t: '5% click-through rate', d: 'Across the account, every month. Ads must match what people search for closely.' },
          { t: 'Conversion tracking', d: 'Track real actions, such as donations, sign-ups or Zakat calculator use, and record at least one each month.' },
          { t: 'Smart bidding', d: 'Use conversion-based bidding, such as maximise conversions.' },
          { t: 'Keyword quality', d: 'No single-word or overly generic keywords, and pause anything with a Quality Score of 1 or 2.' },
          { t: 'Account structure', d: 'At least two ad groups per campaign and at least two sitelinks, with location targeting that matches where you work.' },
          { t: 'Annual survey', d: 'Complete Google\'s programme survey each year.' },
        ],
      },
      {
        h: 'How to get more from the grant',
        list: [
          { t: 'Answer questions donors ask', d: 'How to pay Zakat, what Sadaqah Jariyah is, how to sponsor an orphan. Informational searches fit the grant well, and good pages convert them.' },
          { t: 'Build landing pages for each theme', d: 'One clear page per campaign theme lifts relevance, click-through and conversions.' },
          { t: 'Plan for the giving calendar', d: 'Ramadan, Qurbani and emergencies change what people search for. Prepare campaigns in advance.' },
          { t: 'Pair it with paid search', d: 'Competitive terms such as "donate Zakat" often need a paid budget. Use the grant for everything else.' },
        ],
      },
      {
        h: 'How we help',
        steps: [
          'Check eligibility and help you apply through Google for Nonprofits.',
          'Set up conversion tracking, campaigns, ad groups, keywords and sitelinks that meet the rules.',
          'Build or improve landing pages so clicks turn into donations and sign-ups.',
          'Monitor click-through rate, quality and conversions every week, and fix problems before Google does.',
          'Report monthly on what the grant delivered, alongside your paid campaigns.',
        ],
      },
    ],
    cases: [
      { title: 'MATW Project', text: 'Paid donor acquisition and SEO planning for Ramadan campaigns across 15+ countries, alongside MATW Project\'s team.', href: '/charity/our-work/matw-global/' },
    ],
    links: [
      { label: 'Digital Marketing & Performance', href: '/charity/what-we-do/digital-marketing-performance/', text: 'Paid campaigns measured on ROI as well as ROAS.' },
      { label: 'How donors search', href: '/charity/insights/how-donors-search/', text: 'What donors look for, and when.' },
      { label: 'Zakat, Sadaqah and Ramadan search', href: '/charity/insights/zakat-sadaqah-ramadan-search/', text: 'Being found when donors are looking.' },
      { label: 'Donor acquisition', href: '/charity/donor-acquisition/', text: 'Finding new donors at a sustainable cost.' },
      { label: 'Free Charity Marketing Audit', href: '/charity/assessment/', text: 'Find out where your charity could grow.' },
    ],
    faqs: [
      { q: 'What is Google Ad Grants?', a: 'A Google programme that gives eligible charities and nonprofits up to US$10,000 a month in free Google Search ads.' },
      { q: 'Why do charities lose their Ad Grant?', a: 'Usually for falling below a 5% click-through rate for two months in a row, missing conversion tracking, or using keywords the rules do not allow.' },
      { q: 'Can we use Ad Grants for Zakat and Ramadan campaigns?', a: 'Yes, as long as the ads and keywords follow the rules. Competitive terms may perform better with a paid budget alongside the grant.' },
      { q: 'Do you manage Google Ad Grants accounts?', a: 'Yes. We help charities apply, set up compliant accounts and manage them alongside paid search, with monthly reporting.' },
      { q: 'Is Google Ad Grants available in the UK, Canada and Australia?', a: 'Yes, Google for Nonprofits runs in many countries, including the UK, Canada and Australia. Eligibility rules vary, so check your country\'s requirements.' },
    ],
    metaTitle: 'Google Ad Grants for Charities: Rules, Eligibility and Management | Embark',
    metaDescription: 'How charities get the most from Google Ad Grants: up to $10,000 a month in search ads, eligibility, the 5% CTR and conversion rules, and how we manage it.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['google ad grants', 'google ad grants agency', 'google grants for charities', 'google ad grants management'],
  },
  {
    slug: 'charity-uk', path: '/charity/uk/', track: 'charity',
    market: { group: 'charity', lang: 'en-gb', name: 'United Kingdom', xDefault: '/charity/' },
    label: 'Charity marketing in the UK',
    h1: 'Charity marketing agency for Islamic charities in the UK',
    answer: 'Embark for Charities helps UK charities, and Islamic charities in particular, grow their donors. We work alongside your team on strategy, paid and organic campaigns, content and reporting, with Ramadan, Zakat, Qurbani and Gift Aid built into the plan from the start. We add to your team; we do not replace it.',
    facts: [
      'Specialist charity marketing for UK charities, with deep experience of Muslim donors, Zakat, Sadaqah and the Ramadan calendar.',
      'For a global international charity, our team helped improve paid fundraising ROAS from 2x to 6x and grow a 2.1M social community across 15+ markets.',
      'Plans are built around UK rules: Gift Aid, the Fundraising Regulator\'s Code, UK GDPR and PECR consent.',
      'Embark+ produces campaign content at scale: 250+ pieces a day, up to 70% lower cost and up to 80% less time (client-reported).',
      'Start with a free Charity Marketing Audit.',
    ],
    sections: [
      {
        h: 'How we help UK charities grow',
        list: [
          { t: 'Strategy and planning', d: 'An annual plan built around Ramadan, Qurbani, winter appeals and the UK tax year, agreed with your trustees and leadership.' },
          { t: 'Digital marketing and performance', d: 'Paid social and search measured on cost per new donor and income over time, not only ROAS.' },
          { t: 'Organic growth and AI search', d: 'Being found when UK donors search for Zakat, Qurbani prices or a cause, in Google and in AI answers.' },
          { t: 'Creative and content', d: 'Campaign creative and video for every platform, produced at scale through Embark+.' },
          { t: 'Supporter engagement', d: 'Thank-yous, impact updates and journeys that turn one-off Ramadan donors into regular givers.' },
        ],
      },
      {
        h: 'UK rules your marketing must get right',
        list: [
          { t: 'Gift Aid', d: 'Make the Gift Aid declaration simple at checkout and explain it clearly. Remember that Zakat donors may want to know how Gift Aid is used.' },
          { t: 'Charity Commission', d: 'Show your registered charity number and be transparent about how funds, including Zakat, are spent.' },
          { t: 'Fundraising Regulator', d: 'Follow the Code of Fundraising Practice, including honest, respectful appeals and fair treatment of vulnerable donors.' },
          { t: 'UK GDPR and PECR', d: 'Email and SMS need the right consent. The charitable purposes soft opt-in, in force since February 2026, helps in some cases, under conditions.' },
        ],
      },
      {
        h: 'The UK giving calendar',
        p: [
          'Ramadan 2027 is expected to begin around 8 February, with Eid al-Adha and Qurbani around 16 or 17 May, both subject to moon sighting. For UK charities the year also includes winter emergency appeals, the end of the tax year on 5 April and Giving Tuesday.',
          'The charities that grow fastest plan the whole year, not only Ramadan, so donors hear from them at every moment that matters.',
        ],
      },
    ],
    cases: [
      { title: 'MATW Project', text: 'Ramadan planning, organic social across 15+ countries, paid donor acquisition and weekly performance reviews alongside MATW Project\'s own team.', href: '/charity/our-work/matw-global/' },
    ],
    links: [
      { label: 'Embark for Charities', href: '/charity/', text: 'Our global charity practice.' },
      { label: 'Ramadan fundraising ideas', href: '/charity/ramadan-fundraising-ideas/', text: '15 ideas and a Ramadan 2027 timeline.' },
      { label: 'Donor database segmentation', href: '/charity/insights/donor-database-segmentation/', text: 'Including the UK soft opt-in.' },
      { label: 'Qurbani 2027 campaign planning', href: '/charity/qurbani-campaign/', text: 'Dates, timeline and ideas.' },
      { label: 'Free Charity Marketing Audit', href: '/charity/assessment/', text: 'Find out where your charity could grow.' },
    ],
    faqs: [
      { q: 'Do you work with UK charities?', a: 'Yes. We work with charities in the UK and 15+ other markets, from our base in Dubai, and fit around your team\'s working hours.' },
      { q: 'Do you understand Gift Aid and UK fundraising rules?', a: 'Yes. We plan donation journeys and campaigns around Gift Aid, the Code of Fundraising Practice, UK GDPR and PECR, and work with your compliance lead on anything that needs sign-off.' },
      { q: 'Do you only work with Islamic charities?', a: 'Much of our experience is with Islamic charities and Muslim donors, but the way we work applies to charities more broadly.' },
      { q: 'How do we start?', a: 'With a free Charity Marketing Audit of your website, search visibility, social channels and campaigns, followed by a conversation about where you could grow.' },
    ],
    metaTitle: 'Charity Marketing Agency for Islamic Charities in the UK | Embark',
    metaDescription: 'Charity marketing for UK charities and Islamic charities: donor growth, Ramadan and Qurbani campaigns, Gift Aid-ready journeys and AI search visibility. Free audit.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['charity marketing agency uk', 'islamic charity marketing uk', 'charity digital marketing uk', 'fundraising agency uk'],
  },
  {
    slug: 'charity-us', path: '/charity/us/', track: 'charity',
    market: { group: 'charity', lang: 'en-us', name: 'United States', xDefault: '/charity/' },
    label: 'Nonprofit marketing in the US',
    h1: 'Nonprofit marketing agency for Muslim nonprofits in the US',
    answer: 'Embark for Charities helps US nonprofits, and Muslim nonprofits in particular, grow their donors. We work alongside your team on strategy, paid and organic campaigns, content and reporting, with Ramadan, Zakat, Qurbani and year-end giving built into the plan. We add to your team; we do not replace it.',
    facts: [
      'Specialist nonprofit marketing for US organizations, with deep experience of Muslim donors, Zakat, Sadaqah and the Ramadan calendar.',
      'For a global international charity, our team helped improve paid fundraising ROAS from 2x to 6x and grow a 2.1M social community across 15+ markets.',
      'Plans cover the US giving year: Ramadan, Qurbani, Giving Tuesday and year-end giving.',
      'Embark+ produces campaign content at scale: 250+ pieces a day, up to 70% lower cost and up to 80% less time (client-reported).',
      'Start with a free Charity Marketing Audit.',
    ],
    sections: [
      {
        h: 'How we help US nonprofits grow',
        list: [
          { t: 'Strategy and planning', d: 'An annual plan built around Ramadan, Qurbani, Giving Tuesday and year-end giving, agreed with your board and leadership.' },
          { t: 'Digital marketing and performance', d: 'Paid social and search measured on cost per new donor and donor value over time, not only ROAS.' },
          { t: 'Organic growth and AI search', d: 'Being found when US donors search for Zakat, Qurbani or a cause, in Google and in AI answers.' },
          { t: 'Creative and content', d: 'Campaign creative and video for every platform, produced at scale through Embark+.' },
          { t: 'Donor engagement', d: 'Thank-yous, impact updates and journeys that turn one-time Ramadan donors into monthly givers.' },
        ],
      },
      {
        h: 'What US donors expect',
        list: [
          { t: 'Tax-deductible receipts', d: 'Make your 501(c)(3) status clear and send prompt, accurate receipts, especially at year end.' },
          { t: 'Donor-advised funds', d: 'Many larger gifts now come through donor-advised funds. Make it easy to give that way.' },
          { t: 'Zakat transparency', d: 'Explain which programs are Zakat-eligible and how Zakat is distributed.' },
          { t: 'Google Ad Grants', d: 'Up to US$10,000 a month in free search ads for eligible nonprofits. We help you apply, stay within the rules and use it alongside paid search.' },
        ],
      },
      {
        h: 'The US giving calendar',
        p: [
          'Ramadan 2027 is expected to begin around 8 February, with Eid al-Adha and Qurbani around 16 or 17 May, both subject to moon sighting. In the US, Giving Tuesday (30 November 2027) and the year-end tax deadline on 31 December are also major giving moments.',
          'The nonprofits that grow fastest plan the whole year, not only Ramadan, so donors hear from them at every moment that matters.',
        ],
      },
    ],
    cases: [
      { title: 'MATW Project', text: 'Ramadan planning, organic social across 15+ countries, paid donor acquisition and weekly performance reviews alongside MATW Project\'s own team.', href: '/charity/our-work/matw-global/' },
    ],
    links: [
      { label: 'Embark for Charities', href: '/charity/', text: 'Our global charity practice.' },
      { label: 'Ramadan fundraising ideas', href: '/charity/ramadan-fundraising-ideas/', text: '15 ideas and a Ramadan 2027 timeline.' },
      { label: 'Donor acquisition', href: '/charity/donor-acquisition/', text: 'Finding new donors at a sustainable cost.' },
      { label: 'Qurbani 2027 campaign planning', href: '/charity/qurbani-campaign/', text: 'Dates, timeline and ideas.' },
      { label: 'Free Charity Marketing Audit', href: '/charity/assessment/', text: 'Find out where your nonprofit could grow.' },
    ],
    faqs: [
      { q: 'Do you work with US nonprofits?', a: 'Yes. We work with nonprofits in the US and 15+ other markets, from our base in Dubai, and schedule around your team\'s time zone.' },
      { q: 'Do you only work with Muslim nonprofits?', a: 'Much of our experience is with Islamic charities and Muslim donors, but the way we work applies to nonprofits more broadly.' },
      { q: 'Can you help with Giving Tuesday and year-end campaigns?', a: 'Yes. We plan them as part of the full giving year, alongside Ramadan and Qurbani, so donors are not asked in isolation.' },
      { q: 'How do we start?', a: 'With a free Charity Marketing Audit of your website, search visibility, social channels and campaigns, followed by a conversation about where you could grow.' },
    ],
    metaTitle: 'Nonprofit Marketing Agency for Muslim Nonprofits in the US | Embark',
    metaDescription: 'Nonprofit marketing for US organizations and Muslim nonprofits: donor growth, Ramadan, Qurbani, Giving Tuesday and year-end campaigns, and AI search visibility. Free audit.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['nonprofit marketing agency', 'muslim nonprofit marketing', 'nonprofit digital marketing usa', 'islamic charity marketing usa'],
  },
  {
    slug: 'charity-canada', path: '/charity/canada/', track: 'charity',
    market: { group: 'charity', lang: 'en-ca', name: 'Canada', xDefault: '/charity/' },
    label: 'Charity marketing in Canada',
    h1: 'Charity and nonprofit marketing for Muslim charities in Canada',
    answer: 'Embark for Charities helps Canadian charities and nonprofits, and Muslim charities in particular, grow their donors. We work alongside your team on strategy, paid and organic campaigns, content and reporting, with Ramadan, Zakat, Qurbani and the year-end receipting deadline built into the plan. We add to your team; we do not replace it.',
    facts: [
      'Specialist marketing for Canadian registered charities and nonprofits, with deep experience of Muslim donors, Zakat, Sadaqah and the Ramadan calendar.',
      'For a global international charity, our team helped improve paid fundraising ROAS from 2x to 6x and grow a 2.1M social community across 15+ markets.',
      'Plans are built around Canadian rules: CRA registration, official donation receipts and CASL consent.',
      'Embark+ produces campaign content at scale: 250+ pieces a day, up to 70% lower cost and up to 80% less time (client-reported).',
      'Start with a free Charity Marketing Audit.',
    ],
    sections: [
      {
        h: 'How we help Canadian charities grow',
        list: [
          { t: 'Strategy and planning', d: 'An annual plan built around Ramadan, Qurbani, GivingTuesday and the 31 December receipting deadline, agreed with your board and leadership.' },
          { t: 'Digital marketing and performance', d: 'Paid social and search measured on cost per new donor and donor value over time, not only ROAS.' },
          { t: 'Organic growth and AI search', d: 'Being found when Canadian donors search for Zakat, Qurbani or a cause, in Google and in AI answers.' },
          { t: 'Creative and content', d: 'Campaign creative and video for every platform, produced at scale through Embark+.' },
          { t: 'Donor engagement', d: 'Thank-yous, impact updates and journeys that turn one-time Ramadan donors into monthly givers.' },
        ],
      },
      {
        h: 'Canadian rules your marketing must get right',
        list: [
          { t: 'CRA registration', d: 'Show your charitable registration number and keep fundraising claims consistent with your registered purposes.' },
          { t: 'Official donation receipts', d: 'Issue prompt, accurate receipts, and remind donors before the 31 December deadline for the tax year.' },
          { t: 'CASL consent', d: 'Commercial electronic messages need consent. Registered charities have an exemption for fundraising messages, but clear consent and an easy unsubscribe are still good practice.' },
          { t: 'Zakat transparency', d: 'Explain which programs are Zakat-eligible and how Zakat is distributed.' },
        ],
      },
      {
        h: 'The Canadian giving calendar',
        p: [
          'Ramadan 2027 is expected to begin around 8 February, with Eid al-Adha and Qurbani around 16 or 17 May, both subject to moon sighting. In Canada, GivingTuesday (30 November 2027) and year-end giving before 31 December are also major moments.',
          'The charities that grow fastest plan the whole year, not only Ramadan, so donors hear from them at every moment that matters.',
        ],
      },
    ],
    cases: [
      { title: 'MATW Project', text: 'Ramadan planning, organic social across 15+ countries, paid donor acquisition and weekly performance reviews alongside MATW Project\'s own team.', href: '/charity/our-work/matw-global/' },
    ],
    links: [
      { label: 'Embark for Charities', href: '/charity/', text: 'Our global charity practice.' },
      { label: 'Ramadan fundraising ideas', href: '/charity/ramadan-fundraising-ideas/', text: '15 ideas and a Ramadan 2027 timeline.' },
      { label: 'Donor acquisition', href: '/charity/donor-acquisition/', text: 'Finding new donors at a sustainable cost.' },
      { label: 'Qurbani 2027 campaign planning', href: '/charity/qurbani-campaign/', text: 'Dates, timeline and ideas.' },
      { label: 'Free Charity Marketing Audit', href: '/charity/assessment/', text: 'Find out where your charity could grow.' },
    ],
    faqs: [
      { q: 'Do you work with Canadian charities?', a: 'Yes. We work with charities and nonprofits in Canada and 15+ other markets, from our base in Dubai, and schedule around your team\'s time zone.' },
      { q: 'Do you only work with Muslim charities?', a: 'Much of our experience is with Islamic charities and Muslim donors, but the way we work applies to charities and nonprofits more broadly.' },
      { q: 'Can you help with GivingTuesday and year-end campaigns?', a: 'Yes. We plan them as part of the full giving year, alongside Ramadan and Qurbani.' },
      { q: 'How do we start?', a: 'With a free Charity Marketing Audit of your website, search visibility, social channels and campaigns, followed by a conversation about where your charity could grow.' },
    ],
    metaTitle: 'Charity and Nonprofit Marketing for Muslim Charities in Canada | Embark',
    metaDescription: 'Marketing for Canadian charities and Muslim nonprofits: donor growth, Ramadan and Qurbani campaigns, GivingTuesday, year-end giving and AI search visibility. Free audit.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['charity marketing canada', 'nonprofit marketing agency canada', 'muslim charity marketing canada', 'fundraising agency canada'],
  },
  {
    slug: 'charity-australia', path: '/charity/australia/', track: 'charity',
    market: { group: 'charity', lang: 'en-au', name: 'Australia', xDefault: '/charity/' },
    label: 'Charity marketing in Australia',
    h1: 'Charity and not-for-profit marketing for Muslim charities in Australia',
    answer: 'Embark for Charities helps Australian charities and not-for-profits, and Muslim charities in particular, grow their donors. We work alongside your team on strategy, paid and organic campaigns, content and reporting, with Ramadan, Zakat, Qurbani and the end of financial year appeal built into the plan. We add to your team; we do not replace it.',
    facts: [
      'Specialist marketing for Australian charities and not-for-profits (NFPs), with deep experience of Muslim donors, Zakat, Sadaqah and the Ramadan calendar.',
      'For a global international charity, our team helped improve paid fundraising ROAS from 2x to 6x and grow a 2.1M social community across 15+ markets.',
      'Plans are built around Australian rules: ACNC registration, DGR status and Spam Act consent.',
      'Embark+ produces campaign content at scale: 250+ pieces a day, up to 70% lower cost and up to 80% less time (client-reported).',
      'Start with a free Charity Marketing Audit.',
    ],
    sections: [
      {
        h: 'How we help Australian charities grow',
        list: [
          { t: 'Strategy and planning', d: 'An annual plan built around Ramadan, Qurbani and the end of financial year appeal in June, agreed with your board and leadership.' },
          { t: 'Digital marketing and performance', d: 'Paid social and search measured on cost per new donor and donor value over time, not only ROAS.' },
          { t: 'Organic growth and AI search', d: 'Being found when Australian donors search for Zakat, Qurbani or a cause, in Google and in AI answers.' },
          { t: 'Creative and content', d: 'Campaign creative and video for every platform, produced at scale through Embark+.' },
          { t: 'Donor engagement', d: 'Thank-yous, impact updates and journeys that turn one-off Ramadan donors into regular givers.' },
        ],
      },
      {
        h: 'Australian rules your marketing must get right',
        list: [
          { t: 'ACNC registration', d: 'Show your ACNC registration and be transparent about how funds, including Zakat, are spent.' },
          { t: 'DGR status and tax-deductible gifts', d: 'If you have DGR status, make tax deductibility clear and receipts easy, especially before 30 June.' },
          { t: 'Spam Act consent', d: 'Email and SMS need consent and a working unsubscribe. Plan your lists and journeys around it.' },
          { t: 'Zakat transparency', d: 'Explain which programs are Zakat-eligible and how Zakat is distributed.' },
        ],
      },
      {
        h: 'The Australian giving calendar',
        p: [
          'Ramadan 2027 is expected to begin around 8 February, with Eid al-Adha and Qurbani around 16 or 17 May, both subject to moon sighting. In Australia, the end of financial year on 30 June is also a major giving moment.',
          'The charities that grow fastest plan the whole year, not only Ramadan, so donors hear from them at every moment that matters.',
        ],
      },
    ],
    cases: [
      { title: 'MATW Project', text: 'Ramadan planning, organic social across 15+ countries, paid donor acquisition and weekly performance reviews alongside MATW Project\'s own team.', href: '/charity/our-work/matw-global/' },
    ],
    links: [
      { label: 'Embark for Charities', href: '/charity/', text: 'Our global charity practice.' },
      { label: 'Ramadan fundraising ideas', href: '/charity/ramadan-fundraising-ideas/', text: '15 ideas and a Ramadan 2027 timeline.' },
      { label: 'Donor acquisition', href: '/charity/donor-acquisition/', text: 'Finding new donors at a sustainable cost.' },
      { label: 'Qurbani 2027 campaign planning', href: '/charity/qurbani-campaign/', text: 'Dates, timeline and ideas.' },
      { label: 'Free Charity Marketing Audit', href: '/charity/assessment/', text: 'Find out where your charity could grow.' },
    ],
    faqs: [
      { q: 'Do you work with Australian charities?', a: 'Yes. We work with charities and not-for-profits in Australia and 15+ other markets, from our base in Dubai, and Dubai working hours overlap with the Australian afternoon.' },
      { q: 'Do you only work with Muslim charities?', a: 'Much of our experience is with Islamic charities and Muslim donors, but the way we work applies to charities and not-for-profits more broadly.' },
      { q: 'Can you help with an end of financial year appeal?', a: 'Yes. We plan it as part of the full giving year, alongside Ramadan and Qurbani.' },
      { q: 'How do we start?', a: 'With a free Charity Marketing Audit of your website, search visibility, social channels and campaigns, followed by a conversation about where your charity could grow.' },
    ],
    metaTitle: 'Charity and Not-for-Profit Marketing for Muslim Charities in Australia | Embark',
    metaDescription: 'Marketing for Australian charities and Muslim not-for-profits: donor growth, Ramadan and Qurbani campaigns, EOFY appeals and AI search visibility. Free audit.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['charity marketing australia', 'not for profit marketing agency', 'muslim charity marketing australia', 'nfp digital marketing'],
  },
  {
    slug: 'charity-india', path: '/charity/india/', track: 'charity',
    market: { group: 'charity', lang: 'en-in', name: 'India', xDefault: '/charity/' },
    label: 'NGO and charity marketing in India',
    h1: 'NGO and charity marketing for Muslim NGOs in India',
    answer: 'Embark for Charities helps NGOs and charities in India, and Muslim NGOs in particular, grow their donors. We work alongside your team on strategy, paid and organic campaigns, content and reporting, with Ramadan, Zakat and Qurbani built into the plan. We add to your team; we do not replace it.',
    facts: [
      'Specialist marketing for NGOs and charities, with deep experience of Muslim donors, Zakat, Sadaqah and the Ramadan calendar.',
      'For a global international charity, our team helped improve paid fundraising ROAS from 2x to 6x and grow a 2.1M social community across 15+ markets.',
      'Plans take account of 80G tax benefits, FCRA rules on foreign contributions and UPI giving.',
      'Embark+ produces campaign content at scale: 250+ pieces a day, up to 70% lower cost and up to 80% less time (client-reported).',
      'Start with a free Charity Marketing Audit.',
    ],
    sections: [
      {
        h: 'How we help NGOs in India grow',
        list: [
          { t: 'Strategy and planning', d: 'An annual plan built around Ramadan, Qurbani and year-round programmes, agreed with your trustees and leadership.' },
          { t: 'Digital marketing and performance', d: 'Paid social and search measured on cost per new donor and donor value over time, not only ROAS.' },
          { t: 'Organic growth and AI search', d: 'Being found when donors search for Zakat, Qurbani or a cause, in Google and in AI answers.' },
          { t: 'Creative and content', d: 'Campaign creative and video for every platform, produced at scale through Embark+.' },
          { t: 'Donor engagement', d: 'Thank-yous, impact updates and journeys that turn one-off Ramadan donors into regular givers.' },
        ],
      },
      {
        h: 'Rules your marketing must get right in India',
        list: [
          { t: '80G tax benefit', d: 'If your NGO has 80G registration, make the tax benefit and receipts clear to donors.' },
          { t: 'FCRA', d: 'Donations from foreign sources need FCRA registration. Keep diaspora and overseas campaigns within it.' },
          { t: 'UPI giving', d: 'Make giving by UPI quick and simple on mobile, alongside cards and net banking.' },
          { t: 'Zakat transparency', d: 'Explain which programmes are Zakat-eligible and how Zakat is distributed.' },
        ],
      },
      {
        h: 'The giving calendar in India',
        p: [
          'Ramadan 2027 is expected to begin around 8 February, with Eid al-Adha and Qurbani around 16 or 17 May, both subject to moon sighting.',
          'The NGOs that grow fastest plan the whole year, not only Ramadan, so donors hear from them at every moment that matters.',
        ],
      },
    ],
    cases: [
      { title: 'MATW Project', text: 'Ramadan planning, organic social across 15+ countries, paid donor acquisition and weekly performance reviews alongside MATW Project\'s own team.', href: '/charity/our-work/matw-global/' },
    ],
    links: [
      { label: 'Embark for Charities', href: '/charity/', text: 'Our global charity practice.' },
      { label: 'Ramadan fundraising ideas', href: '/charity/ramadan-fundraising-ideas/', text: '15 ideas and a Ramadan 2027 timeline.' },
      { label: 'Donor acquisition', href: '/charity/donor-acquisition/', text: 'Finding new donors at a sustainable cost.' },
      { label: 'Qurbani 2027 campaign planning', href: '/charity/qurbani-campaign/', text: 'Dates, timeline and ideas.' },
      { label: 'Free Charity Marketing Audit', href: '/charity/assessment/', text: 'Find out where your NGO could grow.' },
    ],
    faqs: [
      { q: 'Do you work with NGOs in India?', a: 'Yes. We work with NGOs and charities in India and 15+ other markets, from our base in Dubai.' },
      { q: 'Can you help us reach donors in the Gulf and the diaspora?', a: 'Yes, where your registrations allow it. We plan campaigns for donors in India and abroad within the FCRA rules that apply to you.' },
      { q: 'Do you only work with Muslim NGOs?', a: 'Much of our experience is with Islamic charities and Muslim donors, but the way we work applies to NGOs more broadly.' },
      { q: 'How do we start?', a: 'With a free Charity Marketing Audit of your website, search visibility, social channels and campaigns, followed by a conversation about where your NGO could grow.' },
    ],
    metaTitle: 'NGO and Charity Marketing for Muslim NGOs in India | Embark',
    metaDescription: 'Marketing for NGOs and Muslim charities in India: donor growth, Ramadan, Zakat and Qurbani campaigns, 80G and UPI-ready giving and AI search visibility. Free audit.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['ngo marketing india', 'ngo digital marketing agency', 'muslim ngo fundraising india', 'charity marketing india'],
  },
  {
    slug: 'charity-uae', path: '/charity/uae/', track: 'charity',
    market: { group: 'charity', lang: 'en-ae', name: 'United Arab Emirates', xDefault: '/charity/' },
    label: 'Charity marketing in the UAE',
    h1: 'Charity marketing for licensed charities in the UAE',
    answer: 'Embark for Charities helps licensed charities in the UAE grow their donors. We work alongside your team on strategy, paid and organic campaigns, content and reporting, with Ramadan, Zakat and Eid built into the plan and every campaign run within the UAE\'s fundraising rules. We are based in Dubai. We add to your team; we do not replace it.',
    facts: [
      'Specialist marketing for UAE charities, from our base in Dubai, with deep experience of Zakat, Sadaqah and the Ramadan calendar.',
      'For a global international charity, our team helped improve paid fundraising ROAS from 2x to 6x and grow a 2.1M social community across 15+ markets.',
      'Campaigns run within UAE rules: fundraising permits, licensed collection and the 2025 zakat law.',
      'Embark+ produces campaign content at scale: 250+ pieces a day, up to 70% lower cost and up to 80% less time (client-reported).',
      'Start with a free Charity Marketing Audit.',
    ],
    sections: [
      {
        h: 'How we help UAE charities grow',
        list: [
          { t: 'Strategy and planning', d: 'An annual plan built around Ramadan, Zakat, Eid and Qurbani, agreed with your leadership.' },
          { t: 'Digital marketing and performance', d: 'Paid social and search measured on cost per new donor and donor value over time, not only ROAS.' },
          { t: 'Organic growth and AI search', d: 'Being found when donors in the UAE search for Zakat, Qurbani or a cause, in Google and in AI answers, in Arabic and English.' },
          { t: 'Creative and content', d: 'Campaign creative and video for every platform, produced at scale through Embark+.' },
          { t: 'Donor engagement', d: 'Thank-yous, impact updates and journeys that turn one-off Ramadan donors into regular givers.' },
        ],
      },
      {
        h: 'UAE rules your marketing must get right',
        list: [
          { t: 'Fundraising permits', d: 'Public fundraising and donation campaigns need the right permits from the relevant authority. Plan approvals into the campaign timeline.' },
          { t: 'Zakat', d: 'Under Federal Law No. 4 of 2025, only permitted entities may receive, collect or distribute zakat. Be clear about your status.' },
          { t: 'Arabic and English', d: 'Donors in the UAE give in both languages. Write each version for its audience, not as a translation.' },
          { t: 'Trust and transparency', d: 'Show your licence and report back clearly on how funds are used.' },
        ],
      },
      {
        h: 'The UAE giving calendar',
        p: [
          'Ramadan 2027 is expected to begin around 8 February, with Eid al-Adha and Qurbani around 16 or 17 May, both subject to moon sighting. National Ramadan campaigns and corporate giving are also strong in the UAE during the month.',
          'The charities that grow fastest plan the whole year, not only Ramadan, so donors hear from them at every moment that matters.',
        ],
      },
    ],
    cases: [
      { title: 'MATW Project', text: 'Ramadan planning, organic social across 15+ countries, paid donor acquisition and weekly performance reviews alongside MATW Project\'s own team.', href: '/charity/our-work/matw-global/' },
    ],
    links: [
      { label: 'Embark for Charities', href: '/charity/', text: 'Our global charity practice.' },
      { label: 'Ramadan fundraising ideas', href: '/charity/ramadan-fundraising-ideas/', text: '15 ideas and a Ramadan 2027 timeline.' },
      { label: 'Donor acquisition', href: '/charity/donor-acquisition/', text: 'Finding new donors at a sustainable cost.' },
      { label: 'Qurbani 2027 campaign planning', href: '/charity/qurbani-campaign/', text: 'Dates, timeline and ideas.' },
      { label: 'Free Charity Marketing Audit', href: '/charity/assessment/', text: 'Find out where your charity could grow.' },
    ],
    faqs: [
      { q: 'Are you based in the UAE?', a: 'Yes. Embark is based in Dubai, and we work with charities in the UAE and 15+ other markets.' },
      { q: 'Do you handle fundraising permits?', a: 'No. Your charity holds its licences and permits. We plan campaigns around them and make sure the marketing matches what is approved.' },
      { q: 'Do you produce content in Arabic?', a: 'Yes. We plan and produce campaigns in Arabic and English.' },
      { q: 'How do we start?', a: 'With a free Charity Marketing Audit of your website, search visibility, social channels and campaigns, followed by a conversation about where your charity could grow.' },
    ],
    metaTitle: 'Charity Marketing for Licensed Charities in the UAE | Embark',
    metaDescription: 'Marketing for licensed UAE charities from a Dubai team: donor growth, Ramadan and Zakat campaigns in Arabic and English, within UAE fundraising rules. Free audit.',
    author: 'Faisal Contractor, Founder & CEO', date: '2026-12-21',
    keywords: ['charity marketing uae', 'charity marketing agency dubai', 'fundraising agency uae', 'islamic charity marketing uae'],
  },
];

/* Home-market versions of the UAE market entry page: same content, with a local section, facts and FAQs. */
type HomeMarket = { code: string; lang: string; name: string; adj: string; cur: string; h1: string; answerLead: string; facts: string[]; local: LandingSection; faqs: { q: string; a: string }[]; metaTitle: string; metaDescription: string; keywords: string[] };
const HOME_MARKETS: HomeMarket[] = [
  {
    code: 'india', lang: 'en-in', name: 'India', adj: 'Indian', cur: '₹',
    h1: 'UAE market entry for Indian brands',
    answerLead: 'Embark helps Indian brands enter the UAE with a plan built on evidence.',
    facts: ['The India–UAE Comprehensive Economic Partnership Agreement (CEPA) has cut tariffs on many goods since 2022.', 'Indians are the largest expatriate community in the UAE, a natural first audience for many Indian brands, but rarely the only one.', 'We plan budgets in AED and show them in ₹ so your finance team can compare.'],
    local: { h: 'What Indian brands should plan for', list: [
      { t: 'Start with the diaspora, then widen', d: 'Indian residents already know many Indian brands. They make a strong first audience, but growth usually depends on reaching Arab, Western and other Asian shoppers too.' },
      { t: 'D2C and FMCG', d: 'D2C brands often start on Amazon.ae, Noon and their own site. FMCG brands usually need a distributor and retail listings, and proof of demand to win them.' },
      { t: 'CEPA and pricing', d: 'Check how CEPA affects duty on your products, then price against UAE shelves, not Indian MRP.' },
      { t: 'Labels and approvals', d: 'Food, cosmetics and supplements need UAE registration and labelling, including Arabic, before launch.' },
    ] },
    faqs: [
      { q: 'Is the UAE a good first international market for Indian brands?', a: 'Often, yes: it is close, well connected and home to a large Indian community. It is also competitive, so test demand before committing stock.' },
      { q: 'Does CEPA help Indian brands entering the UAE?', a: 'For many products it reduces or removes import duty. Check your product codes with your trade adviser and build the result into pricing.' },
      { q: 'Should we target only Indian expats?', a: 'They are a good place to start, but most brands need a wider audience to scale. Research shows which groups are most likely to buy.' },
    ],
    metaTitle: 'UAE Market Entry for Indian Brands | Embark',
    metaDescription: 'How Indian D2C and FMCG brands enter the UAE: CEPA, pricing against UAE shelves, the diaspora and beyond, demand tests and a launch run from Dubai.',
    keywords: ['uae market entry for indian companies', 'expand business from india to dubai', 'indian brands in uae', 'india uae cepa'],
  },
  {
    code: 'uk', lang: 'en-gb', name: 'United Kingdom', adj: 'UK', cur: '£',
    h1: 'UAE market entry for UK brands',
    answerLead: 'Embark helps UK brands enter the UAE with a plan built on evidence.',
    facts: ['British brands are well known in the UAE, which helps trust but raises expectations on price and service.', 'The UAE is three hours ahead of the UK in summer and four in winter, so working days overlap.', 'We plan budgets in AED and show them in £ so your finance team can compare.'],
    local: { h: 'What UK brands should plan for', list: [
      { t: 'Retail, franchise or direct', d: 'Many UK brands enter through a retail partner or franchise. Others start online. Each route needs a different plan and different proof.' },
      { t: 'Price against UAE shelves', d: 'Shoppers compare with other international brands already here, not with UK prices.' },
      { t: 'Arabic as well as English', d: 'English goes a long way in the UAE, but Arabic builds trust with Emirati and Arab customers.' },
      { t: 'Seasons that differ', d: 'Summer is the quiet season and Ramadan reshapes the calendar. UK launch timings rarely transfer.' },
    ] },
    faqs: [
      { q: 'Do UK brands need a local partner in the UAE?', a: 'Not always. Many sell online first. Retail and franchise routes usually involve a local partner, who will want proof of demand.' },
      { q: 'Is English enough to sell in the UAE?', a: 'English often leads, but most categories need Arabic too, especially to reach Emirati and Arab shoppers.' },
      { q: 'How do UK and UAE working hours fit?', a: 'The UAE is three or four hours ahead, so most of the UK working day overlaps with ours.' },
    ],
    metaTitle: 'UAE Market Entry for UK Brands | Embark',
    metaDescription: 'How UK brands enter the UAE: retail, franchise or direct routes, pricing against UAE shelves, Arabic content, demand tests and a launch run from Dubai.',
    keywords: ['uae market entry for uk companies', 'expanding uk business to dubai', 'uk brands in uae', 'export to uae from uk'],
  },
  {
    code: 'us', lang: 'en-us', name: 'United States', adj: 'US', cur: 'US$',
    h1: 'UAE market entry for US brands',
    answerLead: 'Embark helps US brands enter the UAE with a go-to-market plan built on evidence.',
    facts: ['The UAE dirham is pegged to the US dollar (about AED 3.67 to US$1), which makes pricing and forecasting simpler.', 'Amazon.ae is a familiar, low-risk way for many US brands to test demand.', 'We plan budgets in AED and show them in US$ so your finance team can compare.'],
    local: { h: 'What US brands should plan for', list: [
      { t: 'Amazon.ae as a test route', d: 'Many US brands already sell on Amazon. A UAE listing can be a fast first test of demand, price and reviews.' },
      { t: 'A smaller, more diverse market', d: 'The UAE is small but very international. Targeting needs to be sharper than in the US.' },
      { t: 'Arabic as well as English', d: 'English goes a long way, but Arabic builds trust with Emirati and Arab customers.' },
      { t: 'Claims and labels', d: 'Supplements, cosmetics and food often need changes to claims and labels for the UAE.' },
    ] },
    faqs: [
      { q: 'Can US brands sell on Amazon.ae?', a: 'Yes, often through a local seller or fulfilment partner. It is a common first test for US brands.' },
      { q: 'Do US product claims work in the UAE?', a: 'Not always. Health, beauty and supplement claims may need changing to meet UAE rules.' },
      { q: 'Is the UAE a good gateway to the Middle East?', a: 'For many brands, yes. It is often the first step before Saudi Arabia, which needs its own plan.' },
    ],
    metaTitle: 'UAE Market Entry for US Brands | Embark',
    metaDescription: 'How US brands enter the UAE: Amazon.ae as a test route, pricing in a dollar-pegged market, claims and labels, demand tests and a launch run from Dubai.',
    keywords: ['uae market entry for us companies', 'expand us business to dubai', 'us brands in uae', 'go to market uae'],
  },
  {
    code: 'australia', lang: 'en-au', name: 'Australia', adj: 'Australian', cur: 'A$',
    h1: 'UAE market entry for Australian brands',
    answerLead: 'Embark helps Australian brands enter the UAE with a plan built on evidence.',
    facts: ['Australian food, beauty and wellness brands have a strong reputation for quality in the UAE.', 'Dubai is a short time difference from Australia compared with Europe or the US, and working hours overlap.', 'We plan budgets in AED and show them in A$ so your finance team can compare.'],
    local: { h: 'What Australian brands should plan for', list: [
      { t: 'Food, beauty and wellness', d: 'Clean, natural and premium positioning travels well, but needs proof on the shelf and in reviews.' },
      { t: 'Registrations and labels', d: 'Food, cosmetics and supplements need UAE registration and labelling, including Arabic, before launch.' },
      { t: 'Price against UAE shelves', d: 'Freight and margins add up. Price against competitors here, not against Australian prices.' },
      { t: 'Seasons reversed', d: 'The UAE summer is the quiet season and Ramadan reshapes the calendar. Plan launches around them.' },
    ] },
    faqs: [
      { q: 'Is the UAE a good market for Australian food and beauty brands?', a: 'Often, yes. Quality perceptions are strong, but competition is high, so test demand and price before committing stock.' },
      { q: 'What registrations do Australian products need in the UAE?', a: 'It depends on the category. Food, cosmetics and supplements need registration and Arabic labelling. Your setup and regulatory partners handle this; we plan the marketing around it.' },
      { q: 'How do Australian and UAE working hours fit?', a: 'Dubai mornings overlap with the Australian afternoon, which makes weekly working sessions easy.' },
    ],
    metaTitle: 'UAE Market Entry for Australian Brands | Embark',
    metaDescription: 'How Australian food, beauty and wellness brands enter the UAE: registrations, pricing against UAE shelves, demand tests and a launch run from Dubai.',
    keywords: ['uae market entry for australian companies', 'export to uae from australia', 'australian brands in dubai'],
  },
  {
    code: 'canada', lang: 'en-ca', name: 'Canada', adj: 'Canadian', cur: 'C$',
    h1: 'UAE market entry for Canadian brands',
    answerLead: 'Embark helps Canadian brands enter the UAE with a plan built on evidence.',
    facts: ['Canadian brands are trusted in the UAE, but most shoppers will not know yours yet.', 'Amazon.ae and Noon are common first channels for consumer brands.', 'We plan budgets in AED and show them in C$ so your finance team can compare.'],
    local: { h: 'What Canadian brands should plan for', list: [
      { t: 'Awareness from zero', d: 'Being Canadian helps trust, but most UAE shoppers will need to discover your brand. Plan for it in budget and creative.' },
      { t: 'Marketplaces first', d: 'Amazon.ae and Noon offer a fast way to test demand before retail or distribution.' },
      { t: 'Arabic as well as English', d: 'English goes a long way, but Arabic builds trust with Emirati and Arab customers.' },
      { t: 'Claims and labels', d: 'Food, cosmetics and supplements need UAE registration and labelling before launch.' },
    ] },
    faqs: [
      { q: 'Is the UAE a good market for Canadian brands?', a: 'For many consumer brands, yes. It is international, English-friendly and a gateway to the wider Gulf.' },
      { q: 'Should Canadian brands start online or in retail?', a: 'Many start on marketplaces to prove demand, then use that proof to win retail or distribution partners.' },
      { q: 'Do you work in Canadian time zones?', a: 'We schedule working sessions to overlap with your morning, which is late afternoon in Dubai.' },
    ],
    metaTitle: 'UAE Market Entry for Canadian Brands | Embark',
    metaDescription: 'How Canadian brands enter the UAE: marketplaces first, building awareness, Arabic content, claims and labels, demand tests and a launch run from Dubai.',
    keywords: ['uae market entry for canadian companies', 'export to uae from canada', 'canadian brands in dubai'],
  },
];
const UAE_BASE = LANDINGS.find(x => x.slug === 'uae-market-entry')!;
for (const h of HOME_MARKETS) {
  LANDINGS.push({
    ...UAE_BASE,
    slug: `uae-market-entry-${h.code}`, path: `/uae-market-entry/${h.code}/`,
    market: { group: 'uae-market-entry', lang: h.lang, name: h.name, xDefault: '/uae-market-entry/' },
    label: `UAE market entry for ${h.adj} brands`, h1: h.h1,
    answer: UAE_BASE.answer.replace('Embark helps brands enter the UAE with a plan built on evidence.', h.answerLead),
    facts: [...h.facts, ...UAE_BASE.facts.slice(1, 4)],
    sections: [h.local, ...UAE_BASE.sections],
    links: [...UAE_BASE.links, { label: 'UAE market entry', href: '/uae-market-entry/', text: 'Our main guide for every brand.' }],
    faqs: [...h.faqs, ...UAE_BASE.faqs.slice(0, 3)],
    metaTitle: h.metaTitle, metaDescription: h.metaDescription, keywords: h.keywords,
  });
}

/* hreflang alternates for a market group, including the global x-default page. */
export const marketAlternates = (group: string) => {
  const g = LANDINGS.filter(x => x.market?.group === group);
  if (!g.length) return [];
  return [...g.map(x => ({ lang: x.market!.lang, href: x.path })), { lang: 'x-default', href: g[0].market!.xDefault }];
};
export const marketGroupFor = (l: Landing) => l.market?.group ?? LANDINGS.find(x => x.market?.xDefault === l.path)?.market?.group;
export const marketVersions = (group: string) => LANDINGS.filter(x => x.market?.group === group);

