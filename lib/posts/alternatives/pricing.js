// "How much does an X website cost?" posts. Same rules as ./make.js: every figure
// is the provider's own published price, verbatim in substance, dated and sourced.
import { CHECKED_ON } from './make'

const DATE = '2026-12-01'

function pricingPost(d) {
  return {
    slug: d.slug,
    kind: 'alternative',
    group: 'pricing',
    competitor: d.name,
    blurb: d.blurb,
    title: `How Much Does ${d.subject} Cost? (2026 Prices)`,
    metaTitle: d.metaTitle || `${d.subject.replace(/^(a|an) /, '')} Cost: 2026 Prices Explained`,
    description: d.description,
    targetQuery: `${d.name.toLowerCase()} website cost`,
    primaryService: 'website-design-australia',
    date: DATE,
    updated: '2026-12-29',
    readTime: '5 min read',
    intro: `**Short answer:** ${d.answer} Bluepeek’s comparison: $199 a month, GST included, with the website build and full monthly SEO, no build fee, no lock-in contract, and payment due at signup.`,
    sections: [
      {
        h2: `${d.name}’s published prices`,
        table: { headers: ['Item', 'Published price'], rows: d.prices },
        after: [`From ${d.name}’s own pages, checked on ${CHECKED_ON}. Prices change, so confirm the current figures with ${d.name} before you sign.`],
      },
      {
        h2: 'What it costs over three years',
        paragraphs: ['Most people compare the first invoice. The number that matters is what you pay while you have the site. Using the published starting prices:'],
        table: {
          headers: ['', d.name, 'Bluepeek'],
          rows: [...d.threeYear, ['SEO work', d.seo, 'Included every month']],
        },
        after: d.threeYearNote ? [d.threeYearNote] : undefined,
      },
      {
        h2: 'The terms that change the real price',
        bullets: d.terms,
      },
      {
        h2: `Questions to ask ${d.name} before you sign`,
        bullets: [
          '**What will I pay in total over three years**, including hosting, SEO and any setup fee?',
          '**Is there a minimum term**, and what does it cost to leave early?',
          '**Who owns the site and the domain** if I leave, and can I take the site with me?',
          '**Is ongoing SEO included**, and what exactly is done each month?',
          '**Are prices including or excluding GST?**',
        ],
      },
      {
        h2: 'The Bluepeek alternative',
        paragraphs: [
          'Bluepeek is a Gold Coast web design and SEO studio. Starter costs $199 a month, GST included, for a hand-built website and full monthly SEO. No build fee, no lock-in contract, you own the domain and the site. The first month is due at signup.',
          `Read our [side-by-side comparison with ${d.name}](/blog/${d.compareSlug}), see [every provider we have compared](/blog/website-provider-alternatives-australia), or [get a quote](/#contact).`,
        ],
      },
    ],
    faqs: [
      { q: `How much does ${d.subject} cost?`, a: d.answer },
      ...(d.faqs || []),
      {
        q: 'What does a Bluepeek website cost?',
        a: '$199 a month, GST included, with the website build and full monthly SEO. There is no build fee and no lock-in contract, and the first month is due at signup.',
      },
    ],
    sources: d.sources,
  }
}

const localsearch = pricingPost({
  slug: 'localsearch-website-cost',
  name: 'Localsearch',
  subject: 'a Localsearch Website',
  compareSlug: 'localsearch-website-alternative',
  blurb: '$299/mo + GST for the site, $499/mo + GST for SEO, and the terms.',
  description:
    'Localsearch website pricing in 2026: from $299/month + GST, SEO from $499/month + GST, what that totals over three years, and the minimum terms in its contract.',
  answer:
    'Localsearch publishes website subscriptions from $299 a month + GST, covering the build, hosting and updates. SEO is a separate product from $499 a month + GST. Its terms set a 12-month minimum for website subscriptions.',
  prices: [
    ['Website subscription', 'From **$299 a month + GST** (build, hosting and updates)'],
    ['SEO and local search', 'From **$499 a month + GST**'],
    ['GST', 'Prices are exclusive of GST'],
  ],
  threeYear: [
    ['Website, 36 months', '$10,764 + GST', '$7,164, GST included'],
    ['Website plus SEO, 36 months', '$28,728 + GST', '$7,164, GST included'],
  ],
  seo: 'From $499 a month + GST, separate',
  terms: [
    '**Minimum term.** Its pricing page says month to month with 30 days’ notice, but its Module 1 terms (16 November 2026) say “Website Subscription Services have a minimum term of 12 months”. Its subscription agreement says you may be liable for fees for the rest of the term if you end it early.',
    '**SEO minimum.** Its terms set a 6-month minimum for SEO.',
    '**Domains.** Domain names have a separate 24-month minimum term in its Module 1 terms.',
    '**Ownership.** Its terms say Localsearch keeps the rights to its website platforms, and HTML5 websites “cannot be exported or hosted elsewhere”.',
  ],
  faqs: [
    {
      q: 'Does Localsearch include SEO with its websites?',
      a: 'Its sites are described as “SEO-ready”, but ongoing SEO is a separate product from $499 a month + GST, with a 6-month minimum in its terms.',
    },
  ],
  sources: [
    'https://business.localsearch.com.au/pricing',
    'https://business.localsearch.com.au/websites',
    'https://www.localsearch.com.au/public/module-1-digital-marketing-services.pdf',
    'https://www.localsearch.com.au/public/subscription-agreement.pdf',
  ],
})

