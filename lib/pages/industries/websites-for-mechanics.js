import { starterPrice } from '../../plans'
import { tradeGuides, tradePricing, pricingQuestion } from './website-plans'
import mechanics from './mechanics'

export default {
  slug: 'websites-for-mechanics',
  kind: 'industry',
  area: 'australia',
  nav: 'Websites for mechanics',
  serviceType: 'Website design and SEO for mechanics and automotive workshops',
  metaTitle: 'Mechanic Website Design Australia | From ' + starterPrice + '/mo',
  metaDescription: 'Try a workshop booking form and client portal. Mechanic websites with local SEO and lead tracking from ' + starterPrice + ' a month. See live Australian examples.',
  h1: 'Websites for mechanics and repair workshops',
  lead: 'A driver asks for a service while you’re under a car. Open the enquiry in the [BluePeek Portal](/client-portal#tour) and call back between jobs. We build Australian mechanic websites with booking requests, local SEO and lead tracking from ' + starterPrice + ' a month with no setup fee.',
  answer: {
    q: 'What should a mechanic website do before the phone rings?',
    a: 'A driver should be able to check the service, see where to leave the car and understand how you confirm a booking. Give routine servicing a short request form. Keep your phone number beside fault and breakdown enquiries so the workshop can ask follow-up questions.',
  },
  cta: { label: 'Get a free workshop website review', form: 'general', note: 'Tell us which jobs you want more of and where you work. We’ll check what a driver can find and how easily they can request a booking.', submit: 'Request my review' },
  sections: [
    {
      id: 'workshop-portal',
      h2: 'Can I track website leads, calls and reviews in one app?',
      paragraphs: [
        'BluePeek Portal shows website leads, AI call summaries and your connected Google rating and review count. ReviewFlow manages the message templates and timing. In the [workshop demo](/client-portal#tour), a HiLux owner asks for a Friday service. You can read the form details on your phone and call to check the time. If several drivers ask about early drop-off, change your website details or request a new section from our team.',
        'Starter includes the portal and website enquiries. Growth adds automated follow-up and [Google review requests](/google-reviews) after collection. Scale adds an [AI phone receptionist](/ai-phone-agents) that can take the details of a missed call. Open AI Agent in the portal to review the enquiry before you ring back.',
        '[Compare the plans and app screens](/client-portal#plans) or check [what the SEO and AI reports measure](/client-portal#visibility). We check your existing workshop diary before quoting any live booking connection.',
      ],
    },
    {
      id: 'examples',
      h2: 'Three workshop websites we built',
      paragraphs: [
        '[Freddy’s Auto Care in Craigieburn](/blog/freddys-auto-care-craigieburn-local-seo) serves drivers who need roadworthy certificates as well as repairs. A dedicated roadworthy page gives them a direct route to the workshop. Its website recorded 12 form enquiries from 10 September to 14 October 2026.',
        '[Superior Garage in Malaga](/blog/superior-garage-malaga-mechanic-local-seo) recorded 16 form enquiries from 3 August to 14 October 2026, even though the site was outside the first ten results for “mechanic Malaga” in our October check. Both counts exclude calls. They measure enquiries, with confirmed jobs tracked separately by the workshop.',
        '[Auto Ace Garage in Currumbin Waters](/blog/auto-ace-garage-currumbin-waters-local-seo) appeared first in both Maps and organic results for “mechanic Currumbin Waters” in our 27 November 2026 check. Results vary by date and search location.',
      ],
    },
    {
      id: 'bookings',
      h2: 'What to ask when a driver requests a booking',
      table: {
        headers: ['Job', 'Useful information', 'Next step'],
        rows: [
          ['Logbook service', 'Model, year, kilometres and preferred day', 'Check the service interval and confirm a time'],
          ['Diagnostic work', 'Vehicle, symptoms and when they started', 'Call to discuss an inspection'],
          ['Mobile repairs', 'Suburb, access and vehicle location', 'Check travel and availability before confirming'],
          ['Fleet servicing', 'Vehicle types, fleet size and downtime limits', 'Arrange a call with the fleet contact'],
        ],
      },
      after: ['We agree the service pages, workshop details, photos and enquiry process with you. If you already use a workshop calendar, we check how it handles new bookings and confirm integration costs in writing. [Compare booking options](/blog/workshop-online-booking).'],
    },
    {
      h2: 'Can a customer book directly into a workshop diary?',
      id: 'diary',
      paragraphs: [
        'A request form lets the service adviser check the vehicle, parts and bay first. A live booking needs your calendar to expose available slots, block them when booked and handle changes or cancellations. An existing booking link can be the simplest option.',
        'For the Gold Coast, compare [Auto Ace Garage’s booking request](https://autoacegarage.com.au/bookings) with its [service area page](https://autoacegarage.com.au/service-areas-gold-coast). Drivers can check the workshop location before sending their details. We confirm software compatibility and quote custom integrations before work starts.',
      ],
    },
    tradePricing,
  ],
  hub: 'all',
  clientIds: mechanics.clientIds,
  clientsTitle: 'Mechanic websites by location',
  caseStudies: ['superior-garage', 'ae-ac-service-center'],
  faqs: [
    { ...pricingQuestion, q: 'How much does a mechanic website cost with Bluepeek?' },
    { q: 'Can I keep my current website address?', a: 'Usually, yes. We check who controls the domain, preserve email settings and map important old service URLs to their replacements before launch.' },
    { q: 'Can customers book directly into our workshop calendar?', a: 'That depends on your software. We can link to an existing booking page or quote for an integration. A request form lets staff confirm availability manually.' },
    { q: 'Do you build sites for mobile mechanics?', a: 'Yes. We list the areas you actually travel to, the jobs you can do on site and the details needed to confirm a call-out.' },
    { q: 'How long does a workshop website take?', a: 'Our usual turnaround is one week once the content and access are ready. Allow extra time for custom software connections.' },
    { q: 'Who owns the website?', a: 'On full payment you own the content and final website we deliver. Confirm domain access, third-party licences and handover arrangements in your quote.' },
  ],
  related: ['auto-trades', 'mechanics', 'google-business-profile-management'],
  guides: [...tradeGuides, 'google-ads-for-mechanics'],
  updated: '2026-12-30',
}
