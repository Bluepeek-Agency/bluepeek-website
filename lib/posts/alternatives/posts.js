// One entry per competitor. Every fact about a competitor must come from a URL in
// its `sources` (checked 1 December 2026). See ./make.js for the rules.
import { alternativePost as alt } from './make'

// ─── Gold Coast agencies ─────────────────────────────────────────────────────

const sevenThVision = alt({
  slug: '7thvision-alternative',
  name: '7thVision',
  kind: 'agency',
  region: 'gold-coast',
  blurb: 'Burleigh Heads custom web studio since 2004 vs a $149/mo plan with SEO included.',
  description:
    'Comparing 7thVision with Bluepeek: custom quotes vs a published $149/month plan with the build and monthly SEO included, no build fee and no lock-in. Fair side-by-side.',
  summary:
    '7thVision is a Burleigh Heads web design studio trading since 2004 that builds custom websites and business systems such as ecommerce, auctions, quoting tools and client portals, and quotes every project individually.',
  them: {
    price: 'Not published. “Every project is different and therefore costs vary”',
    model: 'Custom project quote',
    seo: 'Offered as “Search Visibility”. Whether it is included is not stated',
    who: 'An in-house Burleigh Heads team',
  },
  strengths: [
    '**A long track record.** 7thVision says it has been building Gold Coast websites since 2004.',
    '**Complex custom systems.** Its project pages show auction platforms, CRM-linked quoting, inventory systems and client portals.',
    '**In-house team.** It says the same core team has been there for over a decade and it does not outsource.',
  ],
  stayIf:
    'If you need a custom system built (an auction platform, a client portal, a quoting tool wired into your CRM) a custom software studio like 7thVision is built for that job.',
  reasons: [
    {
      h3: 'You want to know the price before you call',
      text: '7thVision does not publish prices; every project is quoted. Bluepeek’s price is on our site: the first month free, then from $149 a month with the website and full monthly SEO, and no build fee.',
    },
    {
      h3: 'You need a website that wins local searches, not a software project',
      text: 'Most trades and local service businesses need fast pages for each service and suburb, a strong Google Business Profile and steady SEO work. That is all we do, and it is included in the monthly plan.',
    },
    {
      h3: 'You would rather not pay a large amount up front',
      text: 'With Bluepeek the build is part of the monthly plan, so there is no big first invoice, and no lock-in contract if it is not working for you.',
    },
  ],
  sources: ['https://7thvision.com.au/', 'https://7thvision.com.au/about', 'https://7thvision.com.au/contact', 'https://7thvision.com.au/web-design-projects'],
})

const wpCreative = alt({
  slug: 'wp-creative-alternative',
  name: 'WP Creative',
  kind: 'agency',
  region: 'gold-coast',
  blurb: 'Sydney WordPress agency with Gold Coast pages vs a Gold Coast studio at $149/mo.',
  description:
    'WP Creative vs Bluepeek: a Sydney-based WordPress agency with fixed-price builds and 6–8 week timelines, compared with a Gold Coast plan from $149/month including SEO.',
  summary:
    'WP Creative is a WordPress agency headquartered in Sydney (its FAQ says development is based in Kathmandu, Nepal) that quotes each build at a fixed price and offers monthly support plans measured in hours.',
  them: {
    price: 'Not published. Each custom site is “scoped and priced before we start”',
    model: 'One-off build: 50% up front, 50% on completion. Monthly plans from 20 hours a month',
    seo: 'Technical SEO in some monthly plans. Ongoing SEO not priced',
    contract: 'Monthly plans: no lock-in, 30 days’ notice',
    speed: '6 to 8 weeks from kickoff, larger builds 10 weeks or more',
    who: 'Sydney head office, development team in Kathmandu',
  },
  strengths: [
    '**WordPress depth.** WooCommerce, integrations and large WordPress sites are its specialty, with clients that include UTS, Transport for NSW and Nine.',
    '**Clear support terms.** It publishes a one-hour response for priority issues, and its monthly plans have no lock-in with 30 days’ notice.',
    '**Useful pricing guides.** Its own Gold Coast pricing guide is one of the more detailed in the market.',
  ],
  stayIf:
    'If you are a larger organisation with an in-house marketing team running a big WordPress or WooCommerce site, an agency set up for that is a sensible fit.',
  reasons: [
    {
      h3: 'Half the money up front, then six to eight weeks',
      text: 'WP Creative asks for 50% before the build and quotes six to eight weeks to launch. Bluepeek has no build fee, the first month is free, and most of our sites go live in one to two weeks.',
    },
    {
      h3: 'You want local people building your local site',
      text: 'WP Creative’s FAQ says its head office is in Sydney and development is based in Kathmandu. Bluepeek is two co-founders, Jac and Zach, on the Gold Coast, and every site is built by us.',
    },
    {
      h3: 'Its own guide puts Gold Coast builds in the thousands',
      text: 'WP Creative’s Gold Coast pricing guide estimates $3,000 to $7,000 for a brochure site and $5,000 to $15,000 for a lead-generation site, before ongoing SEO. Bluepeek’s plan starts at $149 a month with the build and monthly SEO included.',
    },
  ],
  sources: [
    'https://wpcreative.com.au/',
    'https://wpcreative.com.au/faqs/',
    'https://wpcreative.com.au/pricing/',
    'https://wpcreative.com.au/web-design-gold-coast/',
    'https://wpcreative.com.au/gold-coast-web-design-packages-prices/',
  ],
})

const bulldogDigital = alt({
  slug: 'bulldog-digital-alternative',
  name: 'Bulldog Digital',
  kind: 'agency',
  region: 'gold-coast',
  blurb: '$3,800 + $118/mo maintenance vs $149/mo with the build and SEO included.',
  description:
    'Bulldog Digital vs Bluepeek: a $3,800 WordPress build plus $118/month maintenance, compared with Bluepeek’s $149/month plan that includes the build and monthly SEO.',
  summary:
    'Bulldog Digital is a Gold Coast sole trader, Shaun, who builds WordPress websites and offers local SEO, Google Business Profile management and Google Ads, with published starting prices.',
  them: {
    price: 'Websites from **$3,800**, plus maintenance from **$118 a month**',
    model: 'One-off build plus a monthly maintenance plan (hosting, updates, SSL)',
    seo: 'A separate service, priced separately',
    contract: 'No lock-in or long-term contracts',
    speed: 'A small site “in as little as 30 days”',
    who: 'Shaun, the owner',
  },
  strengths: [
    '**Published prices.** Bulldog Digital is one of the few Gold Coast studios that shows its starting prices.',
    '**No lock-in.** Its FAQ says there are no lock-in or long-term contracts.',
    '**Experience, one-to-one.** Shaun says he has 21 years of experience, and you deal with him directly.',
  ],
  reasons: [
    {
      h3: 'The three-year maths',
      text: 'At Bulldog Digital’s published prices, a website plus the base maintenance plan comes to $3,800 + 36 × $118 = **$8,048 over three years**, before any SEO. A Bluepeek plan at $149 a month, with the first month free, is 35 × $149 = **$5,215 including GST over three years, with the build and full monthly SEO included.**',
    },
    {
      h3: 'Faster to go live',
      text: 'Bulldog Digital quotes as little as 30 days for a small site. Most Bluepeek sites go live in one to two weeks once we have your content.',
    },
    {
      h3: 'SEO is part of the plan, not an extra',
      text: 'Ranking in your suburb takes ongoing work: new service and suburb pages, fixes, and Google Business Profile updates. With Bluepeek that is in the monthly price.',
    },
  ],
  faqs: [
    {
      q: 'Is Bulldog Digital or Bluepeek cheaper?',
      a: 'At published prices, Bulldog Digital’s website plus base maintenance is $8,048 over three years before SEO. Bluepeek is $5,215 including GST over three years with the build and monthly SEO included (first month free, then $149 a month).',
    },
  ],
  cheaperAnswer:
    'At published prices, yes, over three years: $5,215 with Bluepeek (GST included), covering the build and monthly SEO, against $8,048 for Bulldog Digital’s website plus base maintenance, before SEO.',
  sources: [
    'https://bulldogdigital.com.au/',
    'https://bulldogdigital.com.au/wordpress-web-design-gold-coast',
    'https://bulldogdigital.com.au/contact',
  ],
})


