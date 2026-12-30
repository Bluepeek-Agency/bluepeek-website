import { starterPrice } from '../../plans'
import { tradeGuides, tradePricing, pricingQuestion } from './website-plans'

export default {
  slug: 'car-detailing-websites',
  kind: 'industry',
  area: 'australia',
  serviceType: 'Website design and SEO for car detailers and paint protection studios',
  nav: 'Car detailing websites',
  metaTitle: 'Car Detailing Website Design Australia | From ' + starterPrice + '/mo',
  metaDescription: 'Custom websites for mobile detailers and ceramic coating studios. Compare two Gold Coast builds, quote forms, booking options and plans from ' + starterPrice + ' a month.',
  h1: 'Website design for car detailers',
  lead: 'Bluepeek builds websites for mobile detailers, detailing shops and paint protection studios across Australia. Show customers how a full detail differs from a paint correction, what it costs for their car and how to get a quote. Plans start at ' + starterPrice + ' a month with no setup fee.',
  answer: {
    q: 'What should a car detailing website include?',
    a: 'Show a finished car alongside the condition it arrived in. Name the package used, explain what changed the price and say how long the customer was without the car. Put a quote or booking button beside that example so someone with a similar vehicle can take the next step.',
  },
  cta: {
    label: 'Get a free detailing website review',
    note: 'Share your website or social profile and the job you want more of. We’ll check how easily a customer can find that service, compare options and contact you.',
    form: 'general', submit: 'Request my review',
  },
  sections: [
    {
      id: 'examples',
      h2: 'Two detailing websites we built in Nerang',
      paragraphs: [
        'Both businesses operate from Lawrence Drive on the Gold Coast. One needs to sort a broad range of enquiries, including boats and caravans. The other has to explain the preparation behind a coating quote.',
      ],
      table: {
        headers: ['Website', 'Design decision', 'Form enquiries in 2026'],
        rows: [
          ['[Attention Detailing](/blog/attention-detailing-nerang-local-seo)', 'Separate car, boat and caravan work so owners can find a relevant example.', '74 from 24 September to 14 October'],
          ['[Ceramic Coating Gold Coast](/blog/ceramic-coating-gold-coast-nerang-local-seo)', 'Explain paint correction before coating and ask about the vehicle at the start of the quote.', '16 from 21 September to 14 October'],
        ],
      },
      after: ['These are BluePeek Forms counts for different reporting periods. They exclude calls and tell us how many enquiries arrived. Each business would need to confirm bookings and revenue separately. Over a longer period, Attention Detailing received [270 quote enquiries in 14 complete weeks](/blog/automotive-website-enquiries#detailing) from 21 September to 27 December 2026. This includes the shorter period above. The [Attention Detailing build report](/work/attention-detailing) covers an earlier reporting window.'],
    },
    {
      id: 'packages',
      h2: 'How we turn your price list into a quote',
      steps: [
        { title: 'Start with the result the owner wants', text: 'An owner selling a seven-seat SUV may need the interior cleaned. A buyer collecting a new ute may want protection. Give each a page with relevant photos, inclusions and timing.' },
        { title: 'Explain what changes the price', text: 'List vehicle sizes and any extras for pet hair, heavy sand or a third row. If paint condition determines the job, explain what you inspect before confirming a price.' },
        { title: 'Ask for just enough to reply', text: 'Collect the model, the service, the suburb and a way to reply. Offer photos for jobs that need a closer look. For a studio, include drop-off and collection instructions.' },
      ],
      after: ['Use our [detailing website checklist](/blog/car-detailing-website-checklist) to prepare your photos and packages.'],
    },
    {
      id: 'booking',
      h2: 'Mobile jobs and studio bookings',
      paragraphs: [
        'A mobile customer needs to check their suburb, parking, access to water and power, and what happens in wet weather. A studio customer needs directions and a realistic collection time. We build those details into the relevant service pages.',
        'A maintenance detail with a fixed duration may suit a calendar. For a multi-stage correction, a quote request lets you inspect the paint before committing a bay. We can link an existing booking system or scope an integration. See the [workshop booking guide](/blog/workshop-online-booking).',
      ],
    },
    tradePricing,
  ],
  hub: 'all',
  clientIds: ['attention-detailing', 'ceramic-coating-gold-coast'],
  clientsTitle: 'Read the detailing project reports',
  caseStudies: ['attention-detailing'],
  faqs: [
    { ...pricingQuestion, q: 'How much does a car detailing website cost with Bluepeek?' },
    { q: 'Can I show different prices for hatchbacks, SUVs and utes?', a: 'Yes. We can publish your price bands by vehicle size and flag work that needs inspection. A calculator with custom rules needs its own scope.' },
    { q: 'Can customers book a mobile detail online?', a: 'Yes, if your booking tool accounts for travel between suburbs. Otherwise we recommend a preferred day and suburb request that you confirm before the customer expects a visit.' },
    { q: 'Can I keep Instagram as my gallery?', a: 'Yes. Choose a few jobs to explain on the site and link to your feed for recent work. Give each post a link back to the matching package so followers can request that service.' },
    { q: 'Do you build pages for ceramic coatings, wraps and PPF?', a: 'Yes. For coatings we explain preparation and aftercare. For wraps and paint protection film we can compare panels covered and show close-ups of finished edges. We confirm the pages in your quote.' },
    { q: 'How quickly can we launch?', a: 'Most straightforward Bluepeek builds take one to two weeks once the photos, service list, pricing and account access are ready. Custom booking integrations can take longer.' },
    { q: 'Will a new site guarantee a place in Maps or AI answers?', a: 'No. We make the business details, services and evidence easy to find. Search results depend on the question, location and other factors beyond our control.' },
  ],
  related: ['auto-trades', 'car-detailers', 'local-seo'],
  guides: ['car-detailing-website-checklist', ...tradeGuides, 'google-ads-for-car-detailers'],
  updated: '2026-12-30',
}
