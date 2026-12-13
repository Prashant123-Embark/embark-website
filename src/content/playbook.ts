// The Charity Marketing Playbook. Draft for review. Practical guidance; no client figures.
export type PBlock =
  | { t: 'p'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'check'; title: string; items: string[] }
  | { t: 'questions'; items: string[] }
  | { t: 'table'; title: string; cols: string[]; rows: string[][] }
  | { t: 'note'; text: string };
export type Chapter = { n: string; id: string; title: string; summary: string; body: PBlock[] };

export const PLAYBOOK = {
  slug: 'charity-marketing-playbook',
  title: 'The Charity Marketing Playbook',
  line: 'A practical guide to building a stronger, more connected approach to charity growth.',
  updated: '2026-12-13',
  read: '35 min read',
  intro: [
    'This playbook is for the people who run charity donor growth and communications: chief executives, heads of donor growth, marketing leads and the small teams who do most of the work. It is written from what we have learned working inside a large international charity\'s marketing, and from the questions charity leaders ask us most often.',
    'It is not a list of tactics. Each chapter covers one decision charities face, with frameworks, checklists and questions you can take into your next team meeting. Read it in order, or go straight to the chapter you need.',
  ],
  gateAfter: 2, // number of open chapters
  metaTitle: 'The Charity Marketing Playbook | Free guide | Embark for Charities',
  metaDescription: 'A free, practical guide for charity leaders on brand, donor growth strategy, Ramadan planning, ROI, organic social, content, donor trust, search, partnerships and team structure.',
};