const thrive = alt({
  slug: 'thrive-web-design-alternative',
  name: 'Thrive',
  title: 'Looking for a Thrive Web Design Alternative? How Bluepeek Compares',
  metaTitle: 'Thrive Web Design Gold Coast Alternative (2026)',
  kind: 'agency',
  region: 'gold-coast',
  blurb: 'Burleigh WordPress studio from about $4K up front vs $149/mo with SEO included.',
  description:
    'Thrive Web Design vs Bluepeek: WordPress builds from around $4,000 with a 40% deposit, compared with a $149/month plan that includes the build and monthly SEO.',
  summary:
    'Thrive is a Burleigh Heads WordPress studio (thriveweb.com.au) that has been building Gold Coast websites since 2006, with custom builds that it says typically start around $4,000 and hosting and support from $45 a month.',
  them: {
    price: 'Custom sites “can start around 4K”. Hosting and support from **$45 a month**',
    model: 'One-off build: 40% deposit, 60% after the design phase',
    seo: 'A separate service',
    ownership: 'Full copyright ownership, source files on request',
    speed: 'It quotes 6 to 10 weeks for design and build (another page says about 4 to 6)',
    who: 'An in-house Burleigh Heads team',
  },
  strengths: [
    '**Twenty years in one suburb.** Thrive says it has designed, built and supported sites in Burleigh Heads since 2006, with over 3,500 projects.',
    '**Clear ownership.** Its WordPress page says clients get full copyright ownership and source files on request, which not every agency puts in writing.',
    '**Proper WordPress.** It builds with custom blocks rather than page builders.',
  ],
  stayIf: 'If you want a one-off WordPress build from a long-established studio and will manage SEO separately, Thrive is a solid choice.',
  reasons: [
    {
      h3: 'The three-year maths',
      text: 'At Thrive’s published starting points, a $4,000 build plus $45 a month hosting and support comes to about **$5,620 over three years, before any SEO**. A Bluepeek plan, first month free then $149 a month with GST included, is **$5,215 over three years, with the build and full monthly SEO included.**',
    },
    {
      h3: 'No deposit, and live sooner',
      text: 'Thrive asks for a 40% deposit and quotes weeks of design and development. Bluepeek has no build fee, and most of our sites are live in one to two weeks once we have your content.',
    },
    {
      h3: 'SEO from day one, not as an add-on',
      text: 'A new site only earns calls when it ranks. Our monthly plan includes the SEO work: service and suburb pages, fixes, and Google Business Profile updates.',
    },
  ],
  sources: [
    'https://thriveweb.com.au/',
    'https://thriveweb.com.au/we-are/',
    'https://thriveweb.com.au/what-we-do/wordpress-web-design/',
  ],
})

const fiveByFive = alt({
  slug: 'five-by-five-alternative',
  name: 'Five by Five',
  kind: 'agency',
  region: 'gold-coast',
  blurb: 'Big Burleigh agency for $1M+ businesses: $5K+GST builds vs $149/mo.',
  description:
    'Five by Five vs Bluepeek: websites from $5,000 + GST and hosting from $290 + GST a month, compared with Bluepeek’s $149/month plan including the build and monthly SEO.',
  summary:
    'Five by Five is a Burleigh Heads digital agency founded in 2006 with a team of over 40. Its websites start from $5,000 + GST, and it says its typical client is an established company with five or more staff turning over more than $1 million.',
  them: {
    price: 'Websites from **$5,000 + GST**. Hosting and care from **$290 + GST a month**. Marketing packages from $1,400 a month',
    model: 'One-off build with a 50% deposit, plus monthly hosting and care',
    seo: 'Included only in some monthly packages. Otherwise a separate service',
    contract: 'Packages: 3-month minimum, then month to month, 30 days’ written notice',
    ownership: 'Site and code remain its property until accounts are paid in full. Scripts it writes remain its copyright',
    speed: 'Draft in 7 days, live in under 30 days',
    who: 'A team of 40+',
  },
  strengths: [
    '**Scale.** A team of over 40 and more than 3,500 projects, covering strategy, branding, photo and video, SEO and ads under one roof.',
    '**Speed for an agency.** It promises a design draft within seven days and launch in under 30.',
    '**Published prices.** It shows its build, hosting and package prices.',
  ],
  stayIf:
    'Five by Five says its typical client turns over more than $1 million with five or more staff. If that is you and you want branding, video and ads from one big team, it is built for that.',
  reasons: [
    {
      h3: 'Built for $1M+ businesses, priced like it',
      text: 'A $5,000 + GST build plus the $290 + GST a month hosting plan is **$15,440 + GST over three years**, before any SEO. Bluepeek is **$5,215 including GST over three years** with the build and full monthly SEO included.',
    },
    {
      h3: 'Ownership in plain words',
      text: 'Five by Five’s terms say the website and code remain its property until accounts are paid, and that scripts it writes remain its copyright. With Bluepeek you own the domain, the content and the site.',
    },
    {
      h3: 'You talk to the people who build it',
      text: 'A 40-person agency has account managers. At Bluepeek you deal directly with Jac and Zach, who build your site.',
    },
  ],
  sources: [
    'https://www.fivebyfive.com.au/about/',
    'https://www.fivebyfive.com.au/services/web-design/',
    'https://www.fivebyfive.com.au/our-packages/',
    'https://www.fivebyfive.com.au/services/hosting-and-support/',
    'https://www.fivebyfive.com.au/terms/',
  ],
})

const goldCoastWebsites = alt({
  slug: 'gold-coast-websites-alternative',
  name: 'Gold Coast Websites',
  kind: 'agency',
  region: 'gold-coast',
  blurb: 'Varsity Lakes WordPress builds from $3,000 + GST vs $149/mo with SEO.',
  description:
    'Gold Coast Websites vs Bluepeek: WordPress packages from $3,000 + GST with SEO campaigns sold separately, compared with a $149/month plan including the build and SEO.',
  summary:
    'Gold Coast Websites is a Varsity Lakes WordPress agency launched in 2012, with website packages starting from $3,000 + GST and SEO campaigns sold separately.',
  them: {
    price: 'Packages from **$3,000 + GST** (5–10 pages), $5,000 + GST (15 pages, SEO-optimised), $7,500 + GST (ecommerce)',
    model: 'One-off build, plus hosting, domain and maintenance',
    seo: 'Built-in on higher packages. Ongoing SEO is a separate campaign, usually at least 3 months',
    speed: 'A simple site generally 2 to 4 weeks',
    who: 'A local team in Varsity Lakes',
  },
  strengths: [
    '**Published packages.** Clear starting prices and page counts.',
    '**A local office.** Varsity Lakes, and it invites clients to come in.',
    '**Training included.** Every package includes training on editing the site in WordPress.',
  ],
  reasons: [
    {
      h3: 'Thousands up front vs nothing up front',
      text: 'Gold Coast Websites starts at $3,000 + GST before hosting and ongoing SEO. Bluepeek’s first year costs 11 × $149 = **$1,639 including GST**, with the build and full monthly SEO included and the first month free.',
    },
    {
      h3: 'SEO you do not have to buy twice',
      text: 'Its ongoing SEO is a separate campaign that usually runs at least three months. With Bluepeek the monthly SEO is part of the same plan.',
    },
    {
      h3: 'Faster to go live',
      text: 'It quotes two to four weeks for a simple site. Most Bluepeek sites are live in one to two weeks once we have your content.',
    },
  ],
  sources: [
    'https://goldcoastwebsites.com.au/',
    'https://goldcoastwebsites.com.au/about-gold-coast-websites/',
    'https://goldcoastwebsites.com.au/web-design-packages/',
    'https://goldcoastwebsites.com.au/seo-gold-coast/',
    'https://goldcoastwebsites.com.au/contact/',
  ],
})

const whitePeak = alt({
  slug: 'white-peak-digital-alternative',
  name: 'White Peak Digital',
  kind: 'agency',
  region: 'gold-coast',
  blurb: 'Brisbane conversion agency, $2.5K–$30K+ builds vs $149/mo on the Gold Coast.',
  description:
    'White Peak Digital vs Bluepeek: a Brisbane web design agency with builds from $2,500 and $15,000–$30,000+ for established SMEs, compared with $149/month including SEO.',
  summary:
    'White Peak Digital is a Spring Hill, Brisbane web design agency that also targets Gold Coast searches. It says foundational websites start at $2,500, and established SMEs typically invest $15,000 to $30,000 or more.',
  them: {
    price: 'Foundational sites from **$2,500**. Established SMEs typically **$15,000 to $30,000+**',
    model: 'Project build, plus care plans and hosting (prices not published)',
    seo: 'Technical SEO is a separate service',
    speed: '2 to 3 weeks for a simple site with content ready. 8 to 10 weeks recommended for established businesses',
    who: 'A Brisbane team in Spring Hill',
  },
  strengths: [
    '**Conversion focus.** A/B testing, landing pages and conversion rate optimisation are a core service.',
    '**Several platforms.** WordPress, Shopify and Webflow.',
    '**Strong reviews.** Its site shows a 5.0 Google rating from 102 reviews (as shown on its site, 1 December 2026).',
  ],
  stayIf: 'If you are a mid-market company or ecommerce brand with budget for A/B testing and a $15,000+ build, a conversion-focused agency like White Peak suits that.',
  reasons: [
    {
      h3: 'Gold Coast based, not Brisbane',
      text: 'White Peak’s office is in Spring Hill, Brisbane. Bluepeek is on the Gold Coast, and most of our clients are local trades and service businesses.',
    },
    {
      h3: 'Small business pricing, with SEO included',
      text: 'White Peak quotes $2,500 for a foundational site and $15,000 to $30,000+ for established SMEs, with SEO as a separate service. Bluepeek starts at $149 a month with the build and full monthly SEO included, and the first month is free.',
    },
    {
      h3: 'Live in one to two weeks',
      text: 'White Peak recommends eight to ten weeks for established businesses. Most of our sites go live in one to two weeks.',
    },
  ],
  sources: [
    'https://www.whitepeakdigital.com/',
    'https://www.whitepeakdigital.com/about/',
    'https://www.whitepeakdigital.com/web-design-brisbane/',
    'https://www.whitepeakdigital.com/web-design-gold-coast/',
  ],
})

