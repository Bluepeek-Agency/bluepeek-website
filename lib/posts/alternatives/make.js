// "Looking for an X alternative?" comparison posts.
//
// Every post is built from one small data object so the offer, the proof and the
// fairness rules stay identical across all of them. Legal guardrails (Australian
// Consumer Law s18, comparative advertising):
//   - Facts about a competitor come ONLY from its own public pages (or a cited
//     reputable source), are dated, and are linked in `sources`.
//   - Never invent or estimate a competitor's price, contract or turnaround. If it
//     is not published, say "Not published" and tell the reader to ask.
//   - Acknowledge real strengths. Say who should stay with them.
//   - No "worst", "scam", ranking or review-score claims about competitors.
//   - Not affiliated; names and trademarks belong to their owners.
import { REVIEW_AGG } from '../../reviews'

export const CHECKED_ON = '1 December 2026'
const DATE = '2026-12-01'

// The Bluepeek column of every comparison table.
export const BLUEPEEK = {
  price: '**Starter costs A$199 a month**, first payment at signup',
  model: 'Monthly plan. The build is included: no build fee',
  seo: 'Full monthly SEO included in the plan',
  contract: 'No lock-in contract',
  ownership: 'You own the domain, the content and the site',
  speed: 'Most sites live in 1 to 2 weeks',
  who: 'Jac and Zach, the co-founders, on the phone',
  pages: 'Hand-built pages for each service and suburb, readable by Google and AI search',
}

// Rows used in every table: [label, key]. A post's `them` object supplies the
// competitor's column, keyed the same way. Missing keys fall back to NOT_PUBLISHED.
const ROWS = [
  ['Price', 'price'],
  ['How you pay', 'model'],
  ['SEO', 'seo'],
  ['Contract', 'contract'],
  ['Ownership if you leave', 'ownership'],
  ['Time to go live', 'speed'],
  ['Who you deal with', 'who'],
]
const BUILDER_ROWS = [
  ['Price', 'price'],
  ['Who builds the site', 'model'],
  ['SEO work', 'seo'],
  ['How pages reach Google and AI search', 'pages'],
  ['Ownership if you leave', 'ownership'],
  ['Who you call when it breaks', 'who'],
]
const NOT_PUBLISHED = 'Not published on their site. Ask for it in writing'
const NOT_STATED = 'Not stated on their site'
const ASK_KEYS = ['price', 'contract', 'ownership', 'speed']

export const SWITCH_OFFER = [
  '**First month due at signup.** Plans start at $199 a month, GST included, and that is the whole price for the website and full monthly SEO.',
  '**No build fee, so the rebuild costs nothing extra.** We rebuild your current site’s pages, services and content properly, with a page for every service and suburb you want to be found for.',
  '**We handle the move.** We point your domain, redirect your old page addresses so the rankings you have already earned carry across, and update your Google Business Profile link.',
  '**See it before you switch.** Ask and we will mock up your new homepage first, so you can compare it with what you have now.',
  '**No lock-in contract, and you own it all.** The domain, the content and the site are yours. If we stop earning your business, you can leave.',
]

const PROOF = {
  h2: 'Google search snapshots from our client reports',
  paragraphs: [
    `Bluepeek is rated ${REVIEW_AGG.ratingValue} on Google from ${REVIEW_AGG.reviewCount} reviews (checked 31 December 2026). More useful than our own rating is where our clients’ sites rank. These are real clients and the main search for each one:`,
  ],
  table: {
    headers: ['Client', 'Search', 'Google Maps', 'Website results'],
    rows: [
      ['[Auto Ace Garage](/blog/auto-ace-garage-currumbin-waters-local-seo)', 'mechanic Currumbin Waters', '#1', '#1'],
      ['[Textured Barber Lounge](/blog/textured-barber-lounge-beeliar-local-seo)', 'barber Beeliar', '#1', '#1'],
      ['[Freddy’s Auto Care](/blog/freddys-auto-care-craigieburn-local-seo)', 'mechanic Craigieburn', '#1', '#1'],
      ['[Empire Cuts](/blog/empire-cuts-taigum-barber-local-seo)', 'barber Taigum', '#1', '#1'],
      ['[Rodano Flowers](/blog/rodano-flowers-wattleup-florist-local-seo)', 'florist Wattleup', '#1', '#1'],
    ],
  },
  after: [
    'Checked on Google on 14 October 2026 (Auto Ace Garage on 27 November 2026). Rankings move daily and depend on where you search from, so this is a snapshot, not a promise. See [every client result](/seo-gold-coast#results) and the [auto trades results](/industries/auto-trades).',
  ],
}

const SWITCH_STEPS = [
  { title: 'Tell us your business and your current site', text: 'A two-minute enquiry. We reply within 24 hours, and you deal directly with Jac or Zach.' },
  { title: 'We plan the pages that win the work', text: 'We check what your customers search for in your suburbs and which of your current pages already rank, so nothing you have earned is lost.' },
  { title: 'We build it by hand', text: 'Usually live in one to two weeks once we have your content and photos.' },
  { title: 'We move it across', text: 'We point the domain, redirect the old addresses and update your Google Business Profile. Then the monthly SEO work starts.' },
]

