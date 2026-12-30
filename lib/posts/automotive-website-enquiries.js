// Historical snapshot. Keep the weekly series separate from overlapping project reports.
const reports = [
  ['[Freddy’s Auto Care](/blog/freddys-auto-care-craigieburn-local-seo)', 'mechanic Craigieburn', '#1', '10 Sep – 14 Oct', '12'],
  ['[Cornubia Auto Care](/blog/cornubia-auto-care-loganholme-local-seo)', 'mechanic Loganholme', '#1', '19 Oct – 15 Nov', '5'],
  ['[Attention Detailing](/blog/attention-detailing-nerang-local-seo)', 'car detailing Nerang', '#2', '24 Sep – 14 Oct', '74'],
  ['[Ceramic Coating Gold Coast](/blog/ceramic-coating-gold-coast-nerang-local-seo)', 'ceramic coating Gold Coast', '#2', '21 Sep – 14 Oct', '16'],
  ['[Granville Auto Mechanic](/blog/granville-auto-mechanic-granville-local-seo)', 'mechanic Granville', '#2', '5 Jul – 14 Oct', '9'],
  ['[Malaga Smash Repair](/blog/malaga-smash-repair-local-seo)', 'smash repairs Malaga', '#3', '20 Jul – 14 Oct', '11'],
  ['[Airborne Suspension & Mechanical](/blog/airborne-suspension-malaga-4wd-local-seo)', '4WD suspension Malaga', '#4', '18 Jun – 14 Oct', '21'],
  ['[Superior Garage](/blog/superior-garage-malaga-mechanic-local-seo)', 'mechanic Malaga', 'Outside 10', '3 Aug – 14 Oct', '16'],
  ['[Lui’s Mechanical Repairs](/blog/luis-mechanical-repairs-hamilton-hill-local-seo)', 'mechanic Hamilton Hill', 'Outside 10', '13 Jun – 14 Oct', '12'],
  ['[Gringo Motors](/blog/gringo-motors-southport-local-seo)', 'mechanic Southport', 'Outside 10', '26 Oct – 15 Nov', '11'],
  ['[Krakin Automotive](/blog/krakin-automotive-molendinar-local-seo)', 'mechanic Gold Coast', 'Outside 10', '22 Sep – 14 Oct', '10'],
  ['[Renz Auto Panel Repairs](/blog/renz-auto-panel-repairs-malaga-local-seo)', 'panel beater Malaga', 'Outside 10', '20 Jul – 14 Oct', '8'],
  ['[Bluestar Mechanics](/blog/bluestar-mechanics-coburg-local-seo)', 'mechanic Coburg', 'Outside 10', '25 Jun – 14 Oct', '6'],
  ['[AE & AC Service Center](/blog/ae-ac-service-center-malaga-auto-electrician-local-seo)', 'auto electrician Malaga', 'Outside 10', '13 Jun – 14 Oct', '6'],
  ['[A Grade Tyre & Auto](/blog/a-grade-tyre-auto-nerang-local-seo)', 'tyres Nerang', 'Outside 10', '13 Sep – 14 Oct', '5'],
]
const weeks = [
  ['21 Sep', 10], ['28 Sep', 18], ['5 Oct', 32], ['12 Oct', 31],
  ['19 Oct', 41], ['26 Oct', 28], ['2 Nov', 7], ['9 Nov', 15],
  ['16 Nov', 7], ['23 Nov', 3], ['30 Nov', 18], ['7 Dec', 21],
  ['14 Dec', 26], ['21 Dec', 13],
]

export default {
  slug: 'automotive-website-enquiries',
  title: 'How many enquiries did 15 Australian automotive websites receive?',
  metaTitle: '222 Form Enquiries Across 15 Automotive Websites | Bluepeek',
  description: 'Compare 15 Australian automotive website reports by date, search position and form count. See 14 full weeks of quote enquiries from a Gold Coast detailer.',
  primaryService: 'auto-trades',
  date: '2026-12-30', readTime: '3 min read',
  intro: 'Bluepeek recorded 222 form enquiries across 15 Australian automotive websites over reporting periods of different lengths in 2026. Eight of those sites were outside the first ten organic results for the search we checked. Those eight still recorded 74 enquiries between them. A single Google ranking tells a workshop owner very little about the size of the inbox.',
  sections: [
    {
      h2: 'How to read the figures',
      paragraphs: [
        'Of the 31 websites in our [automotive portfolio](/industries/auto-trades), 15 project reports gave both a numeric form count and an organic search result for a local query. We left out the other 16 because a missing count could mean many things. Treating it as zero would distort the result.',
        'Open any business name to see the underlying report. The position is for the search shown on the final day of that row, excluding Maps. For example, Krakin Automotive was outside the first ten for mechanic Gold Coast and fifth for mechanic Molendinar on the same day.',
      ],
      table: {
        headers: ['Project report', 'Search checked', 'Position', 'Dates in 2026', 'Forms'],
        rows: reports,
      },
      after: [
        'Source — BluePeek Forms and our October and November 2026 search checks. Counts exclude spam, identified tests and calls. The median was 11 submissions per report. Time online, traffic and advertising differ, so the median is unsuitable as a monthly forecast.',
        'We counted forms from all sources. A submission could have followed a referral, an ad or a different search. These figures cannot establish which channel generated a lead, how many customers booked or how much revenue they brought in.',
      ],
    },
    {
      id: 'detailing',
      h2: 'One detailing website over 14 complete weeks',
      exampleId: 'attention-detailing',
      paragraphs: [
        'Attention Detailing in Nerang received 270 quote form enquiries from 21 September to 27 December 2026. Weekly counts ranged from 3 to 41. The median week had 18. That variation matters when deciding how much time to set aside to return quotes.',
        'This longer series overlaps the 74 enquiries in the Attention Detailing row above. Adding the two counts would count some submissions twice.',
      ],
      table: {
        headers: ['Week starting in 2026', 'Quote forms'],
        rows: weeks.map(([date, count]) => [date, String(count)]),
      },
      after: [
        'Source — the [Bluepeek results feed](https://www.bluepeek.com.au/api/results) for attentiondetailing.com.au, captured on 30 December 2026. We used complete Monday to Sunday weeks in Brisbane time and excluded the week beginning 28 December. The live feed moves forward. The table preserves the figures used here.',
      ],
    },
    {
      h2: 'What should a workshop measure each month?',
      paragraphs: [
        'Compare equal periods on the same site. For Attention Detailing, the four weeks from 5 October brought 132 forms. The next four brought 32, then 78 in the four weeks ending 27 December. A single strong month would have made a poor staffing forecast.',
        'For a [detailing website](/car-detailing-websites), record the requested package, vehicle and whether the quote became a booking. For a [mechanic website](/websites-for-mechanics), include calls and match them to the workshop diary. Count a phone follow-up to an existing form once when working out how many jobs you won.',
      ],
    },
  ],
}