const webWeavers = alt({
  slug: 'web-weavers-alternative',
  name: 'Web Weavers',
  kind: 'agency',
  region: 'gold-coast',
  blurb: 'Hope Island WordPress + Elementor builds, SEO quoted separately, vs $149/mo.',
  description:
    'Web Weavers vs Bluepeek: quoted WordPress and Elementor builds from Hope Island with SEO quoted separately, compared with Bluepeek’s $149/month plan including SEO.',
  summary:
    'Web Weavers is a Hope Island web design business run by Paul Hendley, who says he has more than 20 years’ experience and oversees every project. It builds WordPress sites with Elementor Pro and quotes each one.',
  them: {
    price: 'Not published. Each site is quoted in writing',
    model: 'One-off quoted build',
    seo: 'Basic SEO in the build. Ongoing SEO is “a separate, separately quoted service”',
    speed: 'Agreed once the scope is clear',
    who: 'Paul, the owner, and a small team',
  },
  strengths: [
    '**The owner oversees every job.** Its homepage says all projects are overseen by Paul.',
    '**A free homepage concept.** It offers a no-obligation concept before you commit.',
    '**Good advice.** Its cost guide tells buyers to make sure they own the domain, the content and the site, which we agree with.',
  ],
  reasons: [
    {
      h3: 'A price you can see today',
      text: 'Web Weavers quotes each build. Bluepeek publishes ours: the first month free, then from $149 a month with the build and full monthly SEO included, and no build fee.',
    },
    {
      h3: 'Ongoing SEO without a second quote',
      text: 'Web Weavers quotes ongoing SEO separately. With Bluepeek the monthly SEO is in the plan from day one.',
    },
    {
      h3: 'Hand-coded for speed, not a page builder',
      text: 'Web Weavers builds on WordPress with Elementor Pro. We hand-build every site without a page builder, which keeps pages light and fast on a phone.',
    },
  ],
  sources: [
    'https://webweavers.com.au/',
    'https://webweavers.com.au/about-us/',
    'https://webweavers.com.au/web-design-services/',
    'https://webweavers.com.au/how-much-does-a-website-cost/',
  ],
})

const dollopDigital = alt({
  slug: 'dollop-digital-alternative',
  name: 'Dollop Digital',
  kind: 'agency',
  region: 'gold-coast',
  blurb: 'Gold Coast Shopify and Meta ads partner, care plans $65–$549/mo, vs $149/mo.',
  description:
    'Dollop Digital vs Bluepeek: a Gold Coast Shopify and Meta Ads partner with website care plans from $65 to $549 a month, compared with $149/month including the build and SEO.',
  summary:
    'Dollop Digital is a Gold Coast agency that now presents itself mainly as a Shopify and Meta Ads marketing partner. It has a Gold Coast web design page and publishes contract-free website care plans from $65 to $549 a month.',
  them: {
    price: 'Build price not published. Care plans **$65, $99, $249 or $549 a month**',
    model: 'Quoted build, plus a monthly care plan',
    contract: '“All packages are contract free, cancel at any time”',
    who: 'A Gold Coast team',
  },
  strengths: [
    '**Shopify and Meta Ads.** If you sell online and run Facebook and Instagram ads, that is its focus.',
    '**Contract-free care plans** with published prices.',
  ],
  stayIf: 'If you run a Shopify store and want a partner focused on Meta Ads, Dollop Digital is built around that.',
  reasons: [
    {
      h3: 'You are a local service business, not an online store',
      text: 'Dollop Digital leads with Shopify and Meta Ads. Bluepeek builds for trades and local service businesses that win work from Google searches in their suburbs.',
    },
    {
      h3: 'The build is included in the monthly price',
      text: 'Dollop Digital’s care plans cover the site after it is built, and the build is quoted separately. With Bluepeek, the build and the full monthly SEO are both inside the $149 a month plan.',
    },
  ],
  sources: [
    'https://www.dollopdigital.com.au/',
    'https://www.dollopdigital.com.au/services/web-design-gold-coast/',
    'https://www.dollopdigital.com.au/website-support-packages/',
  ],
})

const xappon = alt({
  slug: 'xappon-alternative',
  name: 'Xappon',
  kind: 'agency',
  region: 'gold-coast',
  blurb: 'Surfers Paradise agency that keeps the source code vs a site you own, $149/mo.',
  description:
    'Xappon vs Bluepeek: a Surfers Paradise web and SEO agency whose terms keep the website source code, compared with a $149/month site you own, with SEO included.',
  summary:
    'Xappon is a Surfers Paradise web development and digital marketing agency that builds on WordPress, Magento and Shopify and does custom software, SEO and ads. It quotes each project, and its terms keep the website’s source code with Xappon.',
  them: {
    price: 'Not published. Free quote',
    model: 'Quoted project. Its terms say fees are generally paid up front',
    seo: 'A separate service, with a written ranking guarantee on its homepage',
    ownership: 'Its terms keep the source code with Xappon. Custom design, layout and content are assigned to you once everything is paid',
    who: 'An in-house Gold Coast team',
  },
  strengths: [
    '**In-house and local.** It says all work is done in-house on the Gold Coast.',
    '**Several platforms and custom software:** WordPress, Magento, Shopify and bespoke builds.',
    '**A written SEO guarantee** on its homepage.',
  ],
  reasons: [
    {
      h3: 'Who owns the code',
      text: 'Xappon’s terms (clause 10.2.1.2) keep ownership of “the source code of the Client Website” with Xappon, and clause 10.1.1.3 grants “a limited non-exclusive license for the duration of the Service Period”. Clause 10.2.2 assigns the custom design, layout and content to you once all sums are paid. With Bluepeek you own the domain, the content and the site.',
    },
    {
      h3: 'What you get if you leave',
      text: 'Clause 15.1.4 says that on suspension or termination Xappon is “under no obligation whatsoever to provide the Client with any copies of Client Website Content”. Keep your own copies, whoever you use.',
    },
    {
      h3: 'A price on the page, SEO included',
      text: 'Xappon quotes each project and sells SEO separately. Bluepeek is $149 a month, GST included, with the build and full monthly SEO, no build fee and no lock-in.',
    },
  ],
  sources: ['https://www.xappon.com.au/', 'https://www.xappon.com.au/about-us/', 'https://www.xappon.com.au/contact-us/', 'https://www.xappon.com.au/terms-of-use/'],
})

// ─── Australia-wide providers ────────────────────────────────────────────────

const localsearch = alt({
  slug: 'localsearch-website-alternative',
  name: 'Localsearch',
  title: 'Looking for a Localsearch Website Alternative? How Bluepeek Compares',
  metaTitle: 'Localsearch Website Alternative: No Lock-In (2026)',
  kind: 'agency',
  region: 'australia',
  blurb: '$299/mo + GST, SEO extra, 12-month minimum in its terms vs $149/mo, no lock-in.',
  description:
    'Localsearch websites vs Bluepeek: $299/month + GST with SEO from $499/month extra, compared with Bluepeek’s $149/month including the build and SEO, no lock-in.',
  summary:
    'Localsearch is a Queensland-headquartered digital marketing company (Robina, on the Gold Coast) that started as Phone Directories Company in 1993 and sells website subscriptions from $299 a month + GST, with SEO sold separately from $499 a month + GST.',
  them: {
    price: 'Websites from **$299 a month + GST**. SEO from **$499 a month + GST** on top',
    model: 'Subscription: build, hosting and updates',
    seo: 'A separate product from $499 a month + GST (6-month minimum in its terms)',
    contract: 'Its pricing page says month to month with 30 days’ notice. Its terms (16 Nov 2026) set a **12-month minimum** for website subscriptions',
    ownership: 'Its terms say Localsearch keeps the rights to the website platform, and HTML5 sites “cannot be exported or hosted elsewhere”',
    speed: '4 to 8 weeks after content is ready',
    who: 'A national team',
  },
  strengths: [
    '**History and scale.** Australian owned since 1993, headquartered in Queensland, with thousands of Google reviews across its pages.',
    '**One bill for everything.** Websites, SEO, ads, listings and social posting from one provider.',
    '**Google Premier Partner.** It says it is in the top 3% in Australia.',
  ],
  reasons: [
    {
      h3: 'A fraction of the price, with SEO included',
      text: 'A Localsearch website at $299 + GST a month plus SEO from $499 + GST a month is **$798 + GST a month**, or **$28,728 + GST over three years**. A Bluepeek plan is **$149 a month with the build and full monthly SEO included**: $5,215 including GST over three years, with the first month free.',
    },
    {
      h3: 'Read the minimum term before you sign',
      text: 'Localsearch’s pricing page says plans are month to month with 30 days’ notice. Its Module 1 Digital Marketing Services terms (16 November 2026) say “Website Subscription Services have a minimum term of 12 months”. Bluepeek has no lock-in contract.',
    },
    {
      h3: 'You can take your Bluepeek site with you',
      text: 'Localsearch’s terms say its HTML5 platform websites “cannot be exported or hosted elsewhere”, and that it retains the rights to its website platforms. With Bluepeek you own the domain, the content and the site.',
    },
  ],
  faqs: [
    {
      q: 'Can I cancel a Localsearch website subscription?',
      a: 'Check your own order form and the terms you signed. Localsearch’s published terms (16 November 2026) set a 12-month minimum for website subscriptions, while its pricing page says month to month with 30 days’ notice. Ask Localsearch in writing which applies to you.',
    },
  ],
  cheaperAnswer:
    'Yes. Localsearch publishes websites from $299 a month + GST, with SEO from $499 a month + GST on top. Bluepeek starts at $149 a month with the build and full monthly SEO included, no lock-in, and the first month free.',
  sources: [
    'https://business.localsearch.com.au/pricing',
    'https://business.localsearch.com.au/websites',
    'https://business.localsearch.com.au/about',
    'https://business.localsearch.com.au/contact',
    'https://www.localsearch.com.au/public/module-1-digital-marketing-services.pdf',
    'https://www.localsearch.com.au/public/subscription-agreement.pdf',
  ],
})

