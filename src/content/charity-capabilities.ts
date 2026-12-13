// Deeper content for the six charity capability pages. Practical guidance only: no client figures.
export type CapDeep = {
  signs: string[];
  areas: { t: string; d: string; points: string[] }[];
  measures: { t: string; d: string }[];
  platforms: { name: string; icon?: string }[];
  articles: string[];
  chapters: string[];
  faqs: { q: string; a: string }[];
};

export const CAP_DEEP: Record<string, CapDeep> = {
  'donor-growth-strategy': {
    signs: [
      'Each appeal is planned on its own, a few weeks before it launches.',
      'Ramadan planning starts in the new year, not months before.',
      'Teams argue over budget because nobody agreed the priorities.',
      'You are not sure which products and markets bring in most of your income.',
    ],
    areas: [
      { t: 'Growth strategy', d: 'We start with where your income comes from today and where it could come from next. That means looking at products, markets, donor groups and channels side by side, then agreeing where the charity should focus.', points: ['Income review by product, market and channel', 'Donor groups and how each one gives', 'Priorities for the next 12 to 36 months'] },
      { t: 'The annual calendar', d: 'The giving year has fixed moments and unplanned ones. We map Ramadan, Dhul Hijjah and Qurban, winter, year end and weekly giving, and leave room for emergencies, so every team knows what is coming and when.', points: ['A shared 12-month donor growth and marketing calendar', 'Lead times for creative, pages and approvals', 'An agreed process for emergency appeals'] },
      { t: 'Giving periods and campaigns', d: 'The biggest moments deserve the most preparation. We plan them backwards from the first day, phase the messages through the period and decide which products lead at each point.', points: ['Campaign ideas and phasing', 'Product and price-point plans', 'Briefs for creative, ambassadors, web and paid media'] },
      { t: 'Budget and investment planning', d: 'We help you decide how much to put behind each period, market and channel, and how to judge whether it was worth it, so budget follows evidence rather than habit.', points: ['Budget split by period, market and channel', 'Expected returns and cost per donor', 'Quarterly reviews to move money where it works'] },
    ],
    measures: [
      { t: 'Income against plan', d: 'By month, appeal, market and channel.' },
      { t: 'Cost per donor', d: 'Everything spent, divided by the donors it brought in.' },
      { t: 'Share of income by giving period', d: 'So you can see how dependent you are on one season.' },
      { t: 'Readiness', d: 'Whether pages, creative and teams were ready on time for each big moment.' },
    ],
    platforms: [{ name: 'Google Analytics', icon: 'googleanalytics' }, { name: 'Google Trends', icon: 'google' }, { name: 'Semrush', icon: 'semrush' }, { name: 'Meta', icon: 'meta' }],
    articles: ['ramadan-starts-before-ramadan', 'annual-digital-growth-plan', 'year-round-charity-marketing-calendar', 'strong-brand-not-just-appeals'],
    chapters: ['strategy-calendar', 'giving-periods', 'measure-decide'],
    faqs: [
      { q: 'How far ahead should we plan Ramadan?', a: 'Ideally four to five months. That leaves time to review last year, agree products and prices, brief creative and ambassadors, and have pages and calculators ready before donors start searching.' },
      { q: 'Can you work with the plan we already have?', a: 'Yes. Often the most useful thing is to test an existing plan against last year\'s results and tighten it, rather than start again.' },
      { q: 'Who needs to be involved?', a: 'Usually your leadership, donor growth, programmes and finance. Programmes and finance matter because they decide what can be promised and delivered.' },
    ],
  },
  'performance-roi': {
    signs: [
      'Your ad results look good in the platform but income has not grown.',
      'The same budget is bringing in fewer donations than it used to.',
      'Spend is flat across the year rather than planned around giving periods.',
      'Nobody can say what a new donor costs, or whether they give again.',
    ],
    areas: [
      { t: 'Performance strategy', d: 'We agree what paid media is for: recruiting new donors, bringing in donors in a giving period, or growing a market. Each goal needs different campaigns, budgets and measures.', points: ['Goals by period, market and product', 'Audience and channel plan', 'Agreed measures before any money is spent'] },
      { t: 'Campaign planning and buying', d: 'We plan and run campaigns across Meta, Google, YouTube, TikTok and Snapchat, with budgets that rise and fall with the giving calendar.', points: ['Campaign structure and targeting', 'Creative testing by appeal and price point', 'Spend phased around Ramadan, Qurban, winter and year end'] },
      { t: 'Conversion and the donation journey', d: 'Paid media only works if the page converts. We look at landing pages, donation forms and payment steps on a phone, and fix what loses donors.', points: ['Landing page and form reviews', 'Testing donation values and defaults', 'Tracking set up properly across platforms'] },
      { t: 'Measurement and reporting', d: 'We report on ROAS for day-to-day decisions and on ROI for the decisions leadership cares about, including what donors go on to give.', points: ['Weekly performance reviews', 'ROI and cost per donor by channel', 'Clear recommendations, not just dashboards'] },
    ],
    measures: [
      { t: 'ROAS', d: 'For comparing ads, audiences and creative within a channel.' },
      { t: 'ROI', d: 'What the charity gained after all costs, over a set period.' },
      { t: 'Cost per new donor', d: 'By channel, market and appeal.' },
      { t: 'Second gift rate', d: 'How many paid-recruited donors give again.' },
      { t: 'Conversion rate', d: 'From landing page to completed gift.' },
    ],
    platforms: [{ name: 'Meta', icon: 'meta' }, { name: 'Google Ads', icon: 'googleads' }, { name: 'YouTube', icon: 'youtube' }, { name: 'TikTok', icon: 'tiktok' }, { name: 'Snapchat', icon: 'snapchat' }, { name: 'Google Analytics', icon: 'googleanalytics' }],
    articles: ['roi-vs-roas', 'strong-roas-weak-strategy', 'donor-value-beyond-first-donation'],
    chapters: ['paid-and-organic', 'roi-roas', 'measure-decide'],
    faqs: [
      { q: 'Why is our return on ad spend falling?', a: 'Common reasons include rising ad costs, tired creative, audiences that have been reached many times, and tracking that no longer sees every gift. We look at each before recommending changes.' },
      { q: 'Do you manage the ad accounts or advise our team?', a: 'Either. We can run campaigns in your accounts, or review and guide the team that does. The accounts and data stay yours.' },
      { q: 'Will you guarantee a return?', a: 'No. Nobody honest can. We agree the measures with you, report openly every week and move budget towards what works.' },
    ],
  },
  'organic-growth': {
    signs: [
      'Your following grows only when you run ads.',
      'Comments and messages go unanswered during busy periods.',
      'You do not appear when donors search for the causes you support.',
      'AI assistants give vague or wrong answers about your charity.',
    ],
    areas: [
      { t: 'Organic social', d: 'We plan content every week by market and platform, so each audience sees posts that make sense where they live and how they give.', points: ['Weekly content plans by market', 'Platform-specific formats and timing', 'Links to live appeals and supporter campaigns'] },
      { t: 'Community management', d: 'Comments and messages are where donors ask the questions that decide whether they give. We make sure they get quick, accurate answers, and turn common questions into content.', points: ['Response guidelines and tone', 'Escalation routes to donor care', 'Questions logged and turned into content'] },
      { t: 'SEO', d: 'We research what donors search for through the year, from Zakat questions to specific appeals, and build or improve the pages that answer them.', points: ['Search research by period and market', 'Product and explainer pages', 'Technical checks on speed and structure'] },
      { t: 'AI search', d: 'More donors now ask AI assistants which charity to trust or how to calculate what they owe. We structure your key pages so those answers describe you accurately.', points: ['Clear, factual answers on key pages', 'Consistent information across the web', 'Regular checks of what assistants say'] },
    ],
    measures: [
      { t: 'Audience growth', d: 'By platform and market, and where it comes from.' },
      { t: 'Engagement that leads to giving', d: 'Clicks to appeals, not just likes.' },
      { t: 'Search visibility', d: 'Rankings and traffic for the terms donors use.' },
      { t: 'Response time', d: 'How quickly donors get answers.' },
    ],
    platforms: [{ name: 'Instagram', icon: 'instagram' }, { name: 'Facebook', icon: 'facebook' }, { name: 'TikTok', icon: 'tiktok' }, { name: 'YouTube', icon: 'youtube' }, { name: 'Snapchat', icon: 'snapchat' }, { name: 'Google Search Console', icon: 'googlesearchconsole' }, { name: 'Semrush', icon: 'semrush' }],
    articles: ['how-donors-search', 'ai-search-charity-visibility', 'grow-audience-without-more-paid-media', 'posting-more-does-not-grow-a-charity'],
    chapters: ['organic-social', 'search-visibility', 'paid-and-organic'],
    faqs: [
      { q: 'Does organic social still grow donors?', a: 'It rarely brings in the most donors directly, but it builds the audience and trust that make every paid campaign and appeal work harder.' },
      { q: 'What is AI search visibility?', a: 'Making sure that when donors ask tools such as ChatGPT, Gemini or Google\'s AI answers about your charity or cause, the answer is accurate and includes you.' },
      { q: 'Can you manage several countries?', a: 'Yes. We plan by market, with local versions where language, timing or giving habits differ.' },
    ],
  },
  'content-studio': {
    signs: [
      'Appeals launch with one or two versions because there is no time for more.',
      'New markets get translated content rather than content made for them.',
      'Your designers spend most of their time resizing.',
      'Testing creative feels like a luxury.',
    ],
    areas: [
      { t: 'Donor growth creative', d: 'We produce the core creative for each appeal: static posts, carousels, stories and short video, built around one clear message and one clear ask.', points: ['Appeal concepts and headlines', 'Static and motion design', 'Short video edits from field footage'] },
      { t: 'Embark+, our branded content studio', d: 'Embark+ adapts approved creative across donation values, audiences, languages, markets and formats, so one brief becomes the full set of versions your channels need.', points: ['One brief, many versions', 'Your brand rules built in', 'Your team approves everything'] },
      { t: 'Market and language adaptation', d: 'Content works better when it reflects where donors live: currency, language, references and timing. We adapt for each market rather than simply translating.', points: ['Local currencies and donation values', 'Multiple languages, including voiceovers', 'Timing for each market\'s calendar'] },
      { t: 'Production workflow', d: 'We set up a simple process from brief to approval, so content arrives on time and nothing goes live without sign-off.', points: ['Clear briefs and approval steps', 'Shared asset library', 'Planned around the donor growth calendar'] },
    ],
    measures: [
      { t: 'Volume and speed', d: 'How many approved pieces, and how quickly.' },
      { t: 'Creative performance', d: 'Which messages, formats and values bring in the most donors.' },
      { t: 'Production cost', d: 'Per piece and per appeal.' },
      { t: 'Brand consistency', d: 'Checked at every approval.' },
    ],
    platforms: [{ name: 'Instagram', icon: 'instagram' }, { name: 'TikTok', icon: 'tiktok' }, { name: 'YouTube', icon: 'youtube' }, { name: 'Facebook', icon: 'facebook' }, { name: 'Snapchat', icon: 'snapchat' }],
    articles: ['content-engine-year-round-donor-growth', 'more-content-less-pressure', 'charity-brand-recognised-trusted-remembered'],
    chapters: ['content-operation', 'trusted-brand'],
    faqs: [
      { q: 'Is Embark+ just AI-generated content?', a: 'No. Embark+ speeds up concepts, design and adaptation, but people write the briefs, check the work and your team approves every piece before it is used.' },
      { q: 'Can we use our own designers?', a: 'Yes. Many charities use Embark+ alongside their own team, so designers spend more time on new ideas and less on resizing.' },
      { q: 'Which formats do you produce?', a: 'Static posts, carousels, stories and reels, in multiple languages, with voiceovers for reels where needed.' },
    ],
  },
  'trust-communications': {
    signs: [
      'Donors ask where their money went, and the answer takes weeks.',
      'Field footage arrives but rarely reaches your channels.',
      'First-time donors hear nothing until the next appeal.',
      'Questions about Zakat or Sadaqah Jariyah come up again and again.',
    ],
    areas: [
      { t: 'Impact and field stories', d: 'We turn footage and updates from programmes into short videos, photo stories and posts for each market, with dignity and consent at the centre.', points: ['Field updates and proof of delivery', 'Beneficiary stories, told with care', 'A regular flow from programmes to marketing'] },
      { t: 'Donor education', d: 'Many donors want to give correctly as well as generously. Clear explainers on Zakat, Fidya, Zakat al-Fitr and Sadaqah Jariyah build confidence and answer questions before they are asked.', points: ['Explainers and guides', 'FAQ content for web and social', 'Answers your donor care team can reuse'] },
      { t: 'Donor journeys', d: 'We plan what a donor hears after their first gift, and after their tenth: thank-yous, updates and the right next ask at the right time.', points: ['Welcome and thank-you journeys', 'Updates linked to what they gave to', 'Seasonal and regular giving prompts'] },
      { t: 'Reputation and brand narrative', d: 'We help you tell a consistent story about who you are and how you work, and keep it consistent wherever donors check you.', points: ['Brand narrative and key messages', 'Consistent profiles across platforms', 'Online PR and reviews'] },
    ],
    measures: [
      { t: 'Second gift rate', d: 'How many first-time donors give again.' },
      { t: 'Donor retention', d: 'Over 12 months and across giving periods.' },
      { t: 'Engagement with impact content', d: 'Views, saves and shares.' },
      { t: 'Donor questions', d: 'Fewer repeats, faster answers.' },
    ],
    platforms: [{ name: 'Instagram', icon: 'instagram' }, { name: 'Facebook', icon: 'facebook' }, { name: 'YouTube', icon: 'youtube' }, { name: 'WhatsApp', icon: 'whatsapp' }],
    articles: ['everyday-transparency', 'donor-trust-beyond-the-donation-page', 'relationships-beyond-seasonal-giving'],
    chapters: ['donor-trust', 'trusted-brand'],
    faqs: [
      { q: 'How often should we report back to donors?', a: 'More often than most charities do. Short, regular updates showing delivery usually do more for trust than a long annual report.' },
      { q: 'How do you handle beneficiary images?', a: 'With your programmes team\'s consent policy and with dignity first. We avoid distressing or staged imagery.' },
      { q: 'Can you help with an existing donor journey?', a: 'Yes. We can review what donors receive today and suggest where to add, cut or change messages.' },
    ],
  },
  'events-partnerships': {
    signs: [
      'Ambassadors post when they feel like it, not when appeals need them.',
      'Giving platform pages are set up late or not at all.',
      'Events raise awareness but you cannot see which donors they brought in.',
      'You rely on the same few voices to reach every community.',
    ],
    areas: [
      { t: 'Ambassador and creator programmes', d: 'We find people who genuinely fit the charity, onboard them properly and plan their content around the calendar, so their audiences hear the right appeal at the right time.', points: ['Recruitment and onboarding', 'Campaign briefs for every period', 'Weekly content plans and supporter campaign set-up'] },
      { t: 'Giving platforms', d: 'Platforms such as LaunchGood and JustGiving reach donors where they already give. We plan which appeals belong there, set up pages and keep them current.', points: ['Platform strategy', 'Page set-up and updates', 'Supporter campaigns'] },
      { t: 'Events', d: 'From iftars to community events, we plan and promote events so they bring in donations and new supporters, not just attendance.', points: ['Event promotion plans', 'Content before, during and after', 'Follow-up with attendees'] },
      { t: 'Partner and community activation', d: 'Mosques, community groups and businesses can carry an appeal further than paid media. We help you plan and support those relationships.', points: ['Partner briefs and assets', 'Co-branded appeals', 'Tracking the donors each partner brings in'] },
    ],
    measures: [
      { t: 'Donors per ambassador or partner', d: 'So effort goes where it pays back.' },
      { t: 'New donors from partners', d: 'Supporters you would not otherwise reach.' },
      { t: 'Platform income', d: 'By appeal and page.' },
      { t: 'Event return', d: 'What each event brought in against its cost.' },
    ],
    platforms: [{ name: 'LaunchGood' }, { name: 'JustGiving', icon: 'justgiving' }, { name: 'Instagram', icon: 'instagram' }, { name: 'TikTok', icon: 'tiktok' }, { name: 'YouTube', icon: 'youtube' }],
    articles: ['ramadan-donor-growth-calendar', 'relationships-beyond-seasonal-giving', 'grow-audience-without-more-paid-media'],
    chapters: ['events-partnerships', 'giving-periods'],
    faqs: [
      { q: 'How do you choose ambassadors?', a: 'Fit first: people whose values and audience match the charity. Follower numbers matter less than trust and relevance.' },
      { q: 'Do ambassadors get paid?', a: 'That is your decision. Many support a charity voluntarily. Either way, they need clear briefs and support.' },
      { q: 'Which giving platforms do you work with?', a: 'Mainly LaunchGood and JustGiving, and others where they suit your donors.' },
    ],
  },
};
