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
  'strategy-growth-advisory': {
    signs: [
      'Each appeal is planned on its own, a few weeks before it launches.',
      'Ramadan planning starts in the new year, not months before.',
      'Teams argue over budget because nobody agreed the priorities.',
      'You are not sure which audiences and markets matter most to your growth.',
    ],
    areas: [
      { t: 'Market intelligence and audience research', d: 'We start with where your support comes from today and where it could come from next. That means looking at markets, audiences, programmes and channels side by side, then agreeing where the charity should focus.', points: ['Market and audience opportunity review', 'Audience groups and how each one engages', 'Priorities for the next 12 to 36 months'] },
      { t: 'The annual calendar', d: 'The giving year has fixed moments and unplanned ones. We map Ramadan, Dhul Hijjah and Qurban, winter, year end and weekly giving, and leave room for emergencies, so every team knows what is coming and when.', points: ['A shared 12-month marketing and communications calendar', 'Lead times for creative, pages and approvals', 'An agreed process for emergency communications'] },
      { t: 'Seasonal campaign planning', d: 'The biggest moments deserve the most preparation. We plan them backwards from the first day, phase the messages through the period and decide which programmes lead at each point.', points: ['Campaign ideas and phasing', 'Programme and message priorities', 'Briefs for creative, ambassadors, web and paid media'] },
      { t: 'Budget and investment planning', d: 'We help you decide how much to put behind each period, market and channel, and how to judge whether it was worth it, so budget follows evidence rather than habit.', points: ['Budget split by period, market and channel', 'Expected returns and cost per donor', 'Quarterly reviews to move money where it works'] },
    ],
    measures: [
      { t: 'Results against plan', d: 'By month, campaign, market and channel.' },
      { t: 'Marketing efficiency', d: 'What each campaign cost against what it achieved.' },
      { t: 'Seasonal dependence', d: 'How much of the year rests on one season.' },
      { t: 'Readiness', d: 'Whether pages, creative and teams were ready on time for each big moment.' },
    ],
    platforms: [{ name: 'Google Analytics', icon: 'googleanalytics' }, { name: 'Google Trends', icon: 'google' }, { name: 'Semrush', icon: 'semrush' }, { name: 'Meta', icon: 'meta' }],
    articles: ['ramadan-starts-before-ramadan', 'annual-digital-growth-plan', 'year-round-charity-marketing-calendar', 'strong-brand-not-just-appeals'],
    chapters: ['strategy-calendar', 'giving-periods', 'measure-decide'],
    faqs: [
      { q: 'How far ahead should we plan Ramadan?', a: 'Ideally four to five months. That leaves time to review last year, agree products and prices, brief creative and ambassadors, and have pages and calculators ready before donors start searching.' },
      { q: 'Can you work with the plan we already have?', a: 'Yes. Often the most useful thing is to test an existing plan against last year\'s results and tighten it, rather than start again.' },
      { q: 'Who needs to be involved?', a: 'Usually your leadership, marketing, programmes and finance. Programmes and finance matter because they decide what can be promised and delivered.' },
    ],
  },
  'digital-marketing-performance': {
    signs: [
      'Your ad results look good in the platform but overall results have not grown.',
      'The same budget is achieving less than it used to.',
      'Spend is flat across the year rather than planned around giving periods.',
      'Nobody can say what a campaign really achieved after all costs.',
    ],
    areas: [
      { t: 'Performance strategy', d: 'We agree what paid media is for: reaching new audiences, supporting a seasonal campaign, or growing a market. Each goal needs different campaigns, budgets and measures.', points: ['Goals by period, market and product', 'Audience and channel plan', 'Agreed measures before any money is spent'] },
      { t: 'Campaign planning and buying', d: 'We plan and run campaigns across Meta, Google, YouTube, TikTok and Snapchat, with budgets that rise and fall with the giving calendar.', points: ['Campaign structure and targeting', 'Creative and audience testing', 'Spend phased around Ramadan, Qurban, winter and year end'] },
      { t: 'Digital experience assessment', d: 'Paid media only works if the website works. We assess landing pages and user journeys on a phone as well as a laptop, and recommend what to improve.', points: ['Landing page and journey reviews', 'Mobile experience checks', 'Tracking set up properly across platforms'] },
      { t: 'Measurement and reporting', d: 'We report on ROAS for day-to-day decisions and on ROI for the decisions leadership cares about, including value over time.', points: ['Weekly performance reviews', 'ROI and efficiency by channel', 'Clear recommendations, not just dashboards'] },
    ],
    measures: [
      { t: 'ROAS', d: 'For comparing ads, audiences and creative within a channel.' },
      { t: 'ROI', d: 'What the charity gained after all costs, over a set period.' },
      { t: 'Cost per result', d: 'By channel, market and campaign.' },
      { t: 'Conversion rate', d: 'From landing page to the action the campaign asks for.' },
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
      'You do not appear when people search for the causes you support.',
      'AI assistants give vague or wrong answers about your charity.',
    ],
    areas: [
      { t: 'Organic social', d: 'We plan content every week by market and platform, so each audience sees posts that make sense where they live and how they give.', points: ['Weekly content plans by market', 'Platform-specific formats and timing', 'Links to live campaigns and key pages'] },
      { t: 'Community management', d: 'Comments and messages are where donors ask the questions that decide whether they give. We make sure they get quick, accurate answers, and turn common questions into content.', points: ['Response guidelines and tone', 'Escalation routes to supporter care', 'Questions logged and turned into content'] },
      { t: 'SEO', d: 'We research what donors search for through the year, from Zakat questions to specific appeals, and build or improve the pages that answer them.', points: ['Search research by period and market', 'Product and explainer pages', 'Technical checks on speed and structure'] },
      { t: 'AI search', d: 'More donors now ask AI assistants which charity to trust or how to calculate what they owe. We structure your key pages so those answers describe you accurately.', points: ['Clear, factual answers on key pages', 'Consistent information across the web', 'Regular checks of what assistants say'] },
    ],
    measures: [
      { t: 'Audience growth', d: 'By platform and market, and where it comes from.' },
      { t: 'Meaningful engagement', d: 'Clicks to your website and campaigns, not just likes.' },
      { t: 'Search visibility', d: 'Rankings and traffic for the terms donors use.' },
      { t: 'Response time', d: 'How quickly donors get answers.' },
    ],
    platforms: [{ name: 'Instagram', icon: 'instagram' }, { name: 'Facebook', icon: 'facebook' }, { name: 'TikTok', icon: 'tiktok' }, { name: 'YouTube', icon: 'youtube' }, { name: 'Snapchat', icon: 'snapchat' }, { name: 'Google Search Console', icon: 'googlesearchconsole' }, { name: 'Semrush', icon: 'semrush' }],
    articles: ['how-donors-search', 'ai-search-charity-visibility', 'grow-audience-without-more-paid-media', 'posting-more-does-not-grow-a-charity'],
    chapters: ['organic-social', 'search-visibility', 'paid-and-organic'],
    faqs: [
      { q: 'Does organic social still help a charity grow?', a: 'It rarely delivers the biggest results directly, but it builds the audience and trust that make every paid campaign and appeal work harder.' },
      { q: 'What is AI search visibility?', a: 'Making sure that when donors ask tools such as ChatGPT, Gemini or Google\'s AI answers about your charity or cause, the answer is accurate and includes you.' },
      { q: 'Can you manage several countries?', a: 'Yes. We plan by market, with local versions where language, timing or giving habits differ.' },
    ],
  },
  'creative-content-production': {
    signs: [
      'Campaigns launch with one or two versions because there is no time for more.',
      'New markets get translated content rather than content made for them.',
      'Your designers spend most of their time resizing.',
      'Testing creative feels like a luxury.',
    ],
    areas: [
      { t: 'Brand and campaign creative', d: 'We produce the core creative for each campaign: static posts, carousels, stories and short video, built around one clear message.', points: ['Campaign concepts and headlines', 'Static and motion design', 'Short video edits from field footage'] },
      { t: 'Embark+, our branded content studio', d: 'Embark+ adapts approved creative across audiences, languages, markets and formats, so one brief becomes the full set of versions your channels need.', points: ['One brief, many versions', 'Your brand rules built in', 'Your team approves everything'] },
      { t: 'Market and language adaptation', d: 'Content works better when it reflects where donors live: currency, language, references and timing. We adapt for each market rather than simply translating.', points: ['Local references and currencies', 'Multiple languages, including voiceovers', 'Timing for each market\'s calendar'] },
      { t: 'Production workflow', d: 'We set up a simple process from brief to approval, so content arrives on time and nothing goes live without sign-off.', points: ['Clear briefs and approval steps', 'Shared asset library', 'Planned around the marketing calendar'] },
    ],
    measures: [
      { t: 'Volume and speed', d: 'How many approved pieces, and how quickly.' },
      { t: 'Creative performance', d: 'Which messages and formats perform best.' },
      { t: 'Production cost', d: 'Per piece and per campaign.' },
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
  'audience-engagement-impact': {
    signs: [
      'Supporters ask what their support achieved, and the answer takes weeks.',
      'Field footage arrives but rarely reaches your channels.',
      'New supporters hear nothing until the next campaign.',
      'Questions about Zakat or Sadaqah Jariyah come up again and again.',
    ],
    areas: [
      { t: 'Impact and field stories', d: 'We turn footage and updates from programmes into short videos, photo stories and posts for each market, with dignity and consent at the centre.', points: ['Field updates and proof of delivery', 'Beneficiary stories, told with care', 'A regular flow from programmes to marketing'] },
      { t: 'Supporter education', d: 'Many supporters want to give correctly as well as generously. Clear explainers on Zakat, Fidya, Zakat al-Fitr and Sadaqah Jariyah build confidence and answer questions before they are asked.', points: ['Explainers and guides', 'FAQ content for web and social', 'Answers your supporter care team can reuse'] },
      { t: 'Supporter journeys', d: 'We plan what a supporter hears over time: thank-yous, updates and stories linked to the programmes they care about.', points: ['Welcome and thank-you journeys', 'Updates linked to the programmes they support', 'Seasonal communications'] },
      { t: 'Ambassadors and brand narrative', d: 'Trusted voices carry a charity\'s story into communities it would not otherwise reach. We brief ambassadors and creators, and keep your story consistent wherever people check you.', points: ['Ambassador and creator briefs', 'Brand narrative and key messages', 'Online PR and consistent profiles'] },
    ],
    measures: [
      { t: 'Supporter retention', d: 'Over 12 months and across the year.' },
      { t: 'Engagement with impact content', d: 'Views, saves and shares.' },
      { t: 'Supporter questions', d: 'Fewer repeats, faster answers.' },
    ],
    platforms: [{ name: 'Instagram', icon: 'instagram' }, { name: 'Facebook', icon: 'facebook' }, { name: 'YouTube', icon: 'youtube' }, { name: 'WhatsApp', icon: 'whatsapp' }],
    articles: ['everyday-transparency', 'donor-trust-beyond-the-donation-page', 'relationships-beyond-seasonal-giving'],
    chapters: ['donor-trust', 'trusted-brand'],
    faqs: [
      { q: 'How often should we report back to supporters?', a: 'More often than most charities do. Short, regular updates showing delivery usually do more for trust than a long annual report.' },
      { q: 'How do you handle beneficiary images?', a: 'With your programmes team\'s consent policy and with dignity first. We avoid distressing or staged imagery.' },
      { q: 'Can you help with existing supporter communications?', a: 'Yes. We can review what supporters receive today and suggest where to add, cut or change messages.' },
    ],
  },
  'marketing-technology-operations': {
    signs: [
      'Weekly reporting takes a day to pull together by hand.',
      'Approvals happen over chat and email, and versions get lost.',
      'Each team uses different tools and nobody sees the full picture.',
      'You are not sure your website and tracking are set up properly.',
    ],
    areas: [
      { t: 'Systems and tools review', d: 'We look at the tools your marketing uses today, from analytics to content and project management, and agree what to keep, fix or simplify.', points: ['Current tools and how they connect', 'Gaps and duplication', 'A practical improvement plan'] },
      { t: 'Workflows and automation', d: 'We map how work moves from brief to approval to publication, and automate the repetitive steps where it is safe to do so.', points: ['Brief and approval workflows', 'Automation of repetitive tasks', 'Shared asset libraries'] },
      { t: 'Reporting and dashboards', d: 'We set up reporting that shows leadership what matters each week, in one place, without hours of manual work.', points: ['Agreed measures and definitions', 'Weekly and monthly dashboards', 'Clear commentary and recommendations'] },
      { t: 'Digital infrastructure and team integration', d: 'We assess the website and tracking behind your marketing, and integrate our specialists into your planning and reporting rhythm.', points: ['Website and tracking assessment', 'Content production technology through Embark+', 'Specialists working within your processes'] },
    ],
    measures: [
      { t: 'Time saved', d: 'Hours returned to the team each week.' },
      { t: 'Reporting accuracy', d: 'One agreed set of numbers.' },
      { t: 'Turnaround', d: 'From brief to approved content.' },
      { t: 'Adoption', d: 'Whether the team actually uses the new tools and workflows.' },
    ],
    platforms: [{ name: 'Google Analytics', icon: 'googleanalytics' }, { name: 'Google Search Console', icon: 'googlesearchconsole' }, { name: 'Meta', icon: 'meta' }],
    articles: ['annual-digital-growth-plan', 'more-content-less-pressure'],
    chapters: ['content-operation', 'measure-decide'],
    faqs: [
      { q: 'Do we need new software?', a: 'Not always. Often the biggest gains come from using existing tools better and agreeing clear workflows.' },
      { q: 'Can your specialists work inside our systems?', a: 'Yes. We work within your existing tools, structures and approval processes, and your team keeps ownership of the accounts and data.' },
      { q: 'How does Embark+ fit in?', a: 'Embark+ is our content production technology. It can sit within your workflow to produce and adapt approved creative at scale.' },
    ],
  },
};