const yellow = alt({
  slug: 'yellow-pages-website-alternative',
  name: 'Yellow Websites',
  title: 'Looking for a Yellow Pages Website Alternative? How Bluepeek Compares',
  metaTitle: 'Yellow Pages Website Alternative (Thryv) 2026',
  kind: 'agency',
  region: 'australia',
  blurb: '$999–$3,999 setup + 12-month minimum vs no setup fee and no lock-in.',
  description:
    'Yellow Websites (Thryv Australia) vs Bluepeek: setup fees of $999 to $3,999 and a minimum term, compared with Bluepeek’s $149/month plan with SEO, no build fee and no lock-in.',
  summary:
    'Yellow Websites are sold by Thryv Australia (formerly Sensis) on monthly plans from $59 to $99 a month, plus setup fees of $999 to $3,999, with SEO sold as a separate product.',
  them: {
    price: 'From **$59, $79 or $99 a month** plus **$999, $1,199 or $3,999 setup** (incl. GST)',
    model: 'Monthly plan plus a setup fee. Foundation sites are edited by you in a DIY portal',
    seo: 'A separate product',
    contract: 'Product page: **12-month minimum**, cancellation fees apply. Its April 2025 terms say 6 months unless your order says otherwise',
    ownership: 'Its terms say it owns the product’s IP (other than your content), will not transfer subdomains, and “may” transfer a domain',
    who: 'A Melbourne-based support team',
  },
  strengths: [
    '**Copy written for you.** Plans include pages of design and copywriting unique to your business.',
    '**A low monthly entry price** for a small, 3-page site.',
    '**A household name** with a large support team.',
  ],
  stayIf: 'If you want the cheapest managed three-page site and plan to handle SEO elsewhere, Yellow’s Foundation plan is low cost in cash terms.',
  reasons: [
    {
      h3: 'No setup fee and no minimum term',
      text: 'Yellow charges $999 to $3,999 to set up, and its product page states a 12-month minimum with cancellation fees in that period. Bluepeek has no build fee, no lock-in contract, and the first month is free.',
    },
    {
      h3: 'SEO is included, not a second product',
      text: 'Yellow sells SEO separately. Bluepeek’s $149 a month includes full monthly SEO. Yellow’s cheapest plan can cost less in cash, but it does not include the work that gets a site found.',
    },
    {
      h3: 'Made for your business, and yours to keep',
      text: 'Yellow’s terms say its websites are “not ‘made to measure’” and it does not promise a unique look and feel. Every Bluepeek site is built by hand for one business, and you own the domain, the content and the site.',
    },
  ],
  cheaperAnswer:
    'Not always in cash. Yellow’s 3-page Foundation plan ($999 setup + $59 a month) is about $3,123 over three years, without SEO. Bluepeek is $5,215 including GST over three years and includes the build and full monthly SEO, with no setup fee and no lock-in.',
  sources: [
    'https://www.yellow.com.au/product/yellow-websites/',
    'https://corporate.thryv.com.au/pdfs/Thryv-Australia-Customer-Terms-Apr-2025.pdf',
    'https://corporate.thryv.com.au/',
  ],
})

const webcentral = alt({
  slug: 'webcentral-website-alternative',
  name: 'Webcentral',
  title: 'Looking for a Webcentral Website Design Alternative? How Bluepeek Compares',
  metaTitle: 'Webcentral Website Design Alternative (2026)',
  kind: 'agency',
  region: 'australia',
  blurb: 'AI-written WordPress sites, no ongoing SEO offered, vs hand-built with SEO included.',
  description:
    'Webcentral website design vs Bluepeek: build fees from $499 plus care plans from $89/month with AI-generated copy and no ongoing SEO, compared with $149/month including SEO.',
  summary:
    'Webcentral is a long-running Australian domain and hosting company (since 1997) that sells WordPress website builds from $499 plus a care plan from $89 a month. It says it includes basic SEO setup but does not offer ongoing SEO campaigns.',
  them: {
    price: 'Builds from **$499** (store from $999), plus care plans from **$89 a month**',
    model: 'One-off build fee plus a monthly care plan. “AI generated copy for all pages”',
    seo: 'Basic setup only. It says “we don’t offer ongoing SEO campaigns”',
    speed: 'About 30 to 35 days',
    who: 'A national support team',
  },
  strengths: [
    '**Low entry price** for a WordPress site, with hosting and updates in one place.',
    '**Domains, email and hosting** from a provider that has been doing it since 1997.',
  ],
  stayIf: 'If you only need a simple WordPress site at the lowest build price and will handle SEO yourself, Webcentral is cheap to start.',
  reasons: [
    {
      h3: 'Ongoing SEO, which Webcentral does not offer',
      text: 'Webcentral says it does not offer ongoing SEO campaigns. A site that is never worked on rarely climbs. Bluepeek’s plan includes full monthly SEO: service and suburb pages, fixes and Google Business Profile updates.',
    },
    {
      h3: 'Words written about your business, not generated',
      text: 'Webcentral’s design packages list “AI generated copy for all pages”. We write each site around what your customers actually search for in your suburbs.',
    },
    {
      h3: 'Live in one to two weeks',
      text: 'Webcentral quotes about 30 to 35 days. Most Bluepeek sites go live in one to two weeks once we have your content.',
    },
  ],
  cheaperAnswer:
    'In cash, Webcentral’s entry build ($499 + $89 a month care) is about $3,703 over three years. Bluepeek is $5,215 including GST over three years, and that includes full monthly SEO, which Webcentral says it does not offer.',
  sources: ['https://webcentral.au/', 'https://webcentral.au/website/website-design'],
})

const digitalNext = alt({
  slug: 'digital-next-alternative',
  name: 'Digital Next',
  kind: 'agency',
  region: 'australia',
  blurb: 'Melbourne agency, 30% up front, no published prices, vs $149/mo published.',
  description:
    'Digital Next vs Bluepeek: a Melbourne WordPress agency with milestone payments and no published prices, compared with Bluepeek’s $149/month plan including the build and SEO.',
  summary:
    'Digital Next is a South Melbourne digital agency with experts in Melbourne and Brisbane. It builds WordPress websites paid in milestones, typically 30% up front, and sells SEO and ads separately.',
  them: {
    price: 'Not published',
    model: 'One-off build paid in milestones, “30% of the project upfront”',
    seo: 'Builds are “SEO website designs”. Ongoing SEO is a separate service',
    who: 'A Melbourne and Brisbane team',
  },
  strengths: [
    '**A clear process.** A six-step build with a ten-step pre-launch checklist.',
    '**SEO and ads in one agency**, for businesses that want both from one place.',
  ],
  reasons: [
    {
      h3: 'A published price, nothing up front',
      text: 'Digital Next does not publish prices and typically asks for 30% up front. Bluepeek publishes ours, has no build fee, and the first month is free.',
    },
    {
      h3: 'SEO included, not quoted separately',
      text: 'Our $149 a month plan includes the build and full monthly SEO.',
    },
  ],
  sources: ['https://www.digitalnext.com.au/', 'https://www.digitalnext.com.au/about-us/', 'https://www.digitalnext.com.au/web-design/'],
})

const omg = alt({
  slug: 'online-marketing-gurus-alternative',
  name: 'Online Marketing Gurus',
  kind: 'agency',
  region: 'australia',
  blurb: '200+ person Sydney agency, 8–12 week builds, vs two founders and 1–2 weeks.',
  description:
    'Online Marketing Gurus vs Bluepeek: a 200+ person Sydney agency with 8–12 week WordPress builds and separate SEO retainers, compared with $149/month including the build and SEO.',
  summary:
    'Online Marketing Gurus (OMG) is a Sydney-headquartered agency founded in 2012 with more than 200 specialists across six offices. It builds WordPress and Shopify sites and sells SEO and maintenance as separate retainers.',
  them: {
    price: 'Not published',
    model: 'Project build. Maintenance “available as a separate retainer”',
    seo: 'SEO setup in the build. Ongoing SEO is a separate service',
    speed: '“Eight to twelve weeks” for a small-to-medium WordPress site',
    who: 'A 200+ person agency across six offices',
  },
  strengths: [
    '**Scale and specialists.** More than 200 people across SEO, paid ads and web.',
    '**Ecommerce.** Shopify builds for online stores.',
  ],
  stayIf: 'If you are a larger business with a big SEO and paid ads budget, a large agency like OMG is set up for that scale.',
  reasons: [
    {
      h3: 'Weeks, not months',
      text: 'OMG quotes eight to twelve weeks for a small-to-medium WordPress site. Most Bluepeek sites go live in one to two weeks.',
    },
    {
      h3: 'Small business pricing you can see',
      text: 'OMG does not publish prices and sells SEO and maintenance as separate retainers. Bluepeek is from $149 a month with the build and full monthly SEO included.',
    },
    {
      h3: 'The founders build your site',
      text: 'At Bluepeek you deal directly with Jac and Zach, not an account manager.',
    },
  ],
  sources: ['https://www.onlinemarketinggurus.com.au/about-us/', 'https://www.onlinemarketinggurus.com.au/web-design-and-development/'],
})