/**
 * @param {object} d
 *   slug, name (as the brand writes it), kind: 'agency' | 'builder'
 *   region: 'gold-coast' | 'australia'
 *   summary: one or two factual sentences about who they are
 *   them: { price, model, seo, contract, ownership, speed, who, pages } (their column)
 *   strengths: string[]  - fair, sourced
 *   reasons: { h3, text }[] - why owners look for an alternative (factual, sourced)
 *   stayIf: string - who should stay with them
 *   faqs: { q, a }[] - extra FAQs, added before the standard ones
 *   sources: string[] - URLs every competitor fact came from
 */
const an = (name) => (/^[aeiou]/i.test(name) ? 'an' : 'a')

export function alternativePost(d) {
  const isBuilder = d.kind === 'builder'
  const ours = isBuilder ? { ...BLUEPEEK, model: 'We do, by hand, for your business' } : BLUEPEEK
  const rows = isBuilder ? BUILDER_ROWS : ROWS
  const where = d.region === 'gold-coast' ? 'Gold Coast business' : 'Australian business'
  const lead = isBuilder
    ? `${d.name} gives you a tool. Bluepeek gives you a finished website that is designed, optimised for search and looked after for you, from $199 a month.`
    : `Bluepeek is a Gold Coast web design and SEO studio. Our plans start at $199 a month with the website build and full monthly SEO included, no build fee and no lock-in contract, and the first month is due at signup.`

  return {
    slug: d.slug,
    kind: 'alternative',
    competitor: d.name,
    competitorKind: d.kind,
    group: d.group || (isBuilder ? 'builders' : d.region === 'gold-coast' ? 'gold-coast' : 'australia'),
    blurb: d.blurb,
    title: d.title || `Looking for ${an(d.name)} ${d.name} Alternative? How Bluepeek Compares`,
    metaTitle: d.metaTitle || `${d.name} Alternative for Small Business (2026)`,
    description: d.description,
    targetQuery: `${d.name.toLowerCase()} alternative`,
    primaryService: d.service || (d.region === 'gold-coast' ? 'website-design-gold-coast' : 'website-design-australia'),
    date: DATE,
    updated: '2026-12-29',
    readTime: d.readTime || '6 min read',
    intro: `**Short answer:** ${d.summary} ${lead} Here is a fair side-by-side, so you can decide which suits your ${where}.`,
    sections: [
      {
        h2: `${d.name} vs Bluepeek at a glance`,
        table: {
          headers: ['', d.name, 'Bluepeek'],
          rows: rows.map(([label, key]) => [label, d.them[key] || (ASK_KEYS.includes(key) ? NOT_PUBLISHED : NOT_STATED), ours[key]]),
        },
        after: [
          `Details about ${d.name} come from its own public website and the sources listed at the end, checked on ${CHECKED_ON}. Prices and terms change, so confirm the current ones with ${d.name} directly.`,
        ],
      },
      {
        h2: `Where ${d.name} is a good choice`,
        bullets: d.strengths,
        after: d.stayIf ? [d.stayIf] : undefined,
      },
      {
        h2: `Why business owners look for ${an(d.name)} ${d.name} alternative`,
        subsections: d.reasons.map((r) => ({ h3: r.h3, paragraphs: [r.text] })),
      },
      {
        h2: `The Bluepeek switch offer for ${d.name} ${isBuilder ? 'users' : 'customers'}`,
        paragraphs: [
          isBuilder
            ? `Already have ${an(d.name)} ${d.name} site, or halfway through building one? Here is what you get if you hand it to us instead:`
            : `Moving away from any agency should not mean starting again or paying twice. Here is what you get when you switch to Bluepeek:`,
        ],
        bullets: SWITCH_OFFER,
        after: ['Booking systems, Google Ads and review systems are optional extras, quoted in writing before any work starts. [Start your switch](/#contact) or read [what a website really costs in Australia](/blog/website-cost-australia).'],
      },
      PROOF,
      { h2: 'How switching works', steps: SWITCH_STEPS },
      {
        h2: 'About this comparison',
        paragraphs: [
          `This page is written by Bluepeek, a competitor of ${d.name}, and is not an independent review. We are not affiliated with ${d.name}, and its name and trademarks belong to their owner. We checked competitor information on ${CHECKED_ON}. Bluepeek pricing reflects new subscriptions from 29 December 2026. If anything here is out of date, email [info@bluepeek.com.au](mailto:info@bluepeek.com.au) and we will correct it.`,
          `Comparing more options? See [every comparison we have written](/blog/website-provider-alternatives-australia).`,
        ],
      },
    ],
    faqs: [
      ...(d.faqs || []),
      {
        q: `Is Bluepeek cheaper than ${d.name}?`,
        a: d.cheaperAnswer || `Bluepeek’s price is published: plans start at $199 a month including the website build and full monthly SEO, with no build fee and no lock-in contract. ${d.them.price && !/not published/i.test(d.them.price) ? `${d.name} publishes: ${d.them.price.replace(/\*\*/g, '')}.` : `${d.name} does not publish a comparable price on its site, so ask it for a written three-year total and compare.`}`,
      },
      {
        q: `Can I move my existing site from ${d.name} to Bluepeek?`,
        a: `Yes. We rebuild your pages and content, point your domain, redirect your old page addresses so existing rankings carry across, and update your Google Business Profile link. There is no build fee for the rebuild. Check your current agreement for any notice period or exit terms first.`,
      },
      {
        q: 'Do I own my website with Bluepeek?',
        a: 'Yes. You own the domain, the content and the site, and there is no lock-in contract.',
      },
    ],
    sources: d.sources,
  }
}
