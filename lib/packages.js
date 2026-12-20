// BluePeek website packages for NEW clients (approved 2026-12-20).
// Existing clients keep the plan and price they signed up on.
// All prices are monthly, month to month, GST inclusive, with no setup fee.
// Copy rule: no invented stats, client counts or results in here.
//
// One source of truth: the pricing grid, the /services page, money pages,
// FAQ answers and the JSON-LD offers all read from this file.

export const CURRENCY = 'AUD'
export const PRICE_NOTE = 'Monthly, GST included. Month to month, no setup fee, no lock-in. You own your domain.'

export const PACKAGES = [
  {
    id: 'starter',
    name: 'Launch',
    price: 149,
    tagline: 'Get online, properly.',
    features: [
      'Professionally designed, mobile-first website (up to 5 pages)',
      'Essential SEO setup: page titles, meta descriptions, sitemap and Google indexing',
      'Fast, secure hosting with SSL, plus security updates and maintenance',
      '2 content changes a month',
      'BluePeek client app: every enquiry on your phone the moment it lands, with instant notifications; request website changes and manage billing in the app',
    ],
  },
  {
    id: 'mid',
    name: 'Growth',
    price: 199,
    popular: true,
    tagline: 'Built to be found. Built to convert.',
    includes: 'Everything in Launch, plus:',
    features: [
      'Fully custom website design, no templates',
      'Advanced SEO: keyword research, local schema markup and technical optimisation',
      '10 SEO-optimised service and suburb pages (built at launch), so you show up in more searches',
      'Google Business Profile optimisation: categories, services, photos and posts',
      'Online bookings or payments',
      'Unlimited content changes',
      'Client app performance dashboard: Google traffic, search rankings and calls, downloadable monthly SEO report, bookings calendar',
    ],
  },
  {
    id: 'full',
    name: 'Authority',
    price: 299,
    tagline: 'Own your local market.',
    includes: 'Everything in Growth, plus:',
    features: [
      'Expert SEO: monthly strategy, topic clusters and competitor gap analysis',
      '2 expert blog articles a month, written to rank',
      'Ad management on one platform (Google or Meta) included, worth $300 a month on its own (ad spend paid separately)',
      'Website Care Plus: priority updates, uptime monitoring, speed and security audits',
      'Monthly Google Business posts and review replies',
      'Quarterly strategy call and priority support',
      'In the client app: live ad results (spend, leads, cost per lead) and a reviews dashboard',
    ],
  },
  {
    id: 'essentials',
    name: 'Business Essentials',
    short: 'Essentials',
    price: 797,
    tagline: 'Every BluePeek service, one price, nothing extra to buy.',
    includes: 'Everything in Authority, plus:',
    value: 'Over $1,197 a month of services, for $797',
    features: [
      'Ad management on all platforms included: Google, Meta and Google Shopping (you only pay the ad spend, directly to Google/Meta)',
      'AI voice agent: answers every call 24/7, books jobs and texts you the details',
      'AI Google review automation: asks every customer for a review and helps you reply',
      'E-commerce store: build, product uploads and ongoing management',
      'Online booking system connected to your Google Business Profile',
      'Daily social media posts and management',
      'Dedicated account manager and a monthly strategy meeting',
      'Full client app: leads, performance, ad results, reviews, AI agent call log, bookings and store orders',
    ],
  },
]

// Ad management add-on for Launch, Growth and Authority.
// Business Essentials already includes all three platforms.
export const AD_ADDON = {
  name: 'Ad management',
  price: 300,
  unit: 'per platform, per month',
  platforms: ['Google', 'Meta', 'Google Shopping'],
  summary: 'Add ad management to Launch, Growth or Authority: $300 a month per platform (Google, Meta or Google Shopping). Ad spend is separate and paid directly to the platform. Business Essentials includes all three.',
}

export const packageById = id => PACKAGES.find(p => p.id === id)

// One-line summary used in FAQ answers, llms-style copy and meta text.
export const PACKAGE_SUMMARY = 'Launch $149, Growth $199, Authority $299 and Business Essentials $797 a month, GST included'

// schema.org OfferCatalog for the four plans.
export function packagesOfferCatalog(siteUrl) {
  return {
    '@type': 'OfferCatalog',
    name: 'Bluepeek website packages',
    itemListElement: PACKAGES.map(p => ({
      '@type': 'Offer',
      name: p.name,
      description: p.tagline,
      url: `${siteUrl}/services#packages`,
      priceCurrency: CURRENCY,
      price: p.price,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: p.price,
        priceCurrency: CURRENCY,
        valueAddedTaxIncluded: true,
        unitText: 'MONTH',
        referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
      },
      itemOffered: { '@type': 'Service', name: `Bluepeek ${p.name} website package` },
    })),
  }
}