const webAlive = alt({
  slug: 'webalive-alternative',
  name: 'WebAlive',
  kind: 'agency',
  region: 'australia',
  blurb: 'Melbourne/Sydney custom build house vs $149/mo websites for local businesses.',
  description:
    'WebAlive vs Bluepeek: a Melbourne and Sydney agency for complex builds, ecommerce and ERP integrations with quoted prices, compared with Bluepeek’s $149/month plan including SEO.',
  summary:
    'WebAlive is a web agency with offices in South Yarra (Melbourne) and Botany (Sydney), claiming more than 20 years and 1,000 projects. It builds WordPress, WooCommerce and Shopify sites, custom software and ERP integrations, on fixed-price or milestone quotes.',
  them: {
    price: 'Not published',
    model: 'Fixed-price or milestone-based quote',
    seo: '“Considered from day one”. Ongoing SEO not stated as included',
    who: 'Teams in Melbourne and Sydney',
  },
  strengths: [
    '**Complex builds.** Custom software, ERP and ecommerce integrations.',
    '**Its own commerce platform**, WebCommander, alongside WordPress and Shopify.',
  ],
  stayIf: 'If you need ERP integration or custom software, an agency like WebAlive is built for that.',
  reasons: [
    {
      h3: 'You need a local business website, not a software project',
      text: 'For trades and local service businesses, what wins work is a fast site with a page per service and suburb plus steady SEO. That is what Bluepeek’s $149 a month plan includes.',
    },
    {
      h3: 'A price on the page',
      text: 'WebAlive quotes each project. Ours is published: first month free, then from $149 a month, no build fee, no lock-in.',
    },
  ],
  sources: ['https://www.webalive.com.au/', 'https://www.webalive.com.au/website-design/'],
})

// ─── Brisbane, Perth, Sydney and Melbourne agencies ──────────────────────────

const city = (c, d) => alt({ ...d, kind: 'agency', region: 'australia', group: 'cities', service: `website-design-${c}` })

const strongDigital = city('brisbane', {
  slug: 'strong-digital-alternative',
  name: 'Strong Digital',
  blurb: 'Brisbane builds from $6,500 + GST, then $149 + GST/mo care, vs $149/mo all-in.',
  description:
    'Strong Digital vs Bluepeek: Brisbane websites from $6,500 + GST plus $149 + GST a month care after year one, compared with Bluepeek’s $149/month with the build and SEO included.',
  summary:
    'Strong Digital is a Kangaroo Point, Brisbane web agency trading since 2016. Its fixed-price websites start at $6,500 + GST (or $650 + GST a month for 12 months), with hosting and care at $149 + GST a month after year one.',
  them: {
    price: 'From **$6,500 + GST** (or $650 + GST a month for 12 months). Care **$149 + GST a month** after year one',
    model: 'Fixed-price build, paid up front or over 12 months',
    seo: 'Local SEO setup on mid and top packages. Ongoing SEO is separate',
    speed: '30 days from kick-off',
    who: 'A Brisbane team',
  },
  strengths: [
    '**Transparent, tiered pricing** with a 30-day launch.',
    '**A money-back promise on strategy:** “Love the direction, or your money back.”',
  ],
  stayIf: 'Strong Digital says it suits established small and medium businesses. If you want a $6,500+ fixed-price build from a Brisbane team, it is a clear option.',
  reasons: [
    {
      h3: 'The three-year maths',
      text: 'At Strong Digital’s starting prices, a $6,500 + GST build plus 24 months of $149 + GST care is **$10,076 + GST over three years**, before ongoing SEO. Bluepeek is **$5,215 over three years, GST included**, with the build and full monthly SEO.',
    },
    {
      h3: 'The same monthly figure, a very different deal',
      text: 'Strong Digital’s care plan is $149 + GST a month after you have paid for the build. Bluepeek’s $149 a month, GST included, is the whole price: build, hosting of your site and monthly SEO.',
    },
  ],
  sources: ['https://strong.digital/pricing/websites/', 'https://strong.digital/web-design-brisbane/', 'https://strong.digital/contact-us/'],
})

const digitalForest = city('brisbane', {
  slug: 'digital-forest-alternative',
  name: 'Digital Forest',
  blurb: 'Brisbane builds from $990 with free hosting for a while vs SEO every month.',
  description:
    'Digital Forest vs Bluepeek: Brisbane websites from $990 with 6–18 months of hosting, compared with Bluepeek’s $149/month including the build and ongoing SEO.',
  summary:
    'Digital Forest is a Brisbane CBD web design company trading since 2014. Its WordPress packages are $990, $1,890 and $3,490, each with 6 to 18 months of hosting and domain included.',
  them: {
    price: 'Packages **$990, $1,890 or $3,490** (GST not stated)',
    model: 'One-off build with 6 to 18 months of hosting and domain included',
    seo: 'SEO setup in the build. Two months of local SEO on the top package only',
    speed: 'Small sites about 2 weeks, larger 4 to 6 weeks',
    who: 'A Brisbane team',
  },
  strengths: [
    '**Low entry price**, with free hosting and a domain for the first 6 to 18 months.',
    '**Fast for small sites**, around two weeks.',
  ],
  reasons: [
    {
      h3: 'What happens after the free period',
      text: 'Digital Forest’s packages include hosting for 6 to 18 months. Ask what it costs after that, and what ongoing SEO costs. Bluepeek’s $149 a month, GST included, does not change after month 18.',
    },
    {
      h3: 'SEO that keeps going',
      text: 'Its top package includes two months of local SEO. Bluepeek includes full SEO every month, for as long as you are with us.',
    },
  ],
  cheaperAnswer:
    'Digital Forest is cheaper up front, from $990. Bluepeek has no build fee and is $149 a month, GST included, with full monthly SEO included the whole time.',
  sources: ['https://digitalforest.com.au/website-design/', 'https://www.digitalforest.com.au/', 'https://digitalforest.com.au/terms-conditions/'],
})

const digitalHitmen = city('perth', {
  slug: 'digital-hitmen-alternative',
  name: 'Digital Hitmen',
  blurb: 'Perth builds $7,000–$20,000+ + GST, 6–12 weeks, vs $149/mo in 1–2 weeks.',
  description:
    'Digital Hitmen vs Bluepeek: Perth websites from $7,000 to $20,000+ (ex GST) over 6–12 weeks, compared with Bluepeek’s $149/month including the build and SEO.',
  summary:
    'Digital Hitmen is an Attadale, Perth agency that builds WordPress, WooCommerce and Shopify sites. It says builds range from $7,000 to $20,000 or more, exclusive of GST, with SEO as an optional add-on.',
  them: {
    price: '**$7,000 to $20,000+**, exclusive of GST. Changes after launch $120 + GST an hour',
    model: 'Deposit on signing, then milestone invoices',
    seo: 'An optional add-on',
    ownership: '“You retain full ownership and access to your website”',
    speed: '6 to 12 weeks',
    who: 'A Perth team',
  },
  strengths: [
    '**Clear ownership:** it says you retain full ownership and access to your website.',
    '**A written refund policy**, and 12 months of free hosting for web design clients.',
  ],
  reasons: [
    {
      h3: 'Thousands up front vs nothing up front',
      text: 'Digital Hitmen starts at $7,000 + GST. Bluepeek’s first year is $1,639, GST included, with the build and full monthly SEO.',
    },
    {
      h3: 'Weeks, not months',
      text: 'It quotes 6 to 12 weeks. Most Bluepeek sites go live in one to two weeks.',
    },
    {
      h3: 'We started in Perth',
      text: 'Bluepeek started in Perth and still builds for WA businesses. See our [Perth results](/website-design-perth).',
    },
  ],
  sources: ['https://www.digitalhitmen.com.au/web-design', 'https://www.digitalhitmen.com.au/payment-refund-policy/'],
})

const theWebShop = city('perth', {
  slug: 'the-web-shop-perth-alternative',
  name: 'The Web Shop',
  blurb: 'Perth one-off sites from $597 vs a site with SEO worked on every month.',
  description:
    'The Web Shop vs Bluepeek: one-off Perth websites from $597 to $997 with SEO setup, compared with Bluepeek’s $149/month including the build and ongoing monthly SEO.',
  summary:
    'The Web Shop has built websites for WA businesses since 2006, with one-off packages of $597, $797 and $997 that include SEO setup, copywriting and images, and no monthly plans.',
  them: {
    price: 'One-off **$597, $797 or $997** (GST not stated)',
    model: 'One-off. “No monthly plans”',
    seo: 'Standard SEO setup at launch',
    contract: '“Once your site’s live, you’re free to leave at any time”',
    ownership: 'Domain in your name. You own the design and content once paid',
    speed: '3 to 9 days',
    who: 'A Perth team, by appointment',
  },
  strengths: [
    '**Very low one-off prices**, including copywriting, images and a basic logo.',
    '**Fast**, at three to nine days, and clear ownership terms.',
  ],
  stayIf: 'If you want the cheapest one-off site and are happy to leave it as it is, The Web Shop is hard to beat on up-front price.',
  reasons: [
    {
      h3: 'A website is not set-and-forget',
      text: 'A one-off site gets SEO set up once. Ranking in your suburbs takes ongoing work: new service and suburb pages, fixes and Google Business Profile updates. That is what Bluepeek’s $149 a month, GST included, pays for.',
    },
    {
      h3: 'More pages for more searches',
      text: 'The Web Shop’s packages are one, five or eight pages. We build a page for each service and suburb you want to be found for.',
    },
  ],
  cheaperAnswer:
    'The Web Shop is cheaper up front, from $597 one-off. Bluepeek is $149 a month, GST included, and that buys ongoing SEO work every month, not just a site.',
  sources: ['https://www.thewebshop.net.au/website-packages-perth/', 'https://www.thewebshop.net.au/contact-us/'],
})

