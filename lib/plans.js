// New Australian subscriptions from 29 December 2026. Keep the enquiry
// picker and trade pages on the same prices and inclusions.
export const PLANS = [
  { name: 'Starter', monthly: 199, detail: 'Custom website, advanced SEO, hosting, maintenance, 24/7 support, portal access and five website revisions per month through the portal.' },
  { name: 'Growth', monthly: 499, detail: 'Everything in Starter plus Google and Meta Ads management, Google review requests and automated lead follow-ups.' },
  { name: 'Scale', monthly: 649, detail: 'Everything in Growth plus an AI receptionist to answer calls and collect enquiries. Save A$49/month versus buying both separately.' },
]
export const starterPrice = 'A$' + PLANS[0].monthly
