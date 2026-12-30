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
  metaDescription: 'Mechanic website design and local SEO from ' + starterPrice + '/month. Compare eight Australian workshop sites, live booking forms and 81 recorded enquiries across four states.',
  h1: 'Mechanic website design for Australian workshops',
  lead: 'Bluepeek is a Gold Coast web design agency for independent mechanics across Australia. A custom website with local SEO, booking requests and [lead tracking](/client-portal#tour) starts at ' + starterPrice + ' a month with no setup fee. [Compare eight workshop websites we built](/websites-for-mechanics#workshop-results) and the 81 form enquiries they received over different periods in 2026.',
  answer: {
    q: 'What will the first year cost my workshop?',
    a: 'Starter costs ' + starterPrice + ' a month, or A$2,388 for 12 payments at that rate. The first payment is due at signup. Hosting, maintenance and five monthly website revisions are included. There is no minimum term. [See what costs extra](/websites-for-mechanics#pricing).',
  },
  cta: { label: 'Get a free workshop website review', form: 'general', note: 'Tell us which jobs you want more of and where you work. We’ll check what a driver can find and how easily they can request a booking.', submit: 'Request my review' },
  sections: [
    {
      id: 'booking-software',
      h2: 'Can I keep my current workshop booking software?',
      paragraphs: [
        'Start with the booking link your workshop already uses. We check where a test enquiry lands, who confirms it and what a driver sees when a day is full. Connecting directly to your diary needs a separate scope and quote.',
      ],
      table: {
        headers: ['Current setup', 'Website option', 'Check before launch'],
        rows: [
          ['[MechanicDesk](https://mechanicdesk.zendesk.com/hc/en-au/articles/14923880264079-How-to-Set-Up-Online-Bookings-in-MechanicDesk)', 'Link to or embed the online request form.', 'Set a day to fully booked and check the setting that hides full dates.'],
          ['[Workshop Software](https://workshopsoftware.com/knowledge-base/booking-diary/online-bookings/)', 'Link the service page to your Public Booking URL.', 'Compare offered hours with the hours available in the workshop.'],
          ['Manual diary', 'Use a request form like [Superior Garage’s](https://superiorgarage.com.au/#book).', 'Confirm the preferred day and time with the driver before setting aside a bay.'],
          ['Multiple locations', 'Let drivers choose a workshop first, as at [Gringo Motors](https://gringomotors.com.au/#book).', 'Test each branch and make sure the right person receives the enquiry.'],
        ],
      },
      after: ['The first two options follow the providers’ published instructions. We check compatibility for each workshop. The live examples show how drivers request work. They do not establish which software runs behind the scenes. [See the pre-launch test](/blog/workshop-online-booking).'],
    },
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
      h2: 'How drivers find our mechanic websites in local search',
      paragraphs: [
        '[Freddy’s Auto Care in Craigieburn](/blog/freddys-auto-care-craigieburn-local-seo) serves drivers who need roadworthy certificates as well as repairs. A dedicated roadworthy page gives them a direct route to the workshop. Its website recorded 12 form enquiries from 10 September to 14 October 2026.',
        '[Superior Garage in Malaga](/blog/superior-garage-malaga-mechanic-local-seo) recorded 16 form enquiries from 3 August to 14 October 2026, even though the site was outside the first ten results for “mechanic Malaga” in our October check. Both counts exclude calls. Only the workshop can confirm how many became paid jobs.',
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