const egSolutions = city('sydney', {
  slug: 'eg-solutions-alternative',
  name: 'EG Solutions',
  title: 'Looking for an EG Solutions Alternative? How Bluepeek Compares',
  blurb: 'Sydney builds from $3,500 + GST, SEO from $990/mo, vs $149/mo with SEO.',
  description:
    'EG Solutions vs Bluepeek: Sydney websites from $3,500 + GST with ongoing SEO from $990 a month, compared with Bluepeek’s $149/month including the build and SEO.',
  summary:
    'EG Solutions is a Parramatta web agency trading since 2018. Its Launch website is from $3,500 + GST, hosting is from $30 + GST a month after year one, and ongoing SEO starts from $990 a month.',
  them: {
    price: 'From **$3,500 + GST**. Hosting from $30 + GST a month after year one. SEO from **$990 a month**',
    model: 'One-off: 40% deposit, 30% at design approval, 30% at launch',
    seo: 'On-page SEO and Google Business Profile setup included. Ongoing SEO from $990 a month',
    contract: 'Retainers: “No lock-in, no minimum terms”',
    ownership: '“Once built and paid for, the website is 100% yours”',
    speed: '2 to 4 weeks',
    who: 'A Sydney team',
  },
  strengths: [
    '**Clear payment schedule and ownership.** It says the site is 100% yours once paid.',
    '**Google Business Profile setup included** in builds.',
  ],
  reasons: [
    {
      h3: 'Ongoing SEO for a fraction of the price',
      text: 'EG Solutions’ ongoing SEO starts from $990 a month on top of the build. Bluepeek’s full monthly SEO is inside the $149 a month, GST included, with the build.',
    },
    {
      h3: 'No deposit',
      text: 'EG Solutions takes 40% at kick-off. Bluepeek has no build fee and the first month is free.',
    },
  ],
  sources: ['https://egsolutions.com.au/affordable-web-design-sydney/', 'https://egsolutions.com.au/packages/'],
})

const webGlobals = city('sydney', {
  slug: 'webglobals-alternative',
  name: 'WebGlobals',
  blurb: 'Sydney builds from $450 ex GST, local SEO $750/mo, vs $149/mo with SEO.',
  description:
    'WebGlobals vs Bluepeek: Parramatta websites from $450 ex GST with local SEO at $750 a month + GST, compared with Bluepeek’s $149/month including the build and SEO.',
  summary:
    'WebGlobals is a Parramatta agency trading since 2017. Its build packages are $450 to $2,400 ex GST, hosting is from $25 a month, and local SEO is $750 a month + GST.',
  them: {
    price: 'Builds **$450, $750, $1,350 or $2,400** ex GST. Hosting from $25 a month. Local SEO **$750 a month + GST**',
    model: '50% deposit, balance on completion',
    seo: 'Not in build packages. Local SEO $750 a month + GST',
    contract: 'Care plans: no lock-in, 30 days’ notice',
    ownership: '“On full payment, you own the website we build for you”',
    speed: '1 to 6 weeks depending on package',
    who: 'A Parramatta team',
  },
  strengths: [
    '**A fully itemised public price list**, ex GST.',
    '**Clear ownership:** domain, hosting and accounts held in your name.',
  ],
  reasons: [
    {
      h3: 'The real monthly number',
      text: 'A WebGlobals site with hosting and local SEO is $25 + $750 + GST a month after the build. Bluepeek is $149 a month, GST included, for the build, the site and full monthly SEO.',
    },
    {
      h3: 'No page builder',
      text: 'Most WebGlobals sites are WordPress with Elementor Pro. We hand-build every site, which keeps pages light and fast on a phone.',
    },
  ],
  sources: ['https://webglobals.com.au/pricing/', 'https://webglobals.com.au/terms-and-conditions/'],
})

const altaImage = city('melbourne', {
  slug: 'alta-image-alternative',
  name: 'Alta Image',
  title: 'Looking for an Alta Image Web Design Alternative? How Bluepeek Compares',
  blurb: 'Melbourne one-off sites from $750 + GST vs SEO worked on every month.',
  description:
    'Alta Image Web Design vs Bluepeek: Melbourne websites from $750 + GST to $2,995, compared with Bluepeek’s $149/month including the build and ongoing monthly SEO.',
  summary:
    'Alta Image Web Design is a Narre Warren, Melbourne studio in business since 2010. It sells one-off websites from $750 + GST (an AI-built site) up to $2,995, with a year of hosting included.',
  them: {
    price: 'AI site **$750 + GST** then $350 + GST a year. Other packages $1,295 to $2,995',
    model: 'One-off build, with a year of hosting included',
    seo: 'Initial SEO in the build. Ongoing SEO is separate',
    who: 'A Melbourne studio, by appointment',
  },
  strengths: [
    '**Low fixed prices** with domain, email and a year of hosting included.',
    '**Focused on tradies and local services.**',
  ],
  reasons: [
    {
      h3: 'SEO set up once vs worked on every month',
      text: 'Alta Image includes initial SEO, with ongoing SEO sold separately. Bluepeek’s $149 a month, GST included, covers full SEO every month.',
    },
    {
      h3: 'Written for your suburbs, not generated',
      text: 'Its entry option is an AI-built site. We write each page around what your customers actually search in your area.',
    },
  ],
  cheaperAnswer:
    'Alta Image is cheaper up front, from $750 + GST. Bluepeek is $149 a month, GST included, with ongoing monthly SEO included, not just a one-off setup.',
  sources: ['https://altaimage.com.au/web-design-prices/', 'https://altaimage.com.au/web-design-for-tradies/'],
})

const designBox = city('melbourne', {
  slug: 'design-box-digital-alternative',
  name: 'Design Box Digital',
  blurb: 'Melbourne SEO agency, sites from $3,300, SEO $1,500+/mo, vs $149/mo all-in.',
  description:
    'Design Box Digital vs Bluepeek: Melbourne business sites from $3,300 with SEO at $1,500 to $5,000+ a month, compared with Bluepeek’s $149/month including the build and SEO.',
  summary:
    'Design Box Digital is a Melbourne SEO-led agency with over twenty years of experience. Its business sites start from $3,300, and its ongoing SEO costs $1,500 to $5,000 or more a month.',
  them: {
    price: 'Business sites from **$3,300**. Landing pages from $1,100. SEO **$1,500 to $5,000+ a month**',
    model: 'One-off build',
    seo: 'Initial SEO in the build. Ongoing SEO $1,500 to $5,000+ a month',
    contract: '“No lock-in”',
    ownership: '“You own the site”',
    who: 'A Melbourne team',
  },
  strengths: [
    '**Deep SEO experience**, over twenty years.',
    '**Clear terms:** you own the site, no lock-in, and it says it does not hold WordPress files hostage.',
  ],
  stayIf: 'If you have a $1,500+ a month SEO budget for competitive city-wide terms, an SEO-led agency like Design Box is built for that.',
  reasons: [
    {
      h3: 'Local SEO at a small business price',
      text: 'Design Box’s ongoing SEO is $1,500 to $5,000+ a month. For a local business targeting its own suburbs, Bluepeek includes full monthly SEO in $149 a month, GST included, with the build.',
    },
  ],
  sources: ['https://www.designbox.com.au/web-design/', 'https://www.designbox.com.au/how-much-does-a-website-cost-in-melbourne-2026/'],
})

// ─── AI and DIY website builders ─────────────────────────────────────────────

const BUILDER_WHO = 'You, plus the platform’s help centre'
const VERCEL_AI_CRAWLERS = 'https://vercel.com/blog/the-rise-of-the-ai-crawler'
const GOOGLE_JS_SEO = 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics'

const lovable = alt({
  slug: 'lovable-website-alternative',
  name: 'Lovable',
  title: 'Built Your Business Website on Lovable? The Done-for-You Alternative',
  metaTitle: 'Lovable Alternative for Business Websites (2026)',
  kind: 'builder',
  region: 'australia',
  blurb: 'An AI app builder you prompt yourself vs a site built and ranked for you.',
  description:
    'Lovable vs Bluepeek for a small business website: an AI builder you prompt yourself, compared with a hand-built site with local SEO done for you from $149/month.',
  summary:
    'Lovable is an AI app builder: you describe what you want and it writes the code. It is excellent for prototypes and apps. Its own docs say its SEO review does not assess content quality, search intent, competitor strength or backlinks, which is most of what decides local rankings.',
  them: {
    price: 'Free plan. Pro **$25 a month** and Business $50 a month, as listed on its pricing page',
    model: 'You, by prompting the AI',
    seo: 'Automated checks and one-click meta fixes. No one does the SEO work for you',
    pages: 'Server-rendered for apps created since 13 May 2026. Older React apps are pre-rendered only for verified crawlers',
    ownership: 'Code download on paid plans, and GitHub sync',
    who: BUILDER_WHO,
  },
  strengths: [
    '**Fast to a first version.** You can have something on screen in minutes.',
    '**Real code you can take.** Paid plans can download the code, and projects sync to GitHub.',
    '**SEO basics are improving.** New apps are server-rendered, every project gets a robots.txt, and there are one-click fixes for meta tags and structured data.',
  ],
  stayIf: 'If you are building an app, a prototype or an internal tool, Lovable is a great choice. For a local business that needs to win searches in its suburbs, the code is the easy part.',
  reasons: [
    {
      h3: 'The tool does not do the part that ranks',
      text: 'Lovable’s SEO docs say its review does not evaluate “content quality, search intent, competitor strength, backlink quality, brand trust, or conversions”, and that starting metadata is generic. Ranking for “plumber Southport” comes from exactly those things: a page per service and suburb, written for what people search, a strong Google Business Profile and steady work. That is what Bluepeek does every month.',
    },
    {
      h3: 'Older Lovable sites can look empty to some bots',
      text: 'Lovable apps created before 13 May 2026 are React single-page apps. Lovable pre-renders them only for verified crawlers on its hosting, and its docs warn that content that loads late may be missing; other bots and link checkers see the bare app. Vercel’s research found most major AI crawlers, including GPTBot and ClaudeBot, do not run JavaScript. Every Bluepeek page is delivered as finished HTML that Google and AI search can read.',
    },
    {
      h3: 'Your time is worth more than $25 a month',
      text: 'Prompting, fixing, writing every page and keeping it all up to date is hours of your week. With Bluepeek, $149 a month buys a finished site and the monthly SEO, done by people who build these every week.',
    },
  ],
  faqs: [
    {
      q: 'Can Google index a Lovable website?',
      a: 'Yes. Lovable apps created since 13 May 2026 use server-side rendering, and older apps are pre-rendered for verified crawlers on Lovable hosting. Being indexable is not the same as ranking: Lovable’s own docs say its SEO review does not assess content, search intent or backlinks.',
    },
    {
      q: 'Can you rebuild my Lovable site?',
      a: 'Yes. We rebuild it as a fast, hand-built site with a page for each service and suburb, move your domain, redirect the old addresses and then run the monthly SEO. There is no build fee.',
    },
  ],
  cheaperAnswer:
    'Lovable is cheaper in cash, from $25 a month on Pro. You do the building, writing and SEO yourself. Bluepeek is $149 a month with the site built for you and full monthly SEO included.',
  sources: ['https://lovable.dev/pricing', 'https://docs.lovable.dev/features/seo-aeo', 'https://docs.lovable.dev/integrations/github', VERCEL_AI_CRAWLERS, GOOGLE_JS_SEO],
})

