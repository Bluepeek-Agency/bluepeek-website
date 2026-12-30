import { automotiveRecords, dataFile } from '../automotive-records'

const reports = automotiveRecords.map(r => [
  '[' + r.name + '](' + r.report + ')', r.query, r.position, r.period, String(r.count),
  '[' + r.credit + '](' + r.website + ')',
])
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
      id: 'data',
      h2: 'How to read the figures',
      paragraphs: [
        'Of the 31 websites in our [automotive portfolio](/industries/auto-trades), 15 project reports gave both a numeric form count and an organic search result for a local query. We left out the other 16 because a missing count could mean many things. Treating it as zero would distort the result.',
        '[Download the 15 reports as a CSV](' + dataFile + '). The last column of the table links to the client websites where we checked the BluePeek footer credit on 30 December 2026. These credits identify the supplier. The enquiry counts come from our own records.',
        'Open any business name to see the underlying report. The position is for the search shown on the final day of that row, excluding Maps. For example, Krakin Automotive was outside the first ten for mechanic Gold Coast and fifth for mechanic Molendinar on the same day.',
      ],
      table: {
        headers: ['Project report', 'Search checked', 'Position', 'Dates in 2026', 'Forms', 'Live site credit'],
        rows: reports,
      },
      after: [
        'Source — BluePeek Forms and our October and November 2026 search checks. Counts exclude spam, identified tests and calls. The median was 11 submissions per report. Time online, traffic and advertising differ, so the median is unsuitable as a monthly forecast.',
        'We counted forms from all sources. A submission could have followed a referral, an ad or a different search. These figures cannot establish which channel generated a lead, how many customers booked or how much revenue they brought in.',
      ],
    },
    {
      id: 'mechanics',
      h2: 'Eight mechanic websites across four states',
      paragraphs: [
        'The eight rows with a search starting with “mechanic” account for 81 of the 222 forms. Five sites were outside the first ten results for the search shown. Together those five recorded 55 forms. They may have attracted customers through more specific services, referrals or ads. The forms alone cannot identify the reason.',
        'Compare [the eight workshop booking pages](/websites-for-mechanics#workshop-results) side by side. Gringo Motors also takes online bookings through a separate system. Its 11 website forms exclude those bookings.',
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
