// Embark for Charities insights, third set: the problems we see most often in Islamic charity donor growth.
// Drafts for review. No client names, figures or data are used in these articles.
// An article with draft: true is left out of the live site. It still builds on deploy previews and
// branch deploys (SHOW_DRAFTS=true in netlify.toml), so it can be read before it is published.
import type { CharityArticle } from './charity-insights';

const CAP = (slug: string, label: string, text: string) => ({ label, href: `/charity/what-we-do/${slug}/`, text });

export const CH_ARTICLES_PROBLEMS: CharityArticle[] = [
  {
    "slug": "meta-ad-account-problems-charities",
    "title": "Meta ad account restricted? What charities can do",
    "dek": "Rejected appeals, blocked tracking, restricted ad accounts and lost Page access. What causes each on Facebook and Instagram, and what charities can do about it.",
    "topic": "Donor growth performance",
    "date": "2026-12-30",
    "read": "7 min read",
    "fluid": "l-fold-purple",
    "metaTitle": "Meta or Facebook ad account restricted or disabled? Fixes for charities | Embark for Charities",
    "metaDescription": "Charity ads flagged as social issues, donation tracking blocked, ad accounts restricted or disabled, Pages locked. Practical fixes for Facebook and Instagram, based on Meta's rules.",
    "keypoints": [
      "Appeals about refugees, health or conflict can count as social issue ads. Get authorised early, and know that Meta no longer runs these ads in the EU.",
      "Meta can put a charity website in a restricted category, such as religion, nationality or personal hardship, which limits donation tracking. Check your category and measure outside Meta.",
      "Most lockouts start with people: keep two current staff as full admins, with two-factor authentication, and never open a new account to get around a ban."
    ],
    "body": [
      {
        "t": "p",
        "text": "An appeal is rejected two days before Ramadan. A donation campaign stops spending overnight. A Page admin leaves and takes access with them. We see charities run into these problems again and again. The fixes below apply to charity and nonprofit ads on Facebook and Instagram."
      },
      {
        "t": "p",
        "text": "Many of them trace back to a published Meta rule, and knowing which one you have hit is the first step to fixing it. Here are the four we see most often, and what to do about each."
      },
      {
        "t": "h2",
        "text": "1. Your appeal is flagged as a “social issue” ad"
      },
      {
        "t": "p",
        "text": "This is the one that catches humanitarian charities most. Meta treats an ad as a social issue ad if it is about a social issue where it runs. In the US, Meta’s published topic list includes civil and social rights, crime, economy, education, environmental politics, guns, health, immigration, political values and governance, and security and foreign policy."
      },
      {
        "t": "p",
        "text": "An emergency appeal for refugees, a health campaign or a message about a conflict can touch several of those topics at once. If the ad has no “Paid for by” disclaimer, Meta disapproves it. If it is already running, it can be flagged and pulled, then added to the Ad Library."
      },
      {
        "t": "p",
        "text": "What to do:"
      },
      {
        "t": "ul",
        "items": [
          "Get authorised before you need it. Meta requires authorisation from advertisers based in, or targeting, the countries where its social issue rules apply. Complete it, and set up the “Paid for by” disclaimer every such ad must carry. Do this weeks before Ramadan or year-end, not the night before launch.",
          "Know the EU rule. Since 6 October 2025, Meta no longer runs social issue, electoral or political ads in the EU at all, even with authorisation. For EU audiences, build the ad around the help you give, not the issue. Meta’s own examples of eligible ads include “Watch our film on life in a refugee camp”.",
          "Appeal with a reason. If you think the flag is wrong, request a review from the rejected ad and say plainly why the ad is about the charity’s work, not a political position."
        ]
      },
      {
        "t": "h2",
        "text": "2. Your donation tracking stopped working"
      },
      {
        "t": "p",
        "text": "Meta assigns categories to websites and can restrict the data it accepts from some of them. Meta’s help centre lists the restricted categories, which include health and wellness, religion, nationality (including refugee status), personal hardship and economic vulnerability. Many charity websites could fall into one or more of these. Meta can assign a category itself, and you cannot change a category that Meta has assigned, only ask for a review. According to the charity agencies Blue State and Torchbox, these restrictions began rolling out in January 2025."
      },
      {
        "t": "p",
        "text": "Blue State reported in January 2025 that on a restricted site, website audiences for retargeting stop working and several lower-funnel events are switched off. The Donate event still records that a donation happened, but no longer passes its value to Meta. Torchbox reports that, from September 2025, Meta also began blocking custom audiences and conversions built on sensitive data, such as health conditions or financial status."
      },
      {
        "t": "p",
        "text": "What to do:"
      },
      {
        "t": "ul",
        "items": [
          "Check your category. In Events Manager, see which category your website has been given. If Meta assigned one that is wrong, ask Meta to review it, and you will be told the decision by email.",
          "Move to the Donate event. Use Donate or a custom conversion, and check in Events Manager that it fires.",
          "Measure outside Meta. Use reliable UTMs, GA4 and your CRM as the main record of what each campaign raised. If Meta cannot see donation values, its reporting cannot show what you raised.",
          "Build audiences from your own data. Use supporter lists you have permission to use, and add more ways to capture data on your site.",
          "Use on-platform formats. Blue State reports that in-platform lead and donation campaigns are not affected."
        ]
      },
      {
        "t": "h2",
        "text": "3. Your ad account is restricted or disabled"
      },
      {
        "t": "p",
        "text": "When an account is restricted, check Account Quality in Meta Business Suite. It shows the reason and whether you can request a review."
      },
      {
        "t": "p",
        "text": "What to do:"
      },
      {
        "t": "ul",
        "items": [
          "Read the reason first. Find out which ad or policy triggered the restriction before you appeal, and fix that cause.",
          "Clear any unpaid balance. Pay anything outstanding before you appeal, and keep a second payment method on file.",
          "Appeal once, clearly. Give the account ID and say what you have changed.",
          "Do not open a new account to get around a ban. Meta’s policy bars attempts to create new business assets after earlier ones were restricted, and says advertisers who do this may face advertising restrictions."
        ]
      },
      {
        "t": "h2",
        "text": "4. You are locked out of your Page or business portfolio"
      },
      {
        "t": "p",
        "text": "This one usually starts with people, not policy. A former staff member, a volunteer or an old agency is still the only full admin. Or an admin’s personal profile gets hacked, and every asset connected to it goes with it."
      },
      {
        "t": "p",
        "text": "What to do:"
      },
      {
        "t": "ul",
        "items": [
          "Keep at least two full admins. Both should be current staff on your business portfolio.",
          "Turn on two-factor authentication for every admin. Use an authenticator app.",
          "Review access every quarter. Remove people and agencies who no longer work with you.",
          "Verify the business. Make sure your charity’s legal name and address match your registration documents exactly.",
          "If an account is hacked, start at facebook.com/hacked from the affected profile."
        ]
      },
      {
        "t": "h2",
        "text": "Before your next campaign"
      },
      {
        "t": "ul",
        "items": [
          "Authorisation for social issue ads is done for every country you target.",
          "No social issue ads are aimed at EU audiences.",
          "Your domain category in Events Manager is checked.",
          "The Donate event fires, and UTMs feed GA4 and your CRM.",
          "Two current staff are full admins, both with two-factor authentication.",
          "Two payment methods are on file, with no unpaid balance.",
          "Business verification details match your registration."
        ]
      },
      {
        "t": "h2",
        "text": "How Embark can help"
      },
      {
        "t": "p",
        "text": "We work with charities on their paid and organic growth, and Meta accounts are part of that work every week. We add to your team, we don’t replace it. That means we can sort out access and authorisation, rebuild tracking around Meta’s data rules, and plan campaigns so Ramadan does not start with a rejected appeal."
      },
      {
        "t": "p",
        "text": "If your Meta accounts are holding your fundraising back, start with our free Charity Digital Audit and Growth Plan. We’ll look at your accounts, tracking and campaigns, and tell you what to fix first."
      },
      {
        "t": "h2",
        "text": "Sources"
      },
      {
        "t": "ul",
        "items": [
          "Meta, Ads about social issues, elections or politics (transparency.meta.com)",
          "Meta, Ending political, electoral and social issue advertising in the EU (about.fb.com, July 2025, updated 6 October 2025)",
          "Meta, Evading enforcement (transparency.meta.com)",
          "Meta, Prohibiting social issue, electoral and political ads in the EU (advertiser notice, 2025)",
          "Social Media Today, Meta outlines political ad restrictions (US topic list)",
          "Meta, About data source categories in Meta Events Manager (Meta Business Help Centre)",
          "Blue State, New year, new Meta data sharing challenges",
          "Torchbox, Meta advertising changes for charities"
        ]
      }
    ],
    "next": { "label": "Get your free audit and growth plan", "href": "/charity/assessment/", "text": "Our free Charity Digital Audit and Growth Plan looks at your accounts, tracking and campaigns." }
  },
  {
    "slug": "targeting-the-untargetable",
    "title": "Targeting the untargetable",
    "dek": "Most ad platforms do not give you a Muslim tick-box. Here is how Islamic charities reach Muslim donors at scale through behaviour, media and creative.",
    "topic": "Donor growth performance",
    "date": "2026-12-18",
    "read": "7 min read",
    "fluid": "l-drift-midnight",
    "metaTitle": "Targeting the untargetable: reaching Muslim donors at scale | Embark for Charities",
    "metaDescription": "Ad platforms do not allow religious targeting. The donor behaviours, media strategies and creative that help Islamic charities reach Muslim donors at scale, all year round.",
    "keypoints": [
      "No major ad platform lets a charity target people by religion. A tick-box was never a good description of a donor anyway.",
      "Muslim donors can be reached at scale through what they do: how they give Zakat, Sadaqah and Qurbani, what they search for, watch and listen to, and when.",
      "Creative now does much of the targeting. Appeals that feel recognisable, specific and trustworthy find the right donors faster than any setting in an ad account."
    ],
    "body": [
      {
        "t": "p",
        "text": "Sooner or later, every Islamic charity's digital plan runs into the same question. Where is the Muslim tick-box? There isn't one. Meta removed detailed targeting options that referred to religion in January 2022, and Google treats religious belief as a sensitive category that advertisers cannot use for personalised ads. Most other platforms follow similar rules, and they apply to charities just as they do to brands."
      },
      {
        "t": "p",
        "text": "For fundraising teams used to thinking in terms of \"Muslim donors\", that can feel like losing the one setting that mattered. We think it is closer to the opposite. Muslims are around a quarter of the world's population, and a donor in Birmingham, a family in Dubai and a student in Toronto have a faith in common and very different lives, habits and reasons for giving. A single label was never going to describe them well."
      },
      {
        "t": "quote",
        "text": "The tick-box was never the strategy. Being relevant to the right donors is."
      },
      {
        "t": "p",
        "text": "So how does a charity reach Muslim donors at scale without religious targeting? In our experience it comes down to three things: understanding giving behaviour, choosing media by intent and context, and letting the creative do more of the work."
      },
      {
        "t": "h2",
        "text": "Start with how people give, not what they believe"
      },
      {
        "t": "p",
        "text": "Faith shapes giving in ways that show up in clear, visible behaviour. Those behaviours can be planned around, and none of them require anyone to declare anything. A useful first step is to list the ones that matter for your charity."
      },
      {
        "t": "ul",
        "items": [
          "Obligations with a calendar: Zakat, often calculated and paid in Ramadan; Zakat al-Fitr before Eid; Qurbani in Dhul Hijjah; Fidya and Kaffarah when fasts are missed.",
          "Voluntary giving: Sadaqah, Sadaqah Jariyah projects such as water wells and schools, Aqiqah, and giving in someone's memory.",
          "Weekly and seasonal rhythms: Friday giving, the last ten nights of Ramadan, the first ten days of Dhul Hijjah and the Day of Arafah.",
          "Search: donors actively look for Zakat calculators, Qurbani prices, Fidya amounts and ways to give to a specific emergency.",
          "Media and community: Islamic lectures, Quran recitation and nasheeds on YouTube, faith podcasts, prayer-time and Quran apps, community TV and radio, and the mosque.",
          "Language and place: Arabic, Urdu, Bengali, Turkish, Somali, Malay and other languages, and the cities and neighbourhoods where communities live."
        ]
      },
      {
        "t": "p",
        "text": "None of these signals is a perfect stand-in for faith, and they should not be treated as one. You are not trying to label people. You are trying to show up where donors are already thinking about giving, with an appeal that answers the question in their head."
      },
      {
        "t": "chart",
        "kind": "compare",
        "title": "Targeting a label versus reaching through behaviour",
        "note": "Our view of the two approaches.",
        "cols": [
          "",
          "Targeting a label",
          "Reaching through behaviour"
        ],
        "rows": [
          [
            "What it relies on",
            "A setting that platforms no longer offer",
            "How donors give, search, watch and gather"
          ],
          [
            "Who it reaches",
            "Everyone with the label, ready to give or not",
            "Donors at the moment they are deciding"
          ],
          [
            "Creative",
            "One appeal for a whole faith",
            "Appeals that fit an obligation, a moment or a cause"
          ],
          [
            "Durability",
            "Breaks when platform rules change",
            "Holds up across platforms and years"
          ]
        ]
      },
      {
        "t": "h2",
        "text": "Media strategies that work at scale"
      },
      {
        "t": "p",
        "text": "Once the behaviours are clear, the media plan follows from them. These are the approaches we use most often, usually in combination."
      },
      {
        "t": "p",
        "text": "Search intent first. Search is where religious obligation becomes visible without anyone being labelled. Someone typing \"Zakat calculator\", \"Qurbani 2027\" or \"how much is Fidya\" has told you exactly what they need. Paid search on these terms, backed by pages that answer the question properly, is often the most efficient donor acquisition a charity has. Bid on the obligation and the cause, not only on your own name."
      },
      {
        "t": "p",
        "text": "Context next. Place appeals next to the content donors already choose: lectures and recitation channels on YouTube, faith and family podcasts, Islamic lifestyle publishers and app networks that carry prayer times or Quran reading. Contextual buying does not depend on personal data, and an appeal that matches what someone is watching feels far less intrusive."
      },
      {
        "t": "p",
        "text": "Interests and causes, tested rather than assumed. Platforms still allow targeting by interests such as humanitarian causes, specific countries and regions, education or water. Some sit very close to your donors and some only look as if they do. Test them against each other and against broad targeting, keep what earns its place, and check what each platform currently allows before building a plan around it."
      },
      {
        "t": "p",
        "text": "Geography and language. Location targeting by city or area does a lot of work for charities with strong community roots. Appeals in Arabic, Urdu, Bengali or Somali can reach donors who rarely see themselves in English-only fundraising. Running the same appeal in two or three languages is often a cheaper way to scale than adding another channel."
      },
      {
        "t": "p",
        "text": "Timing. Giving follows the calendar. Activity moves late into the night in Ramadan, peaks across the last ten nights, and rises again in the first ten days of Dhul Hijjah. Fridays carry their own rhythm all year. Scheduling budgets and messages around these moments costs nothing and frequently raises more."
      },
      {
        "t": "p",
        "text": "Your own donors. A consented donor list is the strongest signal any charity has. Use it to build lookalike or similar audiences, and to show the platform what a valuable donor looks like, ideally someone who gave more than once, not just anyone who clicked. Buying systems such as Meta's Advantage+ and Google's Performance Max are built to find more people like your best donors, provided you feed them good data and good creative."
      },
      {
        "t": "p",
        "text": "Communities and trusted voices. Trust travels through people. Mosques, university Islamic societies, community events, scholars, ambassadors and creators who share your donors' values reach people no algorithm will. Pick partners for credibility, not follower counts, and be clear and accurate about what each appeal funds."
      },
      {
        "t": "h2",
        "text": "Let the creative do the targeting"
      },
      {
        "t": "p",
        "text": "On most platforms today, the creative is the targeting. The system shows an appeal to a small group, learns who stops, engages and gives, then finds more people like them. An appeal that feels made for a particular donor will find that donor faster than any setting in the account."
      },
      {
        "t": "p",
        "text": "That puts a lot of weight on getting the creative right. What we see work:"
      },
      {
        "t": "ul",
        "items": [
          "Specifics, not symbols. A crescent and a lantern do not make an appeal relevant. A clear Zakat-eligible label, a Qurbani price, a named project and a delivery date do.",
          "Proof and transparency. Show where the money goes, how quickly, and who confirms it. Donors who give out of obligation want to know it was fulfilled properly.",
          "Dignity for the people you serve. Real stories told with respect connect better and last longer than images designed only to shock.",
          "Accurate religious references. If an appeal quotes the Quran or a hadith, check it with a qualified scholar. Donors notice errors, and they remember them.",
          "The right language and tone. Native Arabic, Urdu or Bengali copy rather than translation, and music and imagery chosen with your donors in mind.",
          "Several versions. Different donors respond to different stories. Give the platform a range of appeals and let the results show which reaches whom."
        ]
      },
      {
        "t": "p",
        "text": "One rule is worth knowing before anyone writes a headline. Meta's advertising standards do not allow ads that assert or imply a person's religion. A line such as \"Are you a Muslim? Pay your Zakat today\" is likely to be rejected, and it reads badly even where it is allowed. Speak about the obligation and the impact instead. \"Calculate your Zakat and see exactly where it goes\" says the same thing without labelling the reader."
      },
      {
        "t": "quote",
        "text": "Talk about the giving, not the giver. The right donors will recognise themselves."
      },
      {
        "t": "h2",
        "text": "Relevance all year, not one month"
      },
      {
        "t": "p",
        "text": "Ramadan is the busiest and most expensive time of year to advertise. Charities that only appear then are competing with every other appeal at once, and then disappear for the other eleven months. The giving calendar is much fuller than that: Dhul Hijjah and Qurbani, the Islamic new year, winter appeals, emergencies, Sadaqah Jariyah projects, and every Friday."
      },
      {
        "t": "p",
        "text": "Being present across those moments builds familiarity, so that when Ramadan comes round your charity is already known and trusted. It also spreads spend into periods when attention is cheaper. With Ramadan 2027 expected to begin in early February, now is the time to plan both the month itself and what comes after it."
      },
      {
        "t": "chart",
        "kind": "flow",
        "title": "Reaching donors without a tick-box",
        "note": "How we approach it.",
        "steps": [
          {
            "label": "Map",
            "text": "List the giving behaviours, searches, languages and moments that matter for your appeals."
          },
          {
            "label": "Choose",
            "text": "Pick the search terms, contexts, communities and channels where those behaviours show up."
          },
          {
            "label": "Create",
            "text": "Make several versions of each appeal, built on specifics, proof and dignity."
          },
          {
            "label": "Learn",
            "text": "Test, keep what raises the most for each pound, and refresh before results fade."
          }
        ]
      },
      {
        "t": "h2",
        "text": "Measuring whether you reached the right donors"
      },
      {
        "t": "p",
        "text": "Without a religion field in the dashboard, you cannot report the share of Muslim donors reached, and you should not try to infer it. Measure what matters instead. Look at cost per new donor and second gift rate by search term, context, language, region and creative version. Track how many people use your Zakat calculator and then give. Watch searches for your charity's name alongside terms such as Zakat and Qurbani. And read the comments, because communities are quick to say when a charity has got it right, and quicker when it has not."
      },
      {
        "t": "h2",
        "text": "Where to start"
      },
      {
        "t": "ul",
        "items": [
          "Write down the five giving behaviours that connect your appeals to your donors' lives.",
          "Audit your media plan for search intent, context, language and timing, not just platform targeting.",
          "Review your appeals for symbols without substance, and for any line that labels the reader.",
          "Plan beyond Ramadan, with at least three other giving moments in the year.",
          "Agree how you will measure success, including second gifts, before the campaign starts."
        ]
      },
      {
        "t": "p",
        "text": "Reaching Muslim donors at scale was never really about a tick-box. It is about understanding how people give well enough to be there, with the right appeal, at the moment they decide. If you would like a second pair of eyes on your audiences, media or appeals, our free Charity Digital Audit and Growth Plan is a good place to start."
      }
    ],
    "next": CAP('digital-marketing-performance', 'Digital Marketing & Performance', 'How we plan audiences, media and creative for donor growth.')
  },
  {
    slug: 'why-charity-ad-costs-keep-rising',
    title: 'Why every pound raised from paid ads is costing your charity more',
    dek: 'Falling returns on paid media rarely have one cause. Here is how to find the real ones before you cut the budget.',
    topic: 'Donor growth performance', date: '2026-12-15', read: '7 min read', fluid: 'l-loop-midnight',
    metaTitle: 'Why charity ad costs keep rising, and what to check | Embark for Charities',
    metaDescription: 'Paid ads raising less for every pound spent? The usual causes of falling ROAS for charities, where to look for each, and what to fix first.',
    keypoints: [
      'Falling returns usually come from several small problems at once, not one big one.',
      'Check tracking first. A broken measurement setup can look exactly like a failing campaign.',
      'Fix creative, audiences and the donation journey before deciding the channel has stopped working.',
    ],
    body: [
      { t: 'p', text: "It is one of the most common conversations we have with charity leaders. Two or three years ago, paid social and search brought in a healthy return. Now the same budget raises noticeably less, every peak season feels more expensive than the last, and nobody can say exactly why." },
      { t: 'p', text: "The instinct is to blame the platforms or to cut spend. Sometimes that is right. More often, the decline is the sum of several smaller problems that have built up quietly, and most of them can be fixed." },
      { t: 'h2', text: 'Rule out measurement before anything else' },
      { t: 'p', text: "Before you judge the campaigns, make sure you can trust the numbers. Cookie consent banners, browser privacy changes and changes to a donation platform can all stop donations being reported back to Meta or Google. When that happens, the platforms see fewer results, their algorithms optimise on less information, and the reported return falls even if real income has held up." },
      { t: 'p', text: "A simple test: compare the donations your payment system recorded from paid traffic last month with what the ad platforms reported. If the gap has widened over time, part of your falling ROAS is a tracking problem, not a performance problem." },
      { t: 'h2', text: 'The usual causes, and where to look' },
      { t: 'chart', kind: 'compare', title: 'Common causes of falling returns', note: 'A diagnostic guide based on what we see in charity accounts. Not measured data.', cols: ['What you notice', 'Likely cause', 'Where to check'], rows: [
        ['Results drop a few weeks into a campaign', 'Creative fatigue: the same people have seen the same ads too often', 'Frequency and click-through rate by ad over time'],
        ['Costs rise most in Ramadan and emergencies', 'More charities bidding for the same audiences at the same moment', 'Cost per thousand impressions by week, year on year'],
        ['Strong search results, flat total income', 'Paid search taking credit for people already looking for your name', 'Share of spend and income on brand terms'],
        ['Plenty of clicks, few donations', 'Friction on the donation page or at checkout', 'Page speed, mobile drop-off and payment errors'],
        ['Results fell after a tracking or website change', 'Donations no longer reported back to the platforms', 'Platform conversions against payment records'],
      ] },
      { t: 'h2', text: 'Creative wears out faster than most plans allow' },
      { t: 'p', text: "In the weeks around Ramadan, a donor can see the same appeal from the same charity many times a day. Response drops long before the team gets bored of the ad. Charities that hold returns steady tend to plan creative in volume: several versions of each appeal, refreshed on a schedule, with new field footage ready to go in when the numbers start to slip." },
      { t: 'h2', text: 'The audience may be smaller than it looks' },
      { t: 'p', text: "Many charities target the same interests, the same lookalike audiences and the same markets as everyone else in the sector. As more organisations compete for the same donors, costs rise for all of them. Testing new markets, broader audiences with strong creative, and causes that are less crowded can often bring costs back down." },
      { t: 'quote', text: 'A falling return is a symptom. Cutting the budget treats the symptom and leaves the cause in place.' },
      { t: 'h2', text: 'Look past the ad itself' },
      { t: 'p', text: "Paid media is often judged on its own, but the return depends on everything after the click. A slow page on a mobile phone, a donation form that asks for too much, a price point that does not match the appeal, or a checkout that fails for one currency can all reduce what the ads raise. These are usually cheaper to fix than buying more traffic." },
      { t: 'h2', text: 'A sensible order of work' },
      { t: 'chart', kind: 'flow', title: 'Diagnosing falling returns', note: 'The order we recommend. Each step makes the next one more reliable.', steps: [
        { label: 'Measurement', text: 'Confirm platforms and payment records agree.' },
        { label: 'Brand search', text: 'Separate donations you would have had anyway.' },
        { label: 'Creative', text: 'Check fatigue and plan a refresh cycle.' },
        { label: 'Audiences', text: 'Test new markets and broader targeting.' },
        { label: 'Journey', text: 'Fix page speed, forms and payment errors.' },
      ] },
      { t: 'h2', text: 'Questions to ask before you cut spend' },
      { t: 'ul', items: [
        'Do the platform figures and our payment records still match as closely as they did a year ago?',
        'How much of our reported return comes from people searching for our own name?',
        'How often are our ads refreshed, and how many versions of each appeal are running?',
        'What does our cost per new donor look like, not just our return on spend?',
        'What happens to conversion on the donation page when traffic arrives from a phone?',
      ] },
      { t: 'p', text: "Answering these honestly often shows that the channel still works, but the way it is being run has not kept up with the competition. That is good news, because it can be fixed." },
    ],
    next: CAP('digital-marketing-performance', 'Digital Marketing & Performance', 'How we review and recover paid media for charities.'),
  },
  {
    slug: 'agency-results-dont-match-your-dashboard',
    title: "Why your agency's results don't match your own dashboard",
    dek: 'When the ad report and the finance figures disagree, both can be telling the truth. The problem is that nobody agreed which question each one answers.',
    topic: 'Donor growth performance', date: '2026-12-15', read: '7 min read', fluid: 'l-drift-purple',
    metaTitle: 'Charity marketing attribution: when reports disagree | Embark for Charities',
    metaDescription: "Why agency and platform results rarely match a charity's own income figures, what causes the gap, and how to agree one set of numbers leadership can trust.",
    keypoints: [
      'Ad platforms, analytics tools and payment systems each count donations differently. Some gap is normal.',
      'Meta and Google can both claim the same gift, so adding their figures together overstates results.',
      'Agree one source of truth for income, reconcile it monthly, and test what paid media really adds.',
    ],
    body: [
      { t: 'p', text: "The agency report says paid media raised a strong return last month. The finance team's figures, or the chief executive's own dashboard, show something much more modest. Meetings turn into arguments about whose number is right, and decisions about next Ramadan's budget get made on instinct." },
      { t: 'p', text: "This is one of the most common problems we see in charity marketing, and it is rarely about anyone being dishonest. Different tools measure different things. Until the charity agrees which number answers which question, the gap will keep causing friction." },
      { t: 'h2', text: 'Why the numbers differ' },
      { t: 'chart', kind: 'compare', title: 'Who counts what', note: 'A simplified comparison. Exact settings vary by account.', cols: ['Source', 'What it counts', 'Why it can run high or low'], rows: [
        ['Meta Ads', 'Donations after someone clicked or saw an ad, within a set window', 'Can credit views, and gifts that would have happened anyway'],
        ['Google Ads', 'Donations after an ad click, within its own window', 'Brand search often takes credit for loyal donors'],
        ['Google Analytics', 'Usually the last channel before the donation', 'Loses visitors who decline cookies or switch devices'],
        ['Payment or CRM system', 'Money actually received', 'Accurate on income, weak on where the donor came from'],
      ] },
      { t: 'p', text: "Each platform decides for itself whether an ad deserves credit. If a donor saw an Instagram ad on Monday, searched for the charity on Wednesday and clicked a Google ad before giving, both Meta and Google may report the same donation. Add the two reports together and the charity appears to have raised more than it did." },
      { t: 'p', text: "Meanwhile, consent banners and privacy settings mean analytics tools miss a share of visitors altogether, and payment systems record the money without knowing which ad, if any, played a part." },
      { t: 'h2', text: 'Some gap is normal. A growing gap is not' },
      { t: 'p', text: "Platforms will almost always report more than the payment system can link to paid media. That is expected. What matters is whether the gap is stable. If the platforms report steady results while real income from paid traffic falls, either tracking has broken somewhere or the platforms are taking credit for income they did not create." },
      { t: 'quote', text: 'The goal is not a perfect number. It is a number everyone agrees to use.' },
      { t: 'h2', text: 'How to agree one set of numbers' },
      { t: 'chart', kind: 'flow', title: 'Building a reporting view leadership can trust', note: 'Our recommended approach.', steps: [
        { label: 'Source of truth', text: 'Income comes from the payment or CRM system. Full stop.' },
        { label: 'Tag everything', text: 'Consistent tracking codes on every link and ad.' },
        { label: 'Reconcile monthly', text: 'Compare platform claims with recorded income.' },
        { label: 'Track the ratio', text: 'Watch how the gap moves over time.' },
        { label: 'Test the lift', text: 'Pause or hold back spend to see what really changes.' },
      ] },
      { t: 'h2', text: 'Test what paid media really adds' },
      { t: 'p', text: "The most reliable way to settle the argument is a simple test. Pause brand search for two weeks in a quiet period and see how much total income moves. Or hold back spend in one region and compare it with a similar region where ads continue. These tests show the income paid media genuinely adds, rather than the income it is able to claim." },
      { t: 'p', text: "Tests like this need planning and should avoid peak weeks, but even one or two a year will tell you more than months of debating dashboards." },
      { t: 'h2', text: 'Questions to ask your agency' },
      { t: 'ul', items: [
        'Which attribution window and model are you reporting on, and does it include views as well as clicks?',
        'Are you adding Meta and Google results together in the headline figure?',
        'How does your reported income compare with what our payment system recorded from paid traffic?',
        'How much of the reported return comes from brand search?',
        'When did we last test what happens to income if spend is paused?',
      ] },
      { t: 'p', text: "A good agency will be glad to answer these. Shared definitions protect both sides, and they make it much easier to defend the budget to trustees." },
    ],
    next: CAP('marketing-technology-operations', 'Marketing Technology & Operations', 'How we set up reporting leadership can rely on.'),
  },
  {
    slug: 'donor-database-segmentation',
    title: 'Your donor database is the cheapest growth channel you are not using',
    dek: 'Most charities spend heavily to find new donors while tens of thousands of past supporters hear nothing relevant from them.',
    topic: 'Donor relationships', date: '2026-12-15', read: '7 min read', fluid: 'p-fold-purple',
    metaTitle: 'Donor segmentation for charities: where to start | Embark for Charities',
    metaDescription: 'How charities can put an unused donor database to work, the simple segments that make the biggest difference, and how to start without a big CRM project.',
    keypoints: [
      'A past donor is far cheaper to bring back than a new one is to find.',
      'You do not need a finished CRM to start. A handful of simple segments will do most of the work.',
      'Segment on what people gave to, when, and how often, then send them something that reflects it.',
    ],
    body: [
      { t: 'p', text: "Many established charities sit on a database of past donors that is larger than their social following. Some of those people gave once in an emergency appeal, some give every Ramadan, and some once gave every month. In many cases, all of them receive the same email, or nothing at all." },
      { t: 'p', text: "At the same time, the charity pays more each year to recruit new donors through paid media. Putting the existing database to work is usually the fastest, cheapest way to raise more, and it does not need a large technology project to begin." },
      { t: 'h2', text: 'Why databases go unused' },
      { t: 'ul', items: [
        'Donor records sit in several systems: the donation platform, an old CRM, spreadsheets and email tools.',
        'Nobody is sure which contacts can be emailed, so the safe option is to email no one.',
        'A new CRM is being built, and everything is on hold until it is ready.',
        'The team does not have time to plan different messages for different groups.',
      ] },
      { t: 'p', text: "Each of these is a real constraint, but none of them needs to stop progress. The work of cleaning and segmenting the data is the same whether it happens in the current system or the next one, and it makes the new CRM far more useful when it arrives." },
      { t: 'h2', text: 'Start with permission' },
      { t: 'p', text: "Before segmenting, be clear about who you can contact and how. UK charities have had a new charitable purposes soft opt-in since February 2026, which allows some supporters to be emailed or texted without prior consent, under conditions. It does not mean every old record can be contacted. Check the ICO's guidance and your own consent records, and keep the opt-out simple." },
      { t: 'h2', text: 'Five segments that do most of the work' },
      { t: 'chart', kind: 'compare', title: 'A starting set of donor segments', note: 'Our recommended first segments. Refine them once they are in use.', cols: ['Segment', 'Who is in it', 'What to send them'], rows: [
        ['Recent and regular', 'Gave in the last year, more than once', 'Impact updates and a route into monthly giving'],
        ['Ramadan only', 'Give in Ramadan and rarely at other times', 'A reason to give at the next moment, such as Qurbani'],
        ['Lapsed', 'Gave before, nothing in 18 months or more', 'What has happened since they last gave, and a simple ask'],
        ['Cause loyal', 'Always give to the same cause, such as water or orphans', 'Updates and appeals from that cause first'],
        ['Zakat donors', 'Have paid Zakat through the charity before', 'A reminder at their usual time, with your Zakat policy'],
      ] },
      { t: 'p', text: "These segments can be built from the basic facts most donation systems already hold: date of gift, amount, frequency, appeal and payment type. Recency, frequency and value, the three basics of any donor analysis, cover most of what matters." },
      { t: 'quote', text: 'A donor who hears about the cause they cared about is far more likely to give again than one who receives the general appeal.' },
      { t: 'h2', text: 'A practical way to start' },
      { t: 'chart', kind: 'flow', title: 'From unused data to regular income', note: 'A first 90 days, in our experience.', steps: [
        { label: 'Combine', text: 'Bring donor records into one list and remove duplicates.' },
        { label: 'Check consent', text: 'Mark who can be contacted, and how.' },
        { label: 'Segment', text: 'Start with the five groups above.' },
        { label: 'Send', text: 'One relevant message per segment per month.' },
        { label: 'Measure', text: 'Second gifts and income by segment.' },
      ] },
      { t: 'h2', text: 'Measure what changes' },
      { t: 'p', text: "Track income and second gifts for each segment, not just open rates. Within a few months it becomes clear which groups respond, which messages work and where it is worth investing more. That evidence is also exactly what is needed to brief a new CRM properly." },
      { t: 'h2', text: 'Questions worth asking' },
      { t: 'ul', items: [
        'How many people have given to us in the last five years, and how many have we contacted in the last six months?',
        'Do we know which of them gave only in Ramadan?',
        'Can we tell which cause each donor cares about most?',
        'Who in the team owns the donor database and the decisions about it?',
      ] },
    ],
    next: CAP('audience-engagement-impact', 'Audience Engagement & Impact Communications', 'How we help charities bring past donors back.'),
  },
  {
    slug: 'ramadan-donor-retention-after-eid',
    title: 'What happens to your Ramadan donors after Eid?',
    dek: 'Most charities recruit thousands of new donors in Ramadan. Far fewer have a plan for the week after it ends.',
    topic: 'Ramadan', date: '2026-12-15', read: '6 min read', fluid: 'l-arc-midnight',
    metaTitle: 'Ramadan donor retention: a plan for after Eid | Embark for Charities',
    metaDescription: 'Why so many Ramadan donors give once and lapse, and a practical post-Eid plan to turn first-time Ramadan givers into year-round supporters.',
    keypoints: [
      'Ramadan is the most expensive time to recruit donors, so losing them afterwards is the most expensive kind of loss.',
      'The first 90 days after Eid decide whether a new donor gives again.',
      'Qurbani is the natural second gift. Plan for it before Ramadan starts.',
    ],
    body: [
      { t: 'p', text: "Ramadan is when many Muslim charities recruit most of their new donors for the year. It is also when advertising costs the most. If those donors give once and are not heard from again until next Ramadan, the charity has paid peak prices for a single gift, and will pay again next year to win the same people back." },
      { t: 'p', text: "The charities that grow year after year treat Ramadan as the start of a relationship, not the end of a campaign. That means having a plan for the weeks after Eid that is as deliberate as the plan for the last ten nights." },
      { t: 'h2', text: 'Why Ramadan donors lapse' },
      { t: 'ul', items: [
        'They gave in response to the season, not to the charity, and may not remember who they gave to.',
        'Communication stops abruptly after Eid, or switches straight to the next appeal.',
        'They never see what their donation achieved.',
        'Nobody asked them to give regularly, so they did not.',
      ] },
      { t: 'h2', text: 'A 90-day plan after Eid' },
      { t: 'chart', kind: 'flow', title: 'From first Ramadan gift to second gift', note: 'An indicative plan. Adjust the timing to your own giving calendar.', steps: [
        { label: 'Within 48 hours', text: 'A personal thank you that names the cause they gave to.' },
        { label: 'Weeks 1 to 2', text: 'Who you are, and why the work matters beyond Ramadan.' },
        { label: 'Weeks 3 to 6', text: 'Proof of delivery from the appeal they supported.' },
        { label: 'Weeks 6 to 10', text: 'Qurbani, as the natural next moment to give.' },
        { label: 'After Qurbani', text: 'An invitation to give monthly, with a clear reason.' },
      ] },
      { t: 'h2', text: 'Show them what happened' },
      { t: 'p', text: "The single most effective thing a charity can send after Ramadan is evidence that the donation was used as promised. Iftar meals served, food packs delivered, Zakat distributed: a short update with real images from the field tells donors their trust was well placed. It also answers the question many donors quietly ask before giving a second time." },
      { t: 'quote', text: 'The best retention message is not an ask. It is proof.' },
      { t: 'h2', text: 'Plan Qurbani before Ramadan' },
      { t: 'p', text: "Eid al-Adha falls roughly ten weeks after Eid al-Fitr, which makes Qurbani the obvious second gift for a Ramadan donor. In 2027, Ramadan is expected to begin around 8 February and Eid al-Adha around mid-May, both subject to moon sighting. Charities that build their Qurbani messages and segments before Ramadan starts can move straight from one to the other without a gap." },
      { t: 'h2', text: 'Measure the right thing' },
      { t: 'p', text: "Ramadan is usually judged on income raised during the month. Add one more measure: of the donors who gave for the first time in Ramadan, how many gave again within six months? That figure shows whether the charity is building a donor base or renting one each year." },
      { t: 'h2', text: 'Questions to ask your team' },
      { t: 'ul', items: [
        'How many of last Ramadan\'s new donors gave again before the next one?',
        'What did those donors receive from us between Eid and Qurbani?',
        'Do we thank donors for the specific cause they gave to, or with one general message?',
        'Is a monthly giving option offered to Ramadan donors, and when?',
      ] },
    ],
    next: CAP('audience-engagement-impact', 'Audience Engagement & Impact Communications', 'How we help charities keep the donors Ramadan brings in.'),
  },
  {
    slug: 'impact-donors-never-see',
    title: 'The impact your donors never see',
    dek: 'Most charities have more proof of their work than they will ever use. The problem is getting it from the field to the donor.',
    topic: 'Trust', date: '2026-12-15', read: '6 min read', fluid: 'p-loop-midnight',
    metaTitle: 'Charity impact reporting donors actually see | Embark for Charities',
    metaDescription: 'Why charity impact often stays on hard drives and in annual reports, and a simple routine for turning field footage and updates into donor communications.',
    keypoints: [
      'Field teams collect far more photos, video and updates than ever reach donors.',
      'Impact works best in small, regular pieces tied to the appeal a donor gave to.',
      'A simple capture and tagging routine matters more than a large annual report.',
    ],
    body: [
      { t: 'p', text: "Ask most humanitarian charities how much field footage they have, and the answer is: a lot. Distributions filmed, wells photographed, beneficiaries interviewed. Then ask how much of it donors have seen. Usually it is a small fraction, often used once in an appeal and never again." },
      { t: 'p', text: "Meanwhile, donors are asking whether their money made a difference. When they cannot see the answer, they give less often, and they are more easily drawn to a charity that does show it." },
      { t: 'h2', text: 'Where impact gets stuck' },
      { t: 'chart', kind: 'compare', title: 'Why field content does not reach donors', note: 'What we see most often. Not measured data.', cols: ['Where it gets stuck', 'What it looks like', 'A simple fix'], rows: [
        ['Capture', 'Footage arrives without notes on where, when or which appeal', 'A short brief and checklist for field teams'],
        ['Storage', 'Files spread across phones, drives and messaging apps', 'One shared library with agreed folders'],
        ['Finding it', 'Nobody can find the right clip for the right donor', 'Tag by country, programme, appeal and date'],
        ['Approval', 'Consent and dignity checks hold content up for weeks', 'Clear rules agreed once, applied every time'],
        ['Use', 'Content goes into one appeal and is not used again', 'Plan impact slots in the content calendar'],
      ] },
      { t: 'h2', text: 'Report back on the appeal, not just the organisation' },
      { t: 'p', text: "An annual report tells donors what the charity did. A donor who funded water in a particular country wants to know what happened to that water project. The closer the update is to the original gift, the more it builds trust. That is why tagging content by appeal and programme matters so much: it lets the team send the right proof to the right people." },
      { t: 'quote', text: 'Donors do not need a glossy report. They need to see that the thing they paid for happened.' },
      { t: 'h2', text: 'Dignity and consent come first' },
      { t: 'p', text: "Impact content must respect the people it shows. Informed consent, careful framing and avoiding images that strip people of dignity are not optional extras. Agreeing these rules in advance, and building them into the field team's brief, makes approval faster and protects the charity's reputation." },
      { t: 'h2', text: 'A simple routine' },
      { t: 'chart', kind: 'flow', title: 'From the field to the donor', note: 'A routine that works for small and large teams.', steps: [
        { label: 'Brief', text: 'Tell field teams what to capture for each appeal.' },
        { label: 'Capture', text: 'Short notes with every file: where, when, which project.' },
        { label: 'Tag', text: 'Store in one library by country, programme and appeal.' },
        { label: 'Check', text: 'Consent, dignity and facts, against agreed rules.' },
        { label: 'Share', text: 'Regular updates to donors of that appeal.' },
      ] },
      { t: 'h2', text: 'What good impact reporting includes' },
      { t: 'ul', items: [
        'A delivery update for every major appeal, sent to the donors who funded it.',
        'Before, during and after content for longer projects such as wells or schools.',
        'Plain numbers: how many families, meals or packs, and where.',
        'Honest updates when a project is delayed, with the reason.',
        'A page on the website where donors can find recent updates by programme.',
      ] },
      { t: 'p', text: "None of this needs a large budget. It needs a routine that the field, programme and marketing teams all follow. Once it is in place, the content that was sitting on hard drives starts doing the work it was always capable of." },
    ],
    next: CAP('audience-engagement-impact', 'Audience Engagement & Impact Communications', 'How we help charities turn field work into donor communications.'),
  },
  {
    slug: 'zakat-policy-transparency',
    title: 'What donors want to know about your Zakat policy',
    dek: 'Zakat donors are trusting a charity with a religious obligation. Many charities ask for that trust without explaining how they honour it.',
    topic: 'Trust', date: '2026-12-15', read: '7 min read', fluid: 'l-drift-midnight',
    metaTitle: 'Zakat policy and transparency for charities | Embark for Charities',
    metaDescription: 'The questions Zakat donors ask before they give, what a clear Zakat policy should cover, and how charities can explain it without overclaiming.',
    keypoints: [
      'Zakat donors are more careful than most. They want to know the money reaches eligible recipients.',
      'A clear, published Zakat policy answers questions before donors have to ask them.',
      'Be precise. Claims such as "100% Zakat policy" need to say exactly what they mean.',
    ],
    body: [
      { t: 'p', text: "Zakat is not an ordinary donation. For the donor, it is an obligation with rules about who can receive it and how it is handled. That makes Zakat donors some of the most careful people a charity will ever ask for money. Many of them will check how a charity handles Zakat before they give, and some will ask their imam or family first." },
      { t: 'p', text: "Yet many charity websites offer little more than a Zakat calculator and a donate button. The questions donors care about most are left unanswered, or answered with a single line." },
      { t: 'h2', text: 'The questions donors ask' },
      { t: 'ul', items: [
        'Will my Zakat go only to people who are eligible to receive it?',
        'Is Zakat kept separate from other donations?',
        'Is any of my Zakat used for running costs?',
        'How quickly is it distributed?',
        'Which of your projects can I pay Zakat into, and which can I not?',
        'Who checks that you follow the rules?',
      ] },
      { t: 'h2', text: 'What a clear Zakat policy covers' },
      { t: 'chart', kind: 'compare', title: 'A Zakat policy checklist', note: 'The areas we suggest a published policy covers. The content should be agreed with your scholarly advisers.', cols: ['Area', 'What to explain'], rows: [
        ['Eligibility', 'How you identify and verify eligible recipients'],
        ['Separation', 'How Zakat is held and tracked apart from other funds'],
        ['Costs', 'Whether any administration is funded from Zakat, and on what basis'],
        ['Timing', 'Your target for distributing Zakat once received'],
        ['Projects', 'Which appeals are Zakat eligible, and why some are not'],
        ['Oversight', 'Which scholars or board advise you, and how often you review'],
        ['Reporting', 'How donors can see where Zakat went'],
      ] },
      { t: 'h2', text: 'Be precise about what you claim' },
      { t: 'p', text: "Phrases such as \"100% Zakat policy\" are common, and they can reassure donors. They also raise a fair question: 100% of what? If it means no running costs are taken from Zakat, say so, and say how those costs are covered instead. If only some projects are Zakat eligible, make that clear on each appeal page. Vague claims invite doubt, and doubt is what Zakat donors are trying to avoid." },
      { t: 'p', text: "Scholars differ on some questions, including how administration costs may be met. A charity does not need to settle those debates. It does need to say which position it follows, who advised it, and how it applies that position." },
      { t: 'quote', text: 'The more clearly you explain how you handle Zakat, the less you have to ask donors to take it on trust.' },
      { t: 'h2', text: 'Where to put it' },
      { t: 'p', text: "A Zakat policy should be easy to find, not buried in a footer. Link to it from the Zakat calculator, from every Zakat-eligible appeal and from the donation page. Keep a short summary near the point of giving and the full policy one click away. The same clear wording also helps search engines and AI assistants describe your Zakat handling accurately when donors ask them." },
      { t: 'h2', text: 'Report back on Zakat specifically' },
      { t: 'p', text: "Donors who paid Zakat should hear what happened to it. A short annual Zakat report, showing how much was received, where it was distributed and to whom, is one of the strongest trust signals a Muslim charity can offer. It also makes the conversation easier the following Ramadan." },
      { t: 'h2', text: 'Questions to ask internally' },
      { t: 'ul', items: [
        'Could a donor find our Zakat policy in under a minute from our homepage?',
        'Does every appeal page say clearly whether it is Zakat eligible?',
        'When did our scholarly advisers last review the policy?',
        'Can we show Zakat donors where their Zakat went last year?',
      ] },
    ],
    next: CAP('audience-engagement-impact', 'Audience Engagement & Impact Communications', 'How we help charities explain Zakat handling and report back.'),
  },
  {
    slug: 'zakat-sadaqah-ramadan-search',
    title: 'Why your Zakat and Ramadan pages are not ranking, in Google or in AI search',
    dek: 'Every year donors search for Zakat calculators, Fidya amounts and Sadaqah Jariyah ideas. A small number of sites win most of those searches. Here is why.',
    topic: 'Search', date: '2026-12-15', read: '7 min read', fluid: 'l-arc-midnight-right',
    metaTitle: 'How Donors Search for Zakat & Sadaqah in Ramadan | Embark',
    metaDescription: 'Why Zakat, Sadaqah and Ramadan pages often fail to rank in Google and AI search, and how Islamic charities can build pages that are found and trusted.',
    keypoints: [
      'Pages rebuilt every Ramadan on new web addresses throw away the search history they had earned.',
      'Answer the donor\'s question first, clearly and accurately, then make the ask.',
      'AI assistants favour clear, consistent, well-sourced information. The same work helps with both.',
    ],
    body: [
      { t: 'p', text: "Search interest in Zakat, Fidya, Kaffarah, Sadaqah and Ramadan giving rises sharply every year, and much of it comes from people who are ready to give. Yet many Islamic charities find that a handful of sites take most of that traffic, while their own pages sit on the second page of Google or are missing from AI answers entirely." },
      { t: 'p', text: "The cause is rarely a lack of effort. It is usually a few habits that work against how search engines and AI assistants decide what to show." },
      { t: 'h2', text: 'The habits that hold charities back' },
      { t: 'chart', kind: 'compare', title: 'Common problems with Zakat and Ramadan pages', note: 'What we see most often in Islamic charity websites. Not measured data.', cols: ['Problem', 'Why it hurts', 'What to do instead'], rows: [
        ['A new page every Ramadan, such as /ramadan-2026/', 'Each year starts again with no history', 'Keep one permanent page and update it'],
        ['Pages go live in the first week of Ramadan', 'Search engines need weeks to find and rank them', 'Publish and update well before demand rises'],
        ['The page is only a donate button', 'Gives search engines nothing to rank', 'Answer the question, then make the ask'],
        ['Nisab or Fidya values not dated', 'Looks out of date, and donors cannot trust it', 'Show the value, the date and the source'],
        ['Slow calculator on mobile', 'Donors leave before they finish', 'Test it on a mid-range phone'],
      ] },
      { t: 'h2', text: 'Build permanent pages' },
      { t: 'p', text: "The strongest Zakat and Ramadan pages are usually years old. They sit at simple, permanent addresses, they are updated each year rather than replaced, and other sites have linked to them over time. If your charity launches a fresh campaign page each Ramadan, keep the campaign creative but put it on the same permanent page." },
      { t: 'h2', text: 'Answer first, ask second' },
      { t: 'p', text: "Someone searching for how much Fidya is this year wants the amount, what it covers and how it is calculated. Give them that at the top of the page, in plain language, with the date it was last checked. Then offer a simple way to pay. Pages that make donors scroll past appeals to find the answer tend to lose to pages that do not." },
      { t: 'quote', text: 'A page that answers the question earns the right to ask for the gift.' },
      { t: 'h2', text: 'Cover the questions donors actually ask' },
      { t: 'ul', items: [
        'How to calculate Zakat on savings, gold, pensions and business assets.',
        'What the Nisab is today, and how it is worked out.',
        'Fidya and Kaffarah: who pays, how much, and when.',
        'Sadaqah Jariyah ideas and how ongoing charity works.',
        'Zakat al-Fitr: amount, deadline and who it is for.',
        'Who is eligible to receive Zakat.',
      ] },
      { t: 'p', text: "Each of these deserves a clear page or section of its own, linked to the relevant appeals. Have answers on religious rulings reviewed by a qualified scholar, and say so on the page. That review is a trust signal for donors and for search engines alike." },
      { t: 'h2', text: 'What changes with AI search' },
      { t: 'p', text: "More donors now ask ChatGPT, Gemini or Google's AI answers how to calculate Zakat or which charity to give through. These tools draw on pages that are clear, consistent and backed up elsewhere. Charities appear more often when their key facts are written plainly, stay the same across their website and profiles, and are supported by independent mentions such as press coverage and listings." },
      { t: 'h2', text: 'A timeline for next Ramadan' },
      { t: 'chart', kind: 'flow', title: 'When search work needs to happen', note: 'Indicative. Earlier is better.', steps: [
        { label: '4 months out', text: 'Audit existing pages and keep their addresses.' },
        { label: '3 months', text: 'Rewrite to answer first. Scholar review.' },
        { label: '2 months', text: 'Update values, dates and calculators.' },
        { label: '6 weeks', text: 'Link from appeals, partners and press.' },
        { label: 'During Ramadan', text: 'Keep values current. Watch what donors search for.' },
      ] },
      { t: 'p', text: "For Ramadan 2027, expected to begin around 8 February, the most important search work should already be well under way." },
    ],
    next: CAP('organic-growth', 'Organic Growth & Visibility', 'How we approach SEO and AI search for Islamic charities.'),
  },
];