const wix = alt({
  slug: 'wix-alternative',
  name: 'Wix',
  title: 'Looking for a Wix Alternative for Your Business Website?',
  metaTitle: 'Wix Alternative for Small Business (2026)',
  kind: 'builder',
  region: 'australia',
  blurb: 'A DIY builder you can’t export vs a done-for-you site you own.',
  description:
    'Wix vs Bluepeek: a DIY builder whose sites cannot be hosted elsewhere, compared with a hand-built website you own, with local SEO done for you from $149/month.',
  summary:
    'Wix is a drag-and-drop and AI website builder. Its SEO tools have improved a lot, with server-side rendering, editable robots.txt, redirects and structured data, but you still do the building, writing and SEO yourself, and Wix sites cannot be moved to another host.',
  them: {
    price: 'Premium plans priced by location. The free plan shows Wix ads and a wixsite.com address',
    model: 'You, with drag-and-drop and AI tools',
    seo: 'Good built-in tools. The SEO work is yours to do',
    pages: 'Server-side rendered',
    ownership: '“The SaaS architecture does not support external hosting”: the site cannot be moved off Wix',
    who: BUILDER_WHO,
  },
  strengths: [
    '**Capable SEO tooling.** Server-side rendering, an editable robots.txt, automatic sitemaps, canonical tags, 301 redirects and structured data.',
    '**Easy to start**, with a huge template library.',
  ],
  stayIf: 'If you enjoy building and have the time to write pages and do your own SEO, Wix is a reasonable DIY choice.',
  reasons: [
    {
      h3: 'You can’t take a Wix site with you',
      text: 'Wix’s help centre says its architecture “does not support external hosting”. If you leave, you rebuild. With Bluepeek you own the domain, the content and the site.',
    },
    {
      h3: 'Tools are not the work',
      text: 'Wix gives you SEO settings. It does not write your service and suburb pages, build your Google Business Profile or keep improving the site each month. Bluepeek’s plan includes that work.',
    },
    {
      h3: 'Fixed URL patterns',
      text: 'Wix blog posts default to /post/ and products to /product-page/. You can customise them, but Wix warns that changes can affect rankings. We set clean addresses from day one.',
    },
  ],
  cheaperAnswer:
    'Wix costs less in cash if you build and run the site yourself. Bluepeek is $149 a month with the site built for you and full monthly SEO included, first month free.',
  sources: [
    'https://www.wix.com/plans',
    'https://www.wix.com/seo',
    'https://support.wix.com/en/article/viewing-your-pages-source-code-the-way-search-engines-do',
    'https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere',
    'https://support.wix.com/en/article/customizing-your-pages-url-structure-in-seo-settings',
    'https://support.wix.com/en/article/removing-wix-banners-and-ads',
  ],
})

const squarespace = alt({
  slug: 'squarespace-alternative',
  name: 'Squarespace',
  title: 'Looking for a Squarespace Alternative for Your Business Website?',
  metaTitle: 'Squarespace Alternative for Small Business (2026)',
  kind: 'builder',
  region: 'australia',
  blurb: 'Beautiful templates, locked robots.txt, partial export vs a site built and ranked for you.',
  description:
    'Squarespace vs Bluepeek: template sites from A$17/month that you build and optimise yourself, compared with a hand-built site with local SEO done for you from $149/month.',
  summary:
    'Squarespace is a template-led website builder with beautiful designs, priced from A$17 a month billed annually. You build and optimise the site yourself, some SEO settings are fixed by the platform, and its export covers only part of a site.',
  them: {
    price: 'From **A$17 a month** billed annually (A$24 monthly). Code injection not on Basic',
    model: 'You, from a template',
    seo: 'Automatic basics. The SEO work is yours to do',
    pages: 'Hosted template pages',
    ownership: 'Export is a WordPress file that leaves out store pages, style settings and custom CSS',
    who: BUILDER_WHO,
  },
  strengths: [
    '**Beautiful templates**, especially for creative and portfolio businesses.',
    '**Sensible SEO defaults:** automatic sitemap, canonical tags, schema and free SSL.',
  ],
  stayIf: 'If you are a photographer or creative who wants a beautiful portfolio and is happy to manage it yourself, Squarespace is a good fit.',
  reasons: [
    {
      h3: 'Some SEO settings are locked',
      text: 'Squarespace’s help centre says every site uses the same robots.txt, which users cannot edit, and its automatic schema cannot be edited or removed. We control those details on every site we build.',
    },
    {
      h3: 'Leaving means rebuilding',
      text: 'Squarespace exports a WordPress file that leaves out store and portfolio pages, style settings and custom CSS. With Bluepeek you own the domain, the content and the site.',
    },
    {
      h3: 'Someone still has to do the SEO',
      text: 'A template does not write your suburb pages or work on your Google Business Profile. Bluepeek’s $149 a month includes that.',
    },
  ],
  cheaperAnswer:
    'Squarespace costs less in cash if you do the work. Bluepeek is $149 a month with the site built for you and full monthly SEO included, first month free.',
  sources: [
    'https://www.squarespace.com/pricing',
    'https://support.squarespace.com/hc/en-us/articles/206543207-Understanding-Google-SEO-emails-and-console-errors',
    'https://support.squarespace.com/hc/en-us/articles/206744067-What-Squarespace-does-for-SEO',
    'https://support.squarespace.com/hc/en-us/articles/206566687-Exporting-your-site',
  ],
})

const godaddy = alt({
  slug: 'godaddy-website-builder-alternative',
  name: 'GoDaddy Website Builder',
  title: 'Looking for a GoDaddy Website Builder Alternative?',
  metaTitle: 'GoDaddy Website Builder (Airo) Alternative (2026)',
  kind: 'builder',
  region: 'australia',
  blurb: 'Prompt-to-code Airo builder, branding removal “coming soon”, vs done for you.',
  description:
    'GoDaddy’s Airo AI Builder vs Bluepeek: an AI code generator you prompt yourself, compared with a hand-built business website with local SEO done for you from $149/month.',
  summary:
    'GoDaddy’s website builder is now Airo AI Builder, which writes React code from your prompts. Publishing starts on the Starter plan, and its pricing page lists removing Airo branding as “coming soon”.',
  them: {
    price: 'Starter **$14.95 a month**, Professional $39.95, billed annually. Free plan is preview only',
    model: 'You, by prompting the AI',
    seo: 'Automatic titles, meta descriptions and structured data. The SEO work is yours to do',
    pages: 'React code. Whether pages are server-rendered is not documented',
    ownership: '“Download your code anytime” on paid plans',
    who: BUILDER_WHO,
  },
  strengths: [
    '**Your code is yours.** Paid plans can download it, and GoDaddy says everything it creates is yours.',
    '**Automatic basics:** structured data, titles, meta descriptions and search engine submission.',
  ],
  reasons: [
    {
      h3: 'Your site, without someone else’s branding',
      text: 'GoDaddy’s pricing page lists “Remove Airo branding” as coming soon. Bluepeek sites carry only your brand, plus a small “Built by BluePeek” credit in the footer.',
    },
    {
      h3: 'Prompts don’t write local pages that rank',
      text: 'An AI builder can generate a page. Choosing the services and suburbs worth a page, writing them for what people search and improving them every month is the work that ranks, and it is in Bluepeek’s plan.',
    },
  ],
  cheaperAnswer:
    'GoDaddy’s builder costs less in cash if you build and run the site yourself. Bluepeek is $149 a month with the site built for you and full monthly SEO included.',
  sources: [
    'https://www.godaddy.com/en-au/websites/website-builder',
    'https://airo-builder.godaddy.com/discover/features',
    'https://www.godaddy.com/en-au/help/improve-how-my-airo-ai-builder-site-appears-in-search-results-43003',
  ],
})