const yellow = pricingPost({
  slug: 'yellow-pages-website-cost',
  name: 'Yellow',
  subject: 'a Yellow Pages Website',
  compareSlug: 'yellow-pages-website-alternative',
  blurb: '$59–$99/mo plus $999–$3,999 setup, and the 12-month minimum.',
  description:
    'Yellow Pages (Thryv) website pricing in 2026: $59 to $99 a month plus $999 to $3,999 setup, the minimum term, cancellation fees and what happens to your domain.',
  answer:
    'Yellow Websites, sold by Thryv Australia, cost from $59, $79 or $99 a month, plus a setup fee of $999, $1,199 or $3,999, including GST. Its product page states a 12-month minimum, and SEO is sold separately.',
  prices: [
    ['Foundation (3 pages)', 'From **$59 a month** + **$999 setup**'],
    ['Professional (7 pages)', 'From **$79 a month** + **$1,199 setup**'],
    ['Premium (30 pages)', 'From **$99 a month** + **$3,999 setup**'],
    ['GST', '“All prices include GST”'],
  ],
  threeYear: [
    ['Foundation, 36 months', '$3,123 (3 pages, you edit it)', '$7,164, GST included'],
    ['Professional, 36 months', '$4,043 (7 pages)', '$7,164, GST included'],
    ['Premium, 36 months', '$7,563 (30 pages)', '$7,164, GST included'],
  ],
  seo: 'A separate product',
  threeYearNote: 'Yellow’s smaller plans cost less in cash over three years. They do not include SEO, and Foundation sites are edited by you in a DIY portal.',
  terms: [
    '**Minimum term.** The product page says “The Minimum Period is 12 months” and that cancellation fees apply during it. Thryv’s April 2025 customer terms say 6 months unless your order says otherwise.',
    '**Cancellation fee.** The terms say it is the total remaining price for the minimum period, and setup fees are non-refundable.',
    '**Domain.** The terms say subdomains will not be transferred, a domain “may” be, and an admin fee may apply.',
    '**Design.** The terms say its websites are “not ‘made to measure’”.',
  ],
  sources: [
    'https://www.yellow.com.au/product/yellow-websites/',
    'https://corporate.thryv.com.au/pdfs/Thryv-Australia-Customer-Terms-Apr-2025.pdf',
  ],
})

const fiveByFive = pricingPost({
  slug: 'five-by-five-website-cost',
  name: 'Five by Five',
  subject: 'a Five by Five Website',
  compareSlug: 'five-by-five-alternative',
  blurb: '$5,000 + GST builds, $290–$1,770 + GST/mo hosting, $1,400+ packages.',
  description:
    'Five by Five website pricing in 2026: builds from $5,000 + GST, hosting and care from $290 + GST a month, marketing packages, deposits and minimum terms.',
  answer:
    'Five by Five’s websites start from $5,000 + GST, with hosting and care plans from $290 + GST a month. Monthly marketing packages start from $1,400 a month, and a 50% deposit is required before design work.',
  prices: [
    ['Website build', 'From **$5,000 + GST**'],
    ['Hosting only', '**$290 + GST a month**'],
    ['Hosting and care plans', '$460, $900 or $1,770 + GST a month'],
    ['Marketing packages', 'From $1,400, $2,500 or $4,000 a month'],
  ],
  threeYear: [
    ['Build plus hosting, 36 months', '$15,440 + GST', '$7,164, GST included'],
  ],
  seo: 'In some packages only, otherwise separate',
  terms: [
    '**Deposit.** Its terms require a 50% deposit before design work.',
    '**Package minimum.** Three months, then month to month, with 30 days’ written notice.',
    '**Ownership.** Its terms say the website and code remain its property until accounts are paid in full, and scripts it writes remain its copyright.',
    '**Who it is for.** It says its typical client turns over more than $1 million with five or more staff.',
  ],
  sources: [
    'https://www.fivebyfive.com.au/services/web-design/',
    'https://www.fivebyfive.com.au/services/hosting-and-support/',
    'https://www.fivebyfive.com.au/our-packages/',
    'https://www.fivebyfive.com.au/terms/',
  ],
})