export const CHAPTERS: Chapter[] = [
  {
    n: '01', id: 'growth-challenge', title: 'Understanding the charity growth challenge',
    summary: 'Why charity growth is harder than it looks, and the five things that decide it.',
    body: [
      { t: 'p', text: 'From the outside, donor growth looks simple: an appeal, a photograph and a donate button. Underneath sit pressures that most businesses never face together. A charity sells many different giving products, each with its own donor and timing. It asks people to pay for something they will never receive themselves. It must prove that the money arrived. And it usually does all of this with a small, stretched team.' },
      { t: 'table', title: 'Seven pressures behind every appeal', cols: ['Pressure', 'What it means in practice'], rows: [['Products', 'Dozens of giving options, each with its own rules, price points and donors.'], ['Donors', 'Finding new ones costs money. Keeping them costs attention.'], ['Trust', 'Donors want proof their money arrived, and they want it quickly.'], ['Channels', 'Social, search, email, website, app, ambassadors and platforms all need managing.'], ['Markets', 'Donors in different countries respond to different messages, prices and moments.'], ['Digital experience', 'A slow page or a confusing form loses the gift.'], ['Capability', 'Most charity marketing teams are small and asked to do everything.']] },
      { t: 'h3', text: 'Campaigns bring in donors. Five things decide how many.' },
      { t: 'p', text: 'It is easy to judge a charity\'s marketing by its campaigns. But two charities can run similar campaigns and grow very different amounts. The difference usually comes from five underlying strengths.' },
      { t: 'ul', items: ['Breadth of giving: products for every reason a donor gives, not only emergencies.', 'Trust: clear reporting and visible proof of delivery.', 'Communities: followers, ambassadors and supporters who bring others with them.', 'Reach: being found by new donors in new places, through search, social and partners.', 'Organisational strength: a team with the right skills, plans and tools to keep it all going.'] },
      { t: 'p', text: 'A charity that is strong on all five gets more from every campaign. One that is weak on any of them will find campaigns more expensive and less reliable, however good the creative.' },
      { t: 'h3', text: 'Donors are changing faster than most charities' },
      { t: 'table', title: 'How donor behaviour has shifted', cols: ['', 'What donors were used to', 'What many expect now'], rows: [['Discover', 'Word of mouth, places of worship, events', 'Short video, creators and search'], ['Trust', 'Trust the name', 'See the proof, quickly'], ['Give', 'A form, when there is time', 'A phone, in seconds, at any hour'], ['Choose', 'A few familiar charities', 'Several charities, compared in the same week'], ['Respond', 'One message for everyone', 'Messages that reflect where they live and why they give']] },
      { t: 'check', title: 'Check where you stand', items: ['We know which products and markets bring in most of our income.', 'We know what it costs us to recruit a new donor, roughly, by channel.', 'We know how many first-time donors give again within a year.', 'Our main channels are planned together, not separately.', 'We have the skills we need in-house, or a reliable way to access them.'] },
      { t: 'questions', items: ['Which of the five strengths is weakest for us today?', 'Where are we relying on one channel, one appeal or one season?', 'What would we stop doing if we had to free up a day a week for the team?'] },
    ],
  },
  {
    n: '02', id: 'trusted-brand', title: 'Building a recognisable and trusted charity brand',
    summary: 'Why brand is a donor growth asset, and how to make yours easier to recognise and trust.',
    body: [
      { t: 'p', text: 'Many charities treat brand as a logo and a colour palette, and put their energy into appeals. But strong appeals from an unfamiliar or inconsistent charity work harder for less. A donor who recognises you, and has seen your work before, needs less persuading. A donor who does not will check you first, and may give elsewhere while they do.' },
      { t: 'h3', text: 'What a charity brand has to do' },
      { t: 'ul', items: ['Be recognisable within a second in a crowded feed, on a phone.', 'Signal trust: a charity that is established, accountable and delivers.', 'Carry many appeals without losing its identity. An orphan appeal and a water appeal should both feel like you.', 'Travel across markets and languages without needing to be reinvented each time.'] },
      { t: 'h3', text: 'Consistency beats cleverness' },
      { t: 'p', text: 'The charities donors recognise most easily are rarely the ones with the most inventive campaigns. They are the ones that look and sound the same everywhere: the same logo placement, the same colours, the same type of photography and the same tone of voice, appeal after appeal. Consistency is also a protection. Fraudulent appeals are easier to spot when the real charity is consistent.' },
      { t: 'table', title: 'A simple brand framework', cols: ['Element', 'Questions to settle'], rows: [['Purpose', 'In one sentence, what does the charity exist to do?'], ['Proof', 'What can we show that demonstrates we deliver?'], ['Voice', 'How do we sound? Urgent but never manipulative? Warm but factual?'], ['Look', 'Which colours, type, logo use and photography style are ours?'], ['Founder and faces', 'Who speaks for the charity, and when?'], ['Products', 'How does each giving product sit inside the brand without looking like a separate charity?']] },
      { t: 'h3', text: 'The role of people' },
      { t: 'p', text: 'Donors often trust a person before an organisation. A founder telling the story of why the charity began, a field worker showing a distribution, or an ambassador explaining why they support you can do more for trust than any design system. Decide who your faces are, how often they appear and how their content is planned and approved.' },
      { t: 'h3', text: 'Photography and dignity' },
      { t: 'p', text: 'Charity photography carries a responsibility to the people in it. Images that show real delivery and real people, with consent and dignity, are both more ethical and more convincing than staged or distressing imagery. Agree a photography policy with your programmes team, and make sure the marketing team can get recent, approved footage quickly.' },
      { t: 'check', title: 'Brand consistency checklist', items: ['Our logo, colours and fonts are used the same way on every channel.', 'Every appeal is recognisably ours, even with the logo covered.', 'We have a written tone of voice that new team members and partners can follow.', 'Our name and description are identical on our website, social profiles and platforms.', 'We have a clear photography and consent policy, and a regular supply of field content.'] },
      { t: 'questions', items: ['If a donor saw three of our posts without the logo, would they know they were ours?', 'Which of our appeals looks least like the rest of the charity, and why?', 'What proof of delivery could we show more often?'] },
    ],
  },
  {
    n: '03', id: 'strategy-calendar', title: 'Donor growth strategy and the annual marketing calendar',
    summary: 'Turning targets into a year-long plan that every channel follows.',
    body: [
      { t: 'p', text: 'When channels are planned separately, each one looks busy and the overall result disappoints. Social pushes one appeal, paid media another, the website a third, and the email goes out a week late. When they are planned together, the Zakat post, the search ad, the landing page, the ambassador story and the email all land in the same week. Donors see one clear message several times, and give.' },
      { t: 'h3', text: 'From target to plan' },
      { t: 'ul', items: ['Start with the income target and break it down by product, market and quarter.', 'Look at last year: what brought in the most, what cost the most, and what surprised you.', 'Map the giving moments for your donors: religious and cultural dates, seasons, emergencies, year-end and regular giving.', 'Decide where each channel leads and where it supports.', 'Allocate budget by moment, not evenly by month.'] },
      { t: 'table', title: 'One-page annual plan structure', cols: ['Row', 'What it shows'], rows: [['Giving moments', 'The key dates and seasons for your donors.'], ['Products', 'Which appeals lead at each point in the year.'], ['Markets', 'Which countries you are protecting, growing or testing.'], ['Channels', 'Always-on activity, and where paid peaks sit.'], ['Content', 'The major creative and field-story needs, and when they are due.'], ['Measures', 'What each period should deliver, and how you will judge it.']] },
      { t: 'note', text: 'Keep the annual plan to one page that leadership can read in two minutes. The detail belongs in quarterly and campaign plans underneath it.' },
      { t: 'h3', text: 'Quarterly reviews' },
      { t: 'p', text: 'A plan written in September will be wrong in places by March. Review it every quarter against results, and be willing to move budget and effort. Emergencies will happen. Decide in advance how much of the year\'s budget and team time you hold in reserve for them.' },
      { t: 'check', title: 'Planning checklist', items: ['Income targets broken down by product, market and quarter.', 'A calendar of giving moments agreed with programmes and leadership.', 'One owner for the plan, with authority to coordinate channels.', 'A reserve for emergencies.', 'A quarterly review in the diary.'] },
      { t: 'questions', items: ['Do our channels currently push the same appeal in the same week?', 'Which giving moments do we underuse?', 'Who has the authority to move budget between channels mid-year?'] },
    ],
  },
  {
    n: '04', id: 'giving-periods', title: 'Planning Ramadan and other important giving periods',
    summary: 'Preparing early, planning in phases and following up properly.',
    body: [
      { t: 'p', text: 'Peak giving periods, whether Ramadan, Qurban, Christmas, year-end or a major emergency, concentrate a large share of income into a short time. They reward preparation. Decisions about products, prices, creative, pages and ambassadors made months in advance usually matter more than anything done during the period itself.' },
      { t: 'h3', text: 'Plan backwards' },
      { t: 'table', title: 'Indicative preparation timeline for a major giving period', cols: ['When', 'What to complete'], rows: [['5 months before', 'Review last year. Set targets and priorities.'], ['4 months', 'Agree products, prices and the campaign idea.'], ['3 months', 'Brief creative, ambassadors, partners and the website team.'], ['6 weeks', 'Pages, tools and core content ready for review.'], ['2 weeks', 'Warm-up content live. Paid media tested on small budgets.'], ['After', 'Thank, report back and review within a month.']] },
      { t: 'h3', text: 'Ramadan specifically' },
      { t: 'ul', items: ['Ramadan moves about eleven days earlier each year. Check how this year\'s dates interact with school holidays, seasons and donors\' pay cycles.', 'Treat the last ten nights as a campaign in their own right, with their own budget and creative.', 'Have a Zakat calculator and clear Zakat explainers live well before the last ten nights, when searches rise.', 'Plan Iftar, Fidya, Kaffarah and Zakat al-Fitr content for the moments donors need it.', 'Consider automated nightly giving for the last ten nights, and make it easy to set up.'] },
      { t: 'h3', text: 'Do not neglect the rest of the year' },
      { t: 'p', text: 'Donors who only hear from you in a peak period are harder to bring back next time. Qurban, the Islamic New Year, weekly Friday giving, winter and year-end all give reasons to stay in touch. Charities that stay close to donors all year usually see more donors when the peak arrives.' },
      { t: 'check', title: 'Peak period readiness', items: ['Products and prices agreed for each market.', 'Campaign idea and phases signed off.', 'Landing pages, calculators and donation forms tested on mobile.', 'Ambassador and partner briefs sent, supporter campaigns set up.', 'Daily content plan for the period written.', 'Post-period thank you and impact updates planned.'] },
      { t: 'questions', items: ['What did last year\'s peak teach us that we have not acted on?', 'Are our key pages live and indexed early enough to rank?', 'What will a donor recruited this Ramadan hear from us in the summer?'] },
    ],
  },
  {
    n: '05', id: 'paid-and-organic', title: 'Balancing paid acquisition with organic growth',
    summary: 'Why charities need both, and how to decide the mix.',
    body: [
      { t: 'p', text: 'Paid media is fast and measurable. Organic growth is slow and compounding. Charities that rely only on paid media find costs rising and income falling the moment budgets are cut. Charities that rely only on organic reach struggle to grow beyond the people who already know them. The answer is a deliberate balance that changes through the year.' },
      { t: 'table', title: 'What each does well', cols: ['', 'Paid acquisition', 'Organic growth'], rows: [['Speed', 'Immediate', 'Builds over months'], ['Scale', 'Limited mainly by budget', 'Limited by content, community and time'], ['Cost', 'Rises with competition, especially in peaks', 'Mostly people and content'], ['Durability', 'Stops when spend stops', 'Keeps working'], ['Best for', 'Peaks, emergencies, testing, new markets', 'Trust, community, search, lowering paid costs']] },
      { t: 'h3', text: 'How they help each other' },
      { t: 'ul', items: ['Organic audiences make paid campaigns cheaper: people who already follow you respond better to ads.', 'Paid media can test creative quickly before it becomes organic content.', 'Strong search pages lift conversion from every channel that sends people to them.', 'Ambassadors and creators sit in between: earned reach that still needs planning and support.'] },
      { t: 'h3', text: 'Deciding the mix' },
      { t: 'p', text: 'There is no correct ratio. Decide by moment. In peak periods and emergencies, paid media leads. Between them, invest in the organic work that makes the next peak cheaper: content, community management, search pages and donor communications. Review the split every quarter against cost per donor and new donor numbers.' },
      { t: 'check', title: 'Signs the balance is wrong', items: ['Income falls sharply whenever paid spend is reduced.', 'Paid costs rise every year for the same results.', 'Organic posts get little engagement and no one manages comments.', 'Most new donors come from one platform.'] },
      { t: 'questions', items: ['What share of new donors came from paid media last year?', 'What would happen to income if paid spend were cut by a quarter?', 'What organic work would make next Ramadan cheaper?'] },
    ],
  },
  {
    n: '06', id: 'roi-roas', title: 'Understanding ROI versus ROAS',
    summary: 'Measuring what donor growth really returns, not just what the ad platform reports.',
    body: [
      { t: 'p', text: 'ROAS, return on ad spend, is what ad platforms report: donations credited to ads divided by media spend. ROI, return on investment, is what the charity gained after all the costs of bringing in the donations. Both are useful. Confusing them leads to poor decisions.' },
      { t: 'table', title: 'The difference', cols: ['', 'ROAS', 'ROI'], rows: [['Costs', 'Media only', 'Media, creative, people, fees, donor care'], ['Income', 'What the platform credits to ads', 'All income from the activity, over a set period'], ['Use it to', 'Optimise ads and audiences', 'Decide how much to invest and where']] },
      { t: 'h3', text: 'Why ROAS misleads on its own' },
      { t: 'ul', items: ['It counts only the first gift, not what a donor gives over time.', 'It can claim credit for donors who would have given anyway.', 'It ignores the cost of creative, staff and fees.', 'It favours one-off emergency giving over regular givers who are worth more.'] },
      { t: 'h3', text: 'A practical measurement set' },
      { t: 'ul', items: ['Donation income, by appeal, market and channel.', 'New donors, and cost per new donor.', 'Cost per donor: total costs divided by income.', 'Second gift rate within a set period.', 'Value per donor over their first 12 months.'] },
      { t: 'note', text: 'Agree these measures with your finance team before a campaign starts. It makes reporting simpler and makes donor growth spend easier to explain to trustees.' },
      { t: 'questions', items: ['Which costs are included in the returns we report to leadership?', 'What did last year\'s new donors give in the twelve months after their first gift?', 'Which campaign has a strong ROAS but recruits few donors who return?'] },
    ],
  },
  {
    n: '07', id: 'organic-social', title: 'Building and managing an organic social media presence',
    summary: 'Turning followers into a community that gives.',
    body: [
      { t: 'p', text: 'Organic social is where many donors first meet a charity and where they keep in touch with it. Done well, it builds trust, recruits supporters and lowers the cost of every appeal. Done badly, it becomes a stream of appeals that people scroll past.' },
      { t: 'h3', text: 'Plan by market and platform' },
      { t: 'p', text: 'A single content calendar copied to every platform and country rarely works. Plan weekly by platform and market, with local versions where language, timing or culture make a difference. Decide which markets you are protecting, which you are growing and which you are testing, and allocate effort accordingly.' },
      { t: 'table', title: 'A balanced weekly content mix', cols: ['Type', 'Purpose'], rows: [['Appeals', 'Ask for a specific gift, with one product and one price.'], ['Proof', 'Show delivery: distributions, completed projects, updates.'], ['Stories', 'People helped, field workers, supporters and the founder.'], ['Explainers', 'Answer donor questions: how Zakat works, what Fidya is, how you deliver.'], ['Community', 'Thank supporters, share ambassador posts, respond to comments.']] },
      { t: 'h3', text: 'Community management is not optional' },
      { t: 'p', text: 'Comments and messages are where donors ask whether you are genuine, whether their gift arrived and how to give. Every unanswered question is read by many others. Agree response times, who answers what, and when to escalate to donor care or programmes.' },
      { t: 'h3', text: 'Measure what matters' },
      { t: 'p', text: 'Followers and reach are useful signs, but they are not the goal. Track how organic social contributes to donations, how many donors follow you, and how engaged your audience is in each market. Growth will be uneven across markets. That is normal, and it tells you where to focus.' },
      { t: 'check', title: 'Organic social checklist', items: ['Weekly content plan by platform and market.', 'A mix of appeals, proof, stories, explainers and community content.', 'Comments and messages answered within an agreed time.', 'Links from posts to live appeals and supporter campaigns.', 'Monthly review of growth and contribution by market.'] },
      { t: 'questions', items: ['What share of our posts are appeals, and what share show proof?', 'How quickly do we answer comments today?', 'Which market is growing fastest, and do we know why?'] },
    ],
  },
  {
    n: '08', id: 'content-operation', title: 'Developing a consistent content operation',
    summary: 'Producing enough good content without overloading the team.',
    body: [
      { t: 'p', text: 'Every appeal multiplies into versions: each platform and format, each market and language, each donation value. A charity running ten appeals in five markets can easily need hundreds of pieces a month. Without a system, teams fall behind, cut corners or stop testing.' },
      { t: 'h3', text: 'Build a content engine, not a list of jobs' },
      { t: 'ul', items: ['One brief per appeal, written once, with the product, price points, markets, key message and proof.', 'A library of approved photography, footage and stories, organised by programme and country.', 'Templates that keep the brand consistent and make versions quick to produce.', 'A clear review and approval route, with named people and response times.', 'A regular rhythm: weekly planning, production, review and publishing.'] },
      { t: 'table', title: 'Where content time goes', cols: ['Stage', 'Common bottleneck', 'Fix'], rows: [['Brief', 'Unclear or late briefs', 'A standard brief template, agreed weeks ahead'], ['Assets', 'Waiting for field footage', 'A shared library and a field content routine'], ['Production', 'Repeating the same design in many sizes', 'Templates and tools that adapt versions'], ['Review', 'Too many reviewers, no deadlines', 'Named approvers and a time limit'], ['Publishing', 'Manual posting across markets', 'Scheduled publishing by market']] },
      { t: 'h3', text: 'Where tools help' },
      { t: 'p', text: 'Tools that adapt creative across formats, languages and donation values can remove much of the repetitive work, so the team can spend its time on ideas and stories. Embark+ is our own tool for this. Whatever you use, keep people in control of the brand, the message and the final approval.' },
      { t: 'check', title: 'Content operation checklist', items: ['A brief template every appeal uses.', 'An organised, current library of approved assets.', 'Brand templates for the main formats.', 'Named approvers and deadlines.', 'A weekly content rhythm the whole team knows.'] },
      { t: 'questions', items: ['How many content pieces did we produce last month, and how many did we need?', 'Where does content most often get stuck?', 'How long does it take a field update to become a post?'] },
    ],
  },
  {
    n: '09', id: 'donor-trust', title: 'Improving donor trust and communications',
    summary: 'Reporting back, explaining clearly and keeping the donors you recruit.',
    body: [
      { t: 'p', text: 'Trust is the foundation of charity donor growth. Donors are handing over money for something they will not see delivered themselves. They need reasons to believe it will be, and evidence afterwards that it was. Charities that provide both keep more donors and spend less replacing them.' },
      { t: 'h3', text: 'Trust is built in many places' },
      { t: 'ul', items: ['Before the gift: consistent brand, visible proof of delivery, public answers to questions, a clear explanation of how you work.', 'At the gift: a simple, secure, mobile-friendly donation with clear amounts and no surprises.', 'After the gift: a fast thank you, an update when the project is delivered, and a relevant invitation to give again.'] },
      { t: 'table', title: 'A first 90 days donor journey', cols: ['When', 'What the donor receives'], rows: [['Immediately', 'A thank you that confirms what they gave and what it will do.'], ['First week', 'A short welcome: who you are, how you work, how to contact you.'], ['On delivery', 'Proof that their type of gift was delivered: photos, video, a short update.'], ['30 to 60 days', 'A story from the field, not an appeal.'], ['60 to 90 days', 'A relevant, well-timed invitation to give again.']] },
      { t: 'h3', text: 'Transparency as a routine' },
      { t: 'p', text: 'Make proof of delivery part of every week, not just the annual report. Agree with programmes and finance what can be shared, how quickly field content can reach the marketing team, and who approves it. For religious giving such as Zakat, explain clearly how it is handled and who receives it.' },
      { t: 'check', title: 'Trust checklist', items: ['Our website explains how we deliver and how costs are covered.', 'We share proof of delivery every week.', 'New donors receive a planned sequence of communications.', 'We answer public questions quickly and openly.', 'Zakat handling is explained clearly where relevant.'] },
      { t: 'questions', items: ['What does a new donor hear from us in their first 90 days?', 'How many first-time donors give again within a year?', 'What question do donors ask most often that our website does not answer?'] },
    ],
  },
  {
    n: '10', id: 'search-visibility', title: 'Organic search and AI search visibility',
    summary: 'Being found, and described accurately, when donors look for answers.',
    body: [
      { t: 'p', text: 'Donors search before they give: for causes, for giving types, for answers to religious and practical questions, and for reassurance about the charity itself. Increasingly they ask AI assistants too. Charities that answer these questions clearly are found by donors who have not heard of them yet.' },
      { t: 'h3', text: 'Three kinds of search to plan for' },
      { t: 'table', title: 'Search types and what helps', cols: ['Type', 'Examples', 'What helps'], rows: [['Questions', 'How to calculate Zakat, what is Sadaqah Jariyah', 'Clear explainer pages and tools'], ['Causes and products', 'Sponsor an orphan, water well appeal', 'A dedicated page for each product'], ['Your name', 'Reviews, contact, registration', 'Consistent information and reputation']] },
      { t: 'h3', text: 'Timing matters' },
      { t: 'p', text: 'Search interest follows the giving calendar. Pages need to be published and indexed weeks before demand peaks. Map your giving moments against the pages you have, and fill the gaps early.' },
      { t: 'h3', text: 'Preparing for AI search' },
      { t: 'ul', items: ['State who you are, where you work and how you deliver in plain sentences.', 'Answer one question per section, with the short answer first.', 'Keep your name and details consistent everywhere.', 'Use structured data for your organisation, FAQs and articles.', 'Earn mentions from credible sources donors and machines trust.'] },
      { t: 'note', text: 'No one can guarantee rankings or what an AI assistant will say. What you can do is make accurate information about your charity easy to find and easy to quote.' },
      { t: 'check', title: 'Search checklist', items: ['A page for every main giving product.', 'Explainers for the questions donors ask most.', 'Key seasonal pages live before demand rises.', 'Fast, mobile-friendly pages.', 'Organisation and FAQ structured data in place.'] },
      { t: 'questions', items: ['Do we appear when donors search our ten most important questions?', 'What do AI assistants say about us today?', 'Which giving moment has no page ready?'] },
    ],
  },
  {
    n: '11', id: 'events-partnerships', title: 'Planning events, ambassadors and partnerships',
    summary: 'Reaching donors beyond your own channels, and making it pay back.',
    body: [
      { t: 'p', text: 'Ambassadors, creators, events and giving platforms carry a charity to people its own channels do not reach. A trusted voice in a community can persuade where an ad cannot. But this work only pays back when it is planned and managed as carefully as any campaign.' },
      { t: 'h3', text: 'Ambassadors and creators' },
      { t: 'ul', items: ['Choose people whose audience fits your donors and whose values fit the charity.', 'Onboard them properly: who you are, how you work, what they can and cannot say.', 'Brief them on every campaign, and plan their content with them.', 'Set up their giving pages so their followers can give easily.', 'Track the donors each ambassador brings in, and thank them publicly.'] },
      { t: 'h3', text: 'Giving platforms' },
      { t: 'p', text: 'Platforms such as LaunchGood and JustGiving let supporters give and run their own supporter campaigns. They bring their own audiences and tools, but they need managing: consistent pages, regular updates and a clear link to your main campaigns.' },
      { t: 'h3', text: 'Events' },
      { t: 'p', text: 'Events can bring in significant donations and deepen relationships, but they are expensive in time. Decide what each event is for, whether income, new supporters or major donor relationships, and plan promotion and follow-up before you commit.' },
      { t: 'check', title: 'Partnership checklist', items: ['A written brief and approval process for ambassadors.', 'A content plan for each ambassador around key campaigns.', 'Giving pages set up and tracked.', 'A clear purpose and target for every event.', 'Follow-up planned for everyone who gives through a partner.'] },
      { t: 'questions', items: ['Which of our ambassadors brought in the most donors last year, and why?', 'Are our platform pages consistent with our main brand?', 'What happens to donors recruited at events afterwards?'] },
    ],
  },
  {
    n: '12', id: 'measure-decide', title: 'Measuring performance and deciding what to do next',
    summary: 'A weekly rhythm that turns numbers into decisions.',
    body: [
      { t: 'p', text: 'Most charities have plenty of data. Fewer have a routine that turns it into decisions. A short weekly review that answers three questions, what happened, why and what next, does more good than a dashboard no one reads.' },
      { t: 'table', title: 'A weekly performance review', cols: ['Question', 'What to look at'], rows: [['What happened?', 'Income, new donors and cost per donor against target, by appeal and market.'], ['Why?', 'The two or three changes that explain it: creative, timing, a market, a platform.'], ['What next?', 'The actions for the coming week, with owners.']] },
      { t: 'h3', text: 'Keep the measures few' },
      { t: 'p', text: 'Choose a small set and stick with it: income, new donors, cost per donor, second gift rate and value over time, plus a few channel measures such as reach and engagement. Report them the same way every week so trends are easy to see.' },
      { t: 'h3', text: 'Learn across the year' },
      { t: 'p', text: 'After each major period, write a short review: what worked, what did not, and what you will do differently. These reviews are the most valuable input to next year\'s plan, and they are often never written.' },
      { t: 'check', title: 'Measurement checklist', items: ['A short list of agreed measures.', 'A weekly review with actions and owners.', 'A post-period review after every major campaign.', 'Data from platforms, website and donor database brought together.'] },
      { t: 'questions', items: ['Can we see income by appeal, market and channel every week?', 'What decision did we last change because of the data?', 'Did we write a review after our last major campaign?'] },
    ],
  },
  {
    n: '13', id: 'right-team', title: 'Building the right internal and external team',
    summary: 'Deciding which skills to hold in-house and which to bring in.',
    body: [
      { t: 'p', text: 'Digital donor growth now needs a wide range of skills: strategy, paid media, organic social, community management, content and design, video, SEO, data and donor communications. Few charities can employ specialists in all of them. The question is which to build in-house and which to access from outside.' },
      { t: 'table', title: 'In-house or external?', cols: ['Usually best in-house', 'Often best accessed externally'], rows: [['Ownership of the strategy and the brand', 'Specialist paid media management'], ['Knowledge of programmes and beneficiaries', 'SEO and AI search'], ['Donor care and relationships', 'High-volume content production'], ['Approval and governance', 'Video and design at peak times'], ['Field content gathering', 'Data analysis and reporting setup']] },
      { t: 'h3', text: 'What to look for in an external team' },
      { t: 'ul', items: ['Understanding of donors and how they give, not just marketing.', 'Willingness to work inside your structure and approval processes.', 'Both strategic and execution skills, so plans are carried out.', 'Honest reporting on income and cost, not just platform figures.', 'Respect for donor money and the people your charity serves.'] },
      { t: 'p', text: 'The best arrangements feel like one team. The charity sets direction and keeps ownership of the mission and the brand. The external team brings skills and capacity, joins the planning and answers for the results it is responsible for.' },
      { t: 'check', title: 'Team checklist', items: ['We know which skills we have and which we lack.', 'Someone in-house owns the plan and the brand.', 'External partners join our planning and reporting.', 'Responsibilities are written down and agreed.'] },
      { t: 'questions', items: ['Which skill gap costs us the most today?', 'Where are we paying for work no one owns?', 'If we added one capability next quarter, which would make the biggest difference?'] },
      { t: 'p', text: 'If it would help to have an outside view of where your charity stands, our free Charity Digital Audit and Growth Plan looks at your website, search, social, content, brand and paid acquisition, and sets out what we would prioritise.' },
    ],
  },
];