const webflow = alt({
  slug: 'webflow-alternative',
  name: 'Webflow',
  title: 'Looking for a Webflow Alternative for Your Business Website?',
  metaTitle: 'Webflow Alternative for Small Business (2026)',
  kind: 'builder',
  region: 'australia',
  blurb: 'A pro design tool with a learning curve vs a site built and ranked for you.',
  description:
    'Webflow vs Bluepeek: a professional visual builder you (or a designer) run, compared with a hand-built business website with local SEO done for you from $149/month.',
  summary:
    'Webflow is a professional visual website builder and CMS used by designers and agencies, priced per site in US dollars. It is powerful, but it has a real learning curve, and you or a designer still do the build and SEO.',
  them: {
    price: 'Site plans from **US$15 a month** (Basic) or US$25 (CMS), billed yearly',
    model: 'You or a designer you hire',
    seo: 'Strong SEO controls. The SEO work is yours to do',
    pages: 'Published as HTML pages',
    ownership: 'Code export only on Workspace plans, and it leaves out CMS, ecommerce, forms and site search',
    who: 'You, or the designer you hire',
  },
  strengths: [
    '**Design freedom** for professional designers.',
    '**Good SEO controls:** schema, CMS-driven meta tags, sitemaps and 301 redirects.',
  ],
  stayIf: 'If you have a designer who already works in Webflow, it is a strong platform.',
  reasons: [
    {
      h3: 'You still need someone to build and run it',
      text: 'Webflow is a tool for designers. Unless you learn it, you pay a designer on top of the plan, and SEO is extra again. Bluepeek’s $149 a month covers the build and the monthly SEO.',
    },
    {
      h3: 'Export has limits',
      text: 'Webflow’s help centre says code export is only on Workspace plans, and exported sites lose CMS content, ecommerce, forms and site search. Bluepeek clients own their domain, content and site.',
    },
  ],
  cheaperAnswer:
    'Webflow’s plan costs less, but you or a paid designer do the build and SEO. Bluepeek is $149 a month with the site built for you and full monthly SEO included.',
  sources: [
    'https://webflow.com/pricing',
    'https://webflow.com/feature/seo',
    'https://help.webflow.com/hc/en-us/articles/33961386739347-How-do-I-export-my-Webflow-site-code',
    'https://help.webflow.com/hc/en-us/articles/33961362705171-Page-URLs',
  ],
})

const hostinger = alt({
  slug: 'hostinger-website-builder-alternative',
  name: 'Hostinger AI Builder',
  title: 'Looking for a Hostinger Website Builder Alternative?',
  metaTitle: 'Hostinger Website Builder Alternative (2026)',
  kind: 'builder',
  region: 'australia',
  blurb: 'Cheap intro price paid up front, renews higher, vs $149/mo done for you.',
  description:
    'Hostinger AI Builder vs Bluepeek: a budget builder paid up front that renews at a higher price, compared with a hand-built business website with SEO done for you from $149/month.',
  summary:
    'Hostinger AI Builder is a budget website builder bundled with hosting. Its introductory prices are paid up front for the whole term and renew at a higher monthly rate, and you build and optimise the site yourself.',
  them: {
    price: 'Low introductory prices paid up front. Premium renews at **A$15.89 a month**',
    model: 'You, with drag-and-drop or AI',
    seo: 'Automatic basics. The SEO work is yours to do',
    pages: 'Server-side rendered',
    ownership: 'Manual-mode sites export to WordPress without styles, layout, forms or SEO settings',
    who: BUILDER_WHO,
  },
  strengths: [
    '**Very low entry price** while the introductory offer lasts.',
    '**Server-side rendering** for its AI Builder sites.',
  ],
  reasons: [
    {
      h3: 'Know the renewal price',
      text: 'Hostinger’s plans are paid up front for the whole term, then renew at a higher monthly rate. Bluepeek has one price, $149 a month, no lock-in and the first month free.',
    },
    {
      h3: 'Leaving means rebuilding',
      text: 'Hostinger says manual-mode sites export to WordPress without styles, layout, online store, forms or SEO settings. With Bluepeek you own the domain, the content and the site.',
    },
    {
      h3: 'Cheap hosting is not marketing',
      text: 'A builder will not write your service and suburb pages or improve your Google Business Profile. Bluepeek’s plan includes that work every month.',
    },
  ],
  cheaperAnswer:
    'Hostinger costs less in cash if you build and run the site yourself. Bluepeek is $149 a month with the site built for you and full monthly SEO included.',
  sources: [
    'https://www.hostinger.com/au/website-builder',
    'https://www.hostinger.com/support/10771376-hostinger-ai-builder-agentic-mode-seo-settings/',
    'https://www.hostinger.com/support/6572573-website-builder-how-to-export-content-to-wordpress',
  ],
})

const framer = alt({
  slug: 'framer-alternative',
  name: 'Framer',
  title: 'Looking for a Framer Alternative for Your Business Website?',
  metaTitle: 'Framer Alternative for Small Business (2026)',
  kind: 'builder',
  region: 'australia',
  blurb: 'A designer’s site builder vs a business website built and ranked for you.',
  description:
    'Framer vs Bluepeek: a design-led site builder you (or a designer) run, compared with a hand-built business website with local SEO done for you from $149/month.',
  summary:
    'Framer is a design-led website builder loved by designers for marketing and portfolio sites. A custom domain needs a paid plan, and you or a designer still build the site and do the SEO.',
  them: {
    price: 'Free plan for non-commercial use. Paid plans in AUD, needed for a custom domain',
    model: 'You or a designer you hire',
    seo: 'Built-in settings. The SEO work is yours to do',
    pages: 'Hosted pages published by Framer',
    who: 'You, or the designer you hire',
  },
  strengths: [
    '**Beautiful design and animation** with a designer-friendly editor.',
    '**Fast to publish** marketing and portfolio pages.',
  ],
  stayIf: 'If you are a designer, or have one who works in Framer, it is a great tool for good-looking marketing pages.',
  reasons: [
    {
      h3: 'Looks are half the job',
      text: 'A local business site has to be found. That means a page for each service and suburb, written for what people search, plus steady SEO and Google Business Profile work. Bluepeek’s $149 a month includes all of it.',
    },
    {
      h3: 'You still need someone to build it',
      text: 'Unless you learn Framer, you pay a designer on top of the plan, and SEO is extra again. With Bluepeek the build is included and there is no build fee.',
    },
  ],
  cheaperAnswer:
    'Framer’s plans cost less, but you or a paid designer do the build and the SEO. Bluepeek is $149 a month, GST included, with the site built for you and full monthly SEO.',
  sources: ['https://www.framer.com/pricing', 'https://www.framer.com/help/articles/how-do-i-remove-the-made-in-framer-badge-from-my-website/'],
})

const durable = alt({
  slug: 'durable-ai-website-alternative',
  name: 'Durable',
  title: 'Looking for a Durable AI Website Builder Alternative?',
  metaTitle: 'Durable AI Website Builder Alternative (2026)',
  kind: 'builder',
  region: 'australia',
  blurb: 'An AI site in 30 seconds vs a site written for your suburbs, by people.',
  description:
    'Durable vs Bluepeek: an AI website builder and CRM for service businesses, compared with a hand-built website with local SEO done by people, from $149/month.',
  summary:
    'Durable is an AI website builder with a built-in CRM, aimed at local service businesses. Paid plans add Google Business Profile tools, review requests and an automatic blog, and the free plan is a private preview only.',
  them: {
    price: 'Launch **$25 a month** and Grow $49 a month, as listed on its pricing page. Free plan is preview only',
    model: 'AI generates it, you edit it',
    seo: 'Automatic sitemap, metadata and structured data. Structured data is not editable',
    pages: 'Hosted by Durable',
    ownership: 'Keeping a Durable domain on exit requires a minimum subscription time',
    who: BUILDER_WHO,
  },
  strengths: [
    '**Made for service businesses**, with a CRM, invoicing and review requests built in.',
    '**Google Business Profile tools and an automatic blog** on paid plans.',
    '**Very fast** to get a first version live.',
  ],
  reasons: [
    {
      h3: 'AI-written pages all start to sound the same',
      text: 'An AI builder writes from a prompt. We write every page around what your customers actually search in your suburbs, check who already ranks there, and build to beat them.',
    },
    {
      h3: 'Control over the details that rank',
      text: 'Durable’s help centre says its structured data is not directly editable, and its pricing FAQ says it does not offer extensive HTML customisation. We control every title, heading, schema block and redirect on the sites we build.',
    },
    {
      h3: 'A person improving it every month',
      text: 'Bluepeek’s $149 a month, GST included, covers ongoing SEO done by people: new pages, fixes and Google Business Profile updates.',
    },
  ],
  cheaperAnswer:
    'Durable costs less in cash. Bluepeek is $149 a month, GST included, with a hand-built site and full monthly SEO done by people.',
  sources: [
    'https://durable.com/pricing',
    'https://help.durable.com/en/articles/14808635-understanding-durable-s-foundational-seo-features',
    'https://help.durable.com/en/articles/11322347-durable-domains-transfer-policy',
  ],
})

export const POSTS = [thrive, fiveByFive, goldCoastWebsites, whitePeak, sevenThVision, wpCreative, bulldogDigital, webWeavers, dollopDigital, xappon, localsearch, yellow, webcentral, omg, digitalNext, webAlive, strongDigital, digitalForest, digitalHitmen, theWebShop, egSolutions, webGlobals, altaImage, designBox, lovable, wix, squarespace, godaddy, webflow, hostinger, framer, durable]
