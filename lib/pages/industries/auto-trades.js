import { starterPrice } from '../../plans'
import { tradeGuides, tradePricing, pricingQuestion } from './website-plans'

// Target keyword: websites for automotive businesses (auto trades hub).
// Every number on this page comes from the client stories, BluePeek Forms
// counts and Google results checked on the dates given. Update the table,
// not the prose, when results change.
const AUTO_IDS = [
  'auto-ace-garage', 'freddys-auto-care', 'superior-garage', 'granville-auto', 'luis-mechanical-repairs',
  'krakin-automotive', 'gringo-motors', 'cornubia-auto-care', 'bluestar-mechanics', 'gm-auto-mechanics',
  'kartech-automotive', 'union-road-mechanic', 'smp-garage', 'mobile-mechanic-central-coast', 'fastbraking-nerang',
  'ae-ac-service-center', 'malaga-smash-repair', 'renz-auto-panel', 'triple-v-roadrunners', 'as-panel-repair',
  'auto-body-shop-currumbin', 'alpha-collision', 'attention-detailing', 'ceramic-coating-gold-coast',
  'a-grade-tyre-auto', 'htw-offroad', 'airborne-suspension-mechanical', 'jc-tuned', 'spr-performance',
  'allcoast-power-steering', 'westside-cycles',
]

