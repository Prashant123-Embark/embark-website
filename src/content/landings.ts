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
];