const webcentral = pricingPost({
  slug: 'webcentral-website-design-cost',
  name: 'Webcentral',
  subject: 'Webcentral Website Design',
  compareSlug: 'webcentral-website-alternative',
  blurb: '$499–$1,499 builds plus $89–$99/mo care, no ongoing SEO.',
  description:
    'Webcentral website design pricing in 2026: builds from $499 to $1,499 plus care plans from $89 a month, what is included, and the SEO it does not offer.',
  answer:
    'Webcentral’s website design packages cost $499 (Website Starter), $899 (Website Plus), $999 (Store Starter) or $1,499 (Store Plus), plus a care plan from $89 or $99 a month. It says it does not offer ongoing SEO campaigns.',
  prices: [
    ['Website Starter', '**$499** (shown as down from $999) + care plan from $89 a month'],
    ['Website Plus', '**$899** (shown as down from $1,799) + care plan from $89 a month'],
    ['Store Starter', '**$999** + care plan from $99 a month'],
    ['Store Plus', '**$1,499** + care plan from $99 a month'],
  ],
  threeYear: [
    ['Website Starter, 36 months', '$3,703', '$7,164, GST included'],
    ['Website Plus, 36 months', '$4,103', '$7,164, GST included'],
  ],
  seo: '“We don’t offer ongoing SEO campaigns”',
  threeYearNote: 'Webcentral costs less in cash. Its packages use AI-generated copy, and it does not offer ongoing SEO, which Bluepeek includes every month.',
  terms: [
    '**AI copy.** Packages list “AI generated copy for all pages”.',
    '**Timing.** About 30 to 35 days to build.',
    '**SEO.** Basic setup only, with no ongoing SEO campaigns offered.',
  ],
  sources: ['https://webcentral.au/website/website-design'],
})

const squarespace = pricingPost({
  slug: 'squarespace-cost-australia',
  name: 'Squarespace',
  subject: 'Squarespace in Australia',
  metaTitle: 'Squarespace Pricing Australia 2026: A$17 to A$109 a Month',
  compareSlug: 'squarespace-alternative',
  blurb: 'A$17–A$109/mo annually, A$24–A$149 monthly, and what you still do yourself.',
  description:
    'Squarespace costs A$17, A$28, A$49 or A$109 a month in Australia billed annually (A$24 to A$149 monthly). What each plan includes and what you do yourself.',
  answer:
    'Squarespace’s Australian plans cost A$17, A$28, A$49 or A$109 a month billed annually, or A$24, A$39, A$69 or A$149 billed monthly. You build the site, write the pages and do the SEO yourself.',
  prices: [
    ['Basic', '**A$17 a month** annually, A$24 monthly'],
    ['Core', 'A$28 a month annually, A$39 monthly'],
    ['Plus', 'A$49 a month annually, A$69 monthly'],
    ['Advanced', 'A$109 a month annually, A$149 monthly'],
  ],
  threeYear: [
    ['Basic, billed annually, 36 months', 'A$612 plus your time', '$7,164, GST included, done for you'],
  ],
  seo: 'Yours to do',
  threeYearNote: 'Squarespace is far cheaper in cash. The real cost is your time: building, writing every page, and doing the SEO and updates yourself.',
  terms: [
    '**Code injection** is not included on Basic.',
    '**Locked settings.** Every site uses the same robots.txt, which users cannot edit, and automatic schema cannot be edited or removed.',
    '**Leaving.** Export is a WordPress file that leaves out store and portfolio pages, style settings and custom CSS.',
  ],
  sources: [
    'https://www.squarespace.com/pricing',
    'https://support.squarespace.com/hc/en-us/articles/206744067-What-Squarespace-does-for-SEO',
    'https://support.squarespace.com/hc/en-us/articles/206566687-Exporting-your-site',
  ],
})

const goldCoastWebsites = pricingPost({
  slug: 'gold-coast-websites-cost',
  name: 'Gold Coast Websites',
  subject: 'a Gold Coast Websites Package',
  compareSlug: 'gold-coast-websites-alternative',
  blurb: '$3,000, $5,000 or $7,500 + GST packages, plus SEO campaigns.',
  description:
    'Gold Coast Websites pricing in 2026: WordPress packages from $3,000, $5,000 and $7,500 + GST, what each includes, and how ongoing SEO is sold.',
  answer:
    'Gold Coast Websites’ packages start from $3,000 + GST (5–10 pages), $5,000 + GST (15 pages, SEO-optimised) and $7,500 + GST (ecommerce). Ongoing SEO is a separate campaign, usually at least three months.',
  prices: [
    ['Dynamic Starter (5–10 pages)', 'From **$3,000 + GST**'],
    ['SEO Optimised (15 pages)', 'From **$5,000 + GST**'],
    ['Professional eCommerce', 'From **$7,500 + GST**'],
    ['Hosting', 'Not published'],
  ],
  threeYear: [
    ['First year', '$3,000 + GST, plus hosting and SEO', '$2,388, GST included'],
  ],
  seo: 'Separate campaign, usually 3+ months',
  terms: [
    '**Ongoing costs.** Its FAQ lists web hosting, domain registration and maintenance as ongoing costs.',
    '**SEO.** Its SEO page says most campaigns need to run for at least three months.',
    '**Timing.** A simple business website generally takes two to four weeks.',
  ],
  sources: [
    'https://goldcoastwebsites.com.au/web-design-packages/',
    'https://goldcoastwebsites.com.au/',
    'https://goldcoastwebsites.com.au/seo-gold-coast/',
  ],
})

export const PRICING_POSTS = [localsearch, yellow, fiveByFive, webcentral, goldCoastWebsites, squarespace]
