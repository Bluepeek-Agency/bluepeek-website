// "X alternative" comparison posts: Gold Coast agencies, Australia-wide providers
// and AI / DIY website builders. Rules for writing them live in ./make.js.
import { CHECKED_ON, BLUEPEEK, SWITCH_OFFER } from './make'
import { POSTS } from './posts'
import { PRICING_POSTS } from './pricing'
import { EXIT_POSTS } from './exit'

// Cross-link each comparison to its pricing page (the pricing page already links back).
for (const pr of PRICING_POSTS) {
  const cmp = POSTS.find((p) => pr.sections.at(-1).paragraphs[1].includes(`/blog/${p.slug})`))
  if (cmp) cmp.sections.at(-1).paragraphs.push(`See the full breakdown of [what ${pr.competitor} costs](/blog/${pr.slug}).`)
}

for (const ex of EXIT_POSTS) {
  const cmp = POSTS.find((p) => ex.sections.at(-1).paragraphs[1].includes(`/blog/${p.slug})`))
  if (cmp) cmp.sections.at(-1).paragraphs.push(`Ready to move? Read [how to leave ${ex.competitor} and keep your domain](/blog/${ex.slug}).`)
}

export const ALTERNATIVE_POSTS = [...POSTS, ...PRICING_POSTS, ...EXIT_POSTS]

export const ALTERNATIVE_GROUPS = [
  { id: 'gold-coast', label: 'Gold Coast and Brisbane web design agencies' },
  { id: 'australia', label: 'Australia-wide website providers' },
  { id: 'cities', label: 'Brisbane, Perth, Sydney and Melbourne agencies' },
  { id: 'builders', label: 'AI and DIY website builders' },
  { id: 'pricing', label: 'What the big names cost' },
  { id: 'exit', label: 'Leaving your current provider' },
]

const strip = (s) => (s || '').replace(/\*\*/g, '')
const row = (p) => [
  `[${p.competitor}](/blog/${p.slug})`,
  strip(p.sections[0].table.rows[0][1]),
  strip(p.sections[0].table.rows[2][1]),
]

export const ALTERNATIVES_HUB = {
  slug: 'website-provider-alternatives-australia',
  title: 'Website Agencies and Builders Compared: The Bluepeek Alternative',
  metaTitle: 'Web Design Agency & Website Builder Alternatives (2026)',
  description:
    'A plain side-by-side of the big Australian website agencies, Gold Coast studios and AI builders like Lovable and Wix against Bluepeek: price, SEO, contracts and ownership.',
  targetQuery: 'web design agency alternative australia',
  primaryService: 'website-design-australia',
  date: '2026-12-01',
  updated: '2026-12-01',
  readTime: '5 min read',
  intro:
    '**Short answer:** most small businesses choose between three things: an agency that charges thousands up front, a subscription provider with a contract, or a DIY or AI builder that leaves the work to you. Bluepeek is a fourth option: a hand-built website with full monthly SEO included from $149 a month, no build fee, no lock-in contract, and the first month free. Below is every provider we have compared, with the facts each one publishes.',
  sections: [
    {
      h2: 'What Bluepeek includes',
      table: {
        headers: ['', 'Bluepeek'],
        rows: [
          ['Price', BLUEPEEK.price],
          ['How you pay', BLUEPEEK.model],
          ['SEO', BLUEPEEK.seo],
          ['Contract', BLUEPEEK.contract],
          ['Ownership', BLUEPEEK.ownership],
          ['Time to go live', BLUEPEEK.speed],
        ],
      },
    },
    ...[
      ['gold-coast', 'Gold Coast and Brisbane web design agencies', 'The studios that show up when you search for web design on the Gold Coast. Most quote each project, so few publish prices.'],
      ['australia', 'Australia-wide website providers', 'The national names that sell websites to small businesses, often on a subscription.'],
      ['cities', 'Brisbane, Perth, Sydney and Melbourne agencies', 'Agencies in the other big cities that publish their prices.'],
      ['builders', 'AI and DIY website builders', 'Cheap to start, and quick to get something on screen. The catch is that a builder does not do the SEO, the local pages or the follow-up for you.'],
    ].map(([id, h2, lede]) => ({
      h2,
      paragraphs: [lede],
      table: {
        headers: ['Provider', 'Published price', id === 'builders' ? 'SEO work' : 'SEO'],
        rows: POSTS.filter((p) => p.group === id).map(row),
      },
    })),
    {
      h2: 'What the big names actually cost',
      paragraphs: ['Price breakdowns from each provider’s own published figures, with three-year totals:'],
      bullets: PRICING_POSTS.map((p) => `[${p.title.replace(' (2026 Prices)', '')}](/blog/${p.slug})`),
    },
    {
      h2: 'Leaving your current provider',
      paragraphs: ['Step-by-step guides to cancelling and keeping your domain, quoting each provider’s own terms:'],
      bullets: EXIT_POSTS.map((p) => `[${p.title.replace(/ \(2026 Guide\)/, '')}](/blog/${p.slug})`),
    },
    {
      h2: 'Switching to Bluepeek',
      bullets: SWITCH_OFFER,
      after: [
        `Every competitor fact on these pages comes from its own public website or a cited source, checked on ${CHECKED_ON}. We are a competitor, not an independent reviewer, and we are not affiliated with any provider named. [Start your switch](/#contact).`,
      ],
    },
  ],
  faqs: [
    {
      q: 'What is the cheapest way to get a professional website in Australia?',
      a: 'A DIY or AI builder costs least in cash, but you do the writing, SEO and upkeep. Among done-for-you options, compare the three-year total. Bluepeek starts at $149 a month with the build and monthly SEO included, no build fee, no lock-in and the first month free.',
    },
    {
      q: 'Is a website subscription a good idea?',
      a: 'It can be, if you own the domain and content, there is no long lock-in, and the monthly fee includes the work that brings enquiries, like SEO. Read the contract terms before you sign.',
    },
  ],
}
