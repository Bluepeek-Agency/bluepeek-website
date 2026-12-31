import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SITE } from '../../lib/site'
import { PLANS } from '../../lib/plans'
import { REVIEW_AGG, REVIEWS_SOURCE_URL } from '../../lib/reviews'
import { aboutPageSchema, breadcrumbSchema } from '../../lib/schema'
import SiteHeader from '../../components/site/SiteHeader'
import SiteFooter from '../../components/site/SiteFooter'
import EnquireWidget from '../../components/EnquireWidget'
import JsonLd from '../../components/seo/JsonLd'

export const metadata = {
  title: 'About Bluepeek - Gold Coast Web Design & AI Studio',
  description: 'Meet the founders of Bluepeek, a Gold Coast web design and SEO studio specialising in Australian auto trades. Explore 31 automotive website projects.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Bluepeek - Gold Coast Web Design & AI Studio',
    description: 'Bluepeek is a Gold Coast web design and AI automation studio serving businesses across Australia.',
    url: `${SITE.url}/about`,
    type: 'website',
  },
}

const breadcrumb = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
]

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="relative pt-28 pb-24 px-6">
        <div className="hero-glow" style={{ top: '-6%', right: '-4%', width: '520px', height: '520px', background: 'radial-gradient(circle, rgba(47,95,208,0.10) 0%, transparent 70%)' }} />

        <div className="relative max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-6" style={{ color: 'var(--ink)' }}>
            About Bluepeek
          </h1>

          <p className="text-base md:text-lg leading-relaxed mb-10" style={{ color: 'var(--text)' }}>
            Bluepeek is a web design and SEO studio in Molendinar on the Gold Coast. We work across Australia and specialise in automotive businesses.
          </p>

          <div className="space-y-9">
            <section>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight mb-4" style={{ color: 'var(--ink)' }}>Who we are</h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: 'var(--text)' }}>
                Bluepeek is a Gold Coast-based web design and AI automation studio. It is owned and run by its founders, Jac Thomas-Rees and Zach Colville, who work directly with local business owners across Australia.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--text)' }}>
                We started in Perth building sites for local businesses. Our <Link className="bp-inline-link" href="/industries/auto-trades">31 automotive projects</Link> include <Link className="bp-inline-link" href="/websites-for-mechanics">mechanic workshops</Link>, <Link className="bp-inline-link" href="/car-detailing-websites">detailers and coating studios</Link>, panel beaters and 4WD specialists. See <Link className="bp-inline-link" href="/blog/automotive-website-examples">five website examples</Link> with screenshots, dates and enquiry counts.
              </p>
            </section>

            <section aria-labelledby="founders">
              <h2 id="founders" className="text-xl md:text-2xl font-bold tracking-tight mb-4" style={{ color: 'var(--ink)' }}>Meet the founders</h2>
              <p className="text-base leading-relaxed mb-5" style={{ color: 'var(--text)' }}>
                Jac Thomas-Rees and Zach Colville are Bluepeek’s co-founders. Both work directly with clients on their websites and marketing systems. Your brief, feedback and questions go to the people doing the work.
              </p>
              <ul className="space-y-3 text-base" style={{ color: 'var(--text)' }}>
                <li><strong>Jac Thomas-Rees</strong> · Co-founder · <a className="bp-inline-link" href="tel:+61402923253">0402 923 253</a></li>
                <li><strong>Zach Colville</strong> · Co-founder · <a className="bp-inline-link" href="tel:+61468955806">0468 955 806</a></li>
              </ul>
              <p className="text-base leading-relaxed mt-5" style={{ color: 'var(--text)' }}>
                Our work includes workshop websites such as <Link className="bp-inline-link" href="/work/superior-garage">Superior Garage</Link>, the <Link className="bp-inline-link" href="/work/attention-detailing">Attention Detailing quote website</Link> and the <Link className="bp-inline-link" href="/work/jasmine-health-and-spa">Jasmine Health &amp; Spa website</Link>. Each case study explains the brief, the build and the limits of any reported results.
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight mb-4" style={{ color: 'var(--ink)' }}>What we do</h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: 'var(--text)' }}>
                Bluepeek designs and builds custom websites, 24/7 AI chatbots, lead capture systems, and local SEO for small businesses. Our work includes:
              </p>
              <ul className="space-y-2.5">
                {[
                  'Custom website design and development',
                  '24/7 AI chatbots that answer enquiries and capture leads any time of day',
                  'Automated lead capture and follow-up systems',
                  'Online booking and appointment systems',
                  'Local SEO - so businesses are found on Google in their area',
                ].map((b) => (
                  <li key={b} className="flex items-start gap-3 text-base" style={{ color: 'var(--text)' }}>
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2.5" style={{ background: '#16335c' }} />
                    {b}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight mb-4" style={{ color: 'var(--ink)' }}>How we work</h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: 'var(--text)' }}>
                Bluepeek builds premium-quality websites without big-agency prices. Most straightforward sites go live in one to two weeks once the content and access are ready. Custom integrations can take longer. There are no lock-in contracts, and clients own their website, domain and content outright - they can take it elsewhere at any time.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'var(--text)' }}>
                Bluepeek is rated {REVIEW_AGG.ratingValue} on Google from {REVIEW_AGG.reviewCount} reviews, checked 31 December 2026. <a className="bp-inline-link" href={REVIEWS_SOURCE_URL} target="_blank" rel="noopener noreferrer">Read the reviews on Google</a>.
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight mb-4" style={{ color: 'var(--ink)' }}>What it costs</h2>
              <ul className="space-y-3 text-base mb-4" style={{ color: 'var(--text)' }}>
                {PLANS.map((p) => (
                  <li key={p.name}><strong>{p.name}, A${p.monthly} a month.</strong> {p.detail}</li>
                ))}
              </ul>
              <p className="text-base leading-relaxed" style={{ color: 'var(--text)' }}>
                There is no setup fee and no minimum term. The first month is due at signup, and ad spend is separate. We confirm the scope in writing before work starts.
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight mb-4" style={{ color: 'var(--ink)' }}>Where we are</h2>
              <p className="text-base leading-relaxed" style={{ color: 'var(--text)' }}>
                We are based in {SITE.suburb}, {SITE.region} {SITE.postcode}, between Southport and Nerang. We build for businesses across the <Link className="bp-inline-link" href="/website-design-gold-coast">Gold Coast</Link>, <Link className="bp-inline-link" href="/website-design-brisbane">Brisbane</Link>, Perth and the rest of Australia, mostly by phone, video and email.
              </p>
            </section>

            <section>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight mb-4" style={{ color: 'var(--ink)' }}>Who we work with</h2>
              <p className="text-base leading-relaxed" style={{ color: 'var(--text)' }}>
                Bluepeek works primarily with local trades and small businesses - mechanics, barbers, painters, tradies, cafes, beauty salons and similar service businesses - that need a professional website and a reliable way to capture and follow up on enquiries.
              </p>
            </section>
          </div>

          <div className="mt-14 site-callout p-10 text-center relative overflow-hidden">
            <h2 className="relative text-2xl md:text-3xl font-bold mb-3">Want to talk about your business?</h2>
            <p className="relative text-base mb-7 max-w-lg mx-auto" style={{ color: 'var(--text)' }}>
              Get in touch for a free, no-obligation quote - we&apos;ll reply within one business day.
            </p>
            <Link href="/#contact" className="relative btn-white inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm">
              Get a Free Quote <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
      <EnquireWidget />

      <JsonLd data={aboutPageSchema({ path: '/about' })} />
      <JsonLd data={breadcrumbSchema(breadcrumb)} />
    </>
  )
}
