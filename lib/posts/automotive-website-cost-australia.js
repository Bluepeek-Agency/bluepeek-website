import { PLANS, starterPrice } from '../plans'

export default {
  slug: 'automotive-website-cost-australia',
  title: 'How much does an automotive website cost in Australia?',
  metaTitle: 'Automotive Website Costs in Australia | Monthly & Annual',
  description: 'Compare monthly and first-year Bluepeek website costs for mechanics, car detailers and repair shops. Check inclusions, booking fees and what you pay at signup.',
  primaryService: 'auto-trades',
  date: '2026-12-29', readTime: '2 min read',
  intro: 'Bluepeek’s Australian website plans start at ' + starterPrice + ' a month. The first month is due when you sign up, with no setup charge. A workshop on Starter for a full year pays A$2,388 at that rate before extras. These are our prices for new subscriptions from 29 December 2026. Other designers may quote the build, hosting and SEO separately.',
  sections: [
    {
      h2: 'What you pay if you stay for 12 months',
      table: {
        headers: ['Bluepeek plan', 'Monthly', '12 payments', 'Includes'],
        rows: PLANS.map(p => [p.name, 'A$' + p.monthly, 'A$' + (12 * p.monthly).toLocaleString('en-AU'), p.detail]),
      },
      after: ['The annual figures assume an unchanged plan. There is no minimum term or exit fee. Advertising spend is separate. Your quote confirms taxes, software and any custom work. Read the [subscription terms](/terms) before signing.'],
    },
    {
      h2: 'What changes the quote for your trade?',
      bullets: [
        'For a [mechanic website](/websites-for-mechanics), ask whether you get a request form, a link to your current system or an integration that reserves a bay. Ask who pays for the booking software.',
        'For a [detailing website](/car-detailing-websites), send a sample price list. Publishing your package table and building a calculator that adds travel and vehicle surcharges involve different amounts of work.',
        'For a [panel shop](/industries/smash-repairs), ask where damage photos go, how long they are kept and who can access them.',
        'For a [tyre or 4WD shop](/industries/tyres-and-4wd), ask who maintains stock, product prices and fitment data after launch.',
      ],
    },
    {
      h2: 'A worked example for comparing quotes',
      paragraphs: [
        'Suppose a designer quotes A$2,000 for a build and A$60 a month for upkeep. That comes to A$2,720 in year one and A$720 in year two. At A$199 a month, Starter costs A$2,388 in each year. The one-off quote costs A$332 more in year one and A$1,336 less across two years.',
        'This hypothetical comparison assumes no changes or extras. Check whether both quotes cover ongoing SEO, content edits, domains, support and the same number of services. Ask for a [written scope from each designer](/blog/choosing-an-automotive-web-designer).',
      ],
    },
  ],
  faqs: [
    { q: 'Is advertising included in the monthly price?', a: 'Growth and Scale include Google and Meta Ads management. The platforms charge your approved advertising budget separately.' },
    { q: 'What do I keep if I leave?', a: 'On full payment you own the content and final website delivered for your business. Confirm how the domain, hosting, files and software licences will transfer. Email Bluepeek before the next renewal to stop that charge.' },
  ],
}
