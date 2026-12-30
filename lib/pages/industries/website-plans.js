import { PLANS, starterPrice } from '../../plans'

export const tradePricing = {
  id: 'pricing',
  h2: 'Website plans for Australian auto trades',
  paragraphs: [
    'Prices apply to new Australian subscriptions from 29 December 2026. The first month is payable at signup. There is no setup fee, minimum term or exit fee. Advertising spend is separate. We confirm any booking software, integrations and third-party charges in your quote.',
  ],
  table: {
    headers: ['Plan', 'Monthly price', 'What you get'],
    rows: PLANS.map(p => [p.name, 'A$' + p.monthly, p.detail]),
  },
  after: ['[Explore BluePeek Portal](/client-portal#workshop) to see how each plan handles website enquiries, phone calls and review requests.', '[Compare the cost over 12 months](/blog/automotive-website-cost-australia) or check our [payment, ownership and cancellation terms](/terms).'],
}

export const pricingQuestion = {
  q: 'What does an automotive website cost with Bluepeek?',
  a: 'Starter costs ' + starterPrice + ' a month for the website, advanced SEO, hosting, maintenance and portal access. You pay the first month at signup. There is no setup fee or minimum term. Advertising spend and any third-party costs are separate.',
}

export const tradeGuides = ['automotive-website-enquiries', 'automotive-website-examples', 'automotive-website-cost-australia', 'workshop-online-booking', 'google-maps-for-auto-trades', 'choosing-an-automotive-web-designer']