const page = {
  slug: 'auto-trades',
  kind: 'industry',
  area: 'australia',
  serviceType: 'Websites and local SEO for automotive businesses',
  nav: 'Auto Trades',
  primaryKeyword: 'websites for automotive businesses',
  secondaryKeywords: [
    'automotive website design',
    'websites for mechanics',
    'smash repair website design',
    'automotive SEO',
    'car detailing website',
  ],
  metaTitle: 'Automotive Website Design | Websites for Auto Trades',
  metaDescription: `Australian automotive website design and local SEO from ${starterPrice}/month. See ${AUTO_IDS.length} projects for mechanics, tyre shops, smash repairers and detailers.`,
  h1: 'Automotive website design for Australian auto trades',
  lead: `Bluepeek builds websites for independent workshops and auto trade businesses across Australia. Our Gold Coast team has built ${AUTO_IDS.length} automotive websites. Compare [mechanics](/websites-for-mechanics), [smash repairers](/industries/smash-repairs), [tyre and 4WD shops](/industries/tyres-and-4wd) and [detailers](/car-detailing-websites). Website design with local SEO and the [client portal](/client-portal#tour) starts at [${starterPrice} a month](/industries/auto-trades#pricing).`,
  answer: {
    q: 'Which automotive websites can I check before choosing an agency?',
    a: 'Explore the service form at [Auto Ace Garage](https://autoacegarage.com.au/bookings), the tyre booking form at [A Grade Tyre & Auto](https://agradeauto.com.au/book) or the quote form at [Malaga Smash Repair](https://www.malagasmashrepair.com.au/contact/#quote). Each site credits BluePeek. Our [15 project reports](/blog/automotive-website-enquiries#data) show 222 form enquiries over different periods in 2026.',
  },
  cta: {
    label: 'Get a Free Workshop Website Review',
    form: 'general',
    note: 'Send us your website (or your Google listing if you have no site). We check your main search, your competitors and your site, then tell you plainly what is costing you work.',
    submit: 'Request my review',
  },
  sections: [
    {
      h2: 'Results from automotive websites we have built',
      id: 'results',
      paragraphs: [
        'Compare [eight mechanic websites and 81 form enquiries](/websites-for-mechanics#workshop-results). Try the [detailing quote calculator](/car-detailing-websites#job-preview) or the [mechanic booking example](/websites-for-mechanics#job-preview) to see what changes between a quick estimate, an inspection and a callback.',
        'Our [study of 15 automotive websites](/blog/automotive-website-enquiries) pairs 222 form enquiries with local search results. We checked each search on the dates below in 2026. Our [guide to automotive website examples](/blog/automotive-website-examples) explains the design choices behind five of these sites. Google positions move daily and depend on where you search from, so treat them as snapshots, not promises. Each name links to the full story of how search works for that business, including the ones that are not on page one yet.',
      ],
      table: {
        headers: ['Client', 'Trade', 'Search we checked', 'Google Maps', 'Website results', 'Form enquiries'],
        rows: [
          ['[Auto Ace Garage](/blog/auto-ace-garage-currumbin-waters-local-seo)', 'Mechanic', 'mechanic Currumbin Waters (27 Nov)', '#1', '#1', ''],
          ['[Freddy’s Auto Care](/blog/freddys-auto-care-craigieburn-local-seo)', 'Mechanic', 'mechanic Craigieburn (14 Oct)', '#1', '#1', '12 since 10 September'],
          ['[SPR Performance](/blog/spr-performance-southport-subaru-local-seo)', 'Subaru performance', 'Subaru performance Gold Coast (14 Oct)', 'No map shown', '#1', ''],
          ['[Union Road Mechanic](/blog/union-road-mechanic-invergordon-local-seo)', 'Truck, farm and car mechanic', 'mechanic Invergordon (14 Oct)', 'Not in top 3', '#1', ''],
          ['[Cornubia Auto Care](/blog/cornubia-auto-care-loganholme-local-seo)', 'Mechanic', 'mechanic Loganholme (15 Nov)', 'Not in top 3', '#1', '5 since 19 October'],
          ['[All Coast Power Steering](/blog/allcoast-power-steering-burleigh-heads-local-seo)', 'Power steering and mechanical', 'power steering repairs Gold Coast (15 Nov)', '#2', 'Not in top 10', ''],
          ['[Attention Detailing](/blog/attention-detailing-nerang-local-seo)', 'Car detailing', 'car detailing Nerang (14 Oct)', '#2', '#2', '74 since 24 September'],
          ['[Ceramic Coating Gold Coast](/blog/ceramic-coating-gold-coast-nerang-local-seo)', 'Ceramic coating', 'ceramic coating Gold Coast (14 Oct)', 'Not confirmed', '#2', '16 since 21 September'],
          ['[Granville Auto Mechanic](/blog/granville-auto-mechanic-granville-local-seo)', 'Mechanic', 'mechanic Granville (14 Oct)', '#3', '#2', '9 since 5 July'],
          ['[Malaga Smash Repair](/blog/malaga-smash-repair-local-seo)', 'Smash repairs', 'smash repairs Malaga (14 Oct)', '#3', '#3', '11 since 20 July'],
          ['[Airborne Suspension & Mechanical](/blog/airborne-suspension-malaga-4wd-local-seo)', '4WD suspension', '4WD suspension Malaga (14 Oct)', 'No map shown', '#4', '21 since 18 June'],
          ['[Westside Cycles](/blog/westside-cycles-adelaide-harley-davidson-local-seo)', 'Harley-Davidson service', 'Harley Davidson service Adelaide (14 Oct)', 'Not in top 3', '#7', ''],
          ['[Superior Garage](/blog/superior-garage-malaga-mechanic-local-seo)', 'Mechanic', 'mechanic Malaga (14 Oct)', 'Not in top 3', 'Not in top 10', '16 since 3 August'],
          ['[Lui’s Mechanical Repairs](/blog/luis-mechanical-repairs-hamilton-hill-local-seo)', 'Mechanic', 'mechanic Hamilton Hill (14 Oct)', 'Not in top 3', 'Not in top 10', '12 since 13 June'],
          ['[Gringo Motors](/blog/gringo-motors-southport-local-seo)', 'Mechanic and smash repairs', 'mechanic Southport (15 Nov)', 'Not in top 3', 'Not in top 30', '11, 26 October to 15 November'],
          ['[Krakin Automotive](/blog/krakin-automotive-molendinar-local-seo)', 'Mechanic', 'mechanic Gold Coast (14 Oct)', 'Not in top 3', 'Not in top 10', '10 since 22 September'],
          ['[Renz Auto Panel Repairs](/blog/renz-auto-panel-repairs-malaga-local-seo)', 'Panel beater', 'panel beater Malaga (14 Oct)', 'Not in top 3', 'Not in top 10', '8 since 20 July'],
        ],
      },
      after: [
        'Form enquiries are genuine submissions through each site’s own forms, with spam and our own tests removed, counted to 14 October 2026, or to 15 November 2026 for searches checked that day. Phone calls are not included, and for most workshops the phone is the bigger channel. A position shows where the site appeared for one search on one day. The forms include all sources of traffic.',
      ],
    },
    {
      h2: 'What automotive websites taught us about how drivers search',
      id: 'what-we-learned',
      paragraphs: [
        'We check each client’s search results before we write a word of their site, and the same patterns turn up from the Gold Coast to Perth.',
      ],
      bullets: [
        '**The map pack decides urgent work.** For “mechanic” plus a suburb, Google shows three businesses on a map above everything else, and the leaders often have hundreds of reviews and 10 to 35 years in business. A new site does not jump that queue on its own. It wins the searches around it first.',
        '**The job beats the trade.** Drivers search “roadworthy Nerang”, “brake repairs”, “4WD suspension Malaga” or “ceramic coating Gold Coast” far more precisely than they search “mechanic”. A page for each job is how a smaller workshop gets found.',
        '**Chains and directories crowd the headline search.** Auto Masters, Ultra Tune, Capital SMART, Yellow Pages and Localsearch take page-one spots on most general searches. A local workshop beats them on specific services and on trust, not on budget.',
        '**Suburb names cause trouble.** Ascot and Hamilton exist in more than one state, and Google reads “Kiara” as Kirra on the Gold Coast. A workshop in a suburb like that has to say its state and city everywhere Google looks.',
        '**The website and the Google profile have to agree.** Same name, address, phone, hours and services on both. When they match, small workshops rank above much older ones, as Freddy’s Auto Care and Auto Ace Garage do.',
      ],
    },
    {
      h2: 'Websites for each automotive trade',
      id: 'trades',
      paragraphs: [
        'Every trade searches differently, so we build differently for each. These pages go into the detail, with the clients and results for that trade:',
      ],
      bullets: [
        '[Mechanics and workshops](/websites-for-mechanics). Servicing, repairs, roadworthies and the urgent “near me” search.',
        '[Smash repairers and panel beaters](/industries/smash-repairs). Insurance claims, photo quotes and the trust a big repair needs.',
        '[Tyre, wheel, 4WD and performance shops](/industries/tyres-and-4wd). Fitment, stock, tuning and customers who will drive across the city for the right specialist.',
        '[Car detailers and paint protection](/car-detailing-websites). Packages, before-and-after photos and booking a time.',
      ],
    },
    {
      h2: 'What every automotive website we build includes',
      id: 'what-we-build',
      bullets: [
        '**A page for each service you want more of**, named the way drivers search for it, with the suburb in the title and main heading.',
        '**Tap-to-call and directions on every page**, visible without scrolling, because most workshop customers are on a phone and many are standing next to a broken-down car.',
        '**A short booking or quote form** that asks for rego, vehicle and the problem, and lands in your inbox and phone straight away. Photo upload where quotes need it, such as smash repairs.',
        '**Structured data that matches your Google profile**: AutoRepair or AutoBodyShop markup with your address, hours, phone and the suburbs you serve.',
        '**Your real workshop, team and work**, not stock photos of someone else’s hoist.',
        '**Your real Google reviews**, linked to your profile, so customers can check them.',
        '**Fast loading on mobile.** We build each site by hand, not from a page builder, so it loads quickly on the phone a driver is holding.',
      ],
    },
    tradePricing,
    {
      h2: 'What we will not promise',
      id: 'no-promises',
      paragraphs: [
        'Nobody controls Google’s rankings, so we do not guarantee a position, a number of bookings or a date. Several clients in the table above are not on page one for their headline search yet, and their stories say so plainly. What we promise is a properly built site, honest tracking of the enquiries it brings in, and a clear explanation of what is holding you back.',
      ],
    },
  ],
  hub: 'all',
  clientIds: AUTO_IDS,
  clientsTitle: 'Automotive businesses we have built websites for',
  clientsIntro: 'Every workshop below has a story on how search works in its suburb: what drivers search, who Google shows, and what its site does about it.',
  faqs: [
    pricingQuestion,
    {
      q: 'Do you only build websites for mechanics?',
      a: 'No, but automotive businesses are the biggest group we work with: mechanics, smash repairers, detailers, tyre and wheel shops, 4WD and suspension specialists, tuners and a motorcycle workshop. Knowing the trade means we already know the searches, the competitors and the questions your customers ask.',
    },
    {
      q: 'How long does it take to build a workshop website?',
      a: 'Our usual turnaround is one week once content and access are ready. Custom software integrations can take longer. Search engines control when they crawl and index the site.',
    },
    {
      q: 'Can you work with my existing booking system?',
      a: 'Usually, yes. We link to or embed the booking tool you already use, or we can set up a simple request form that notifies you instantly. Any integration costs are confirmed in writing before work starts.',
    },
    {
      q: 'Will a new website get my workshop to number one on Google?',
      a: 'Not on its own, and anyone who promises that is guessing. The map pack leans on your Google Business Profile, reviews and distance from the searcher. The website wins the service and suburb searches around the headline one, which is where most of our clients’ enquiries come from.',
    },
  ],
  related: ['website-design', 'local-seo', 'google-business-profile-management', 'google-reviews', 'google-ads-management'],
  guides: [...tradeGuides, 'google-ads-for-mechanics', 'how-many-google-reviews-do-you-need', 'google-business-profile-optimisation-checklist'],
  caseStudies: ['superior-garage', 'attention-detailing', 'airborne-suspension-mechanical'],
  updated: '2026-12-30',
}

export default page
