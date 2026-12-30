import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SITE } from '../../../lib/site'
import { REVIEWS_SOURCE_URL } from '../../../lib/reviews'
import { breadcrumbSchema } from '../../../lib/schema'
import { portfolio, portfolioPath, checked } from '../../../lib/automotive-portfolio'
import JsonLd from '../../../components/seo/JsonLd'
import SiteHeader from '../../../components/site/SiteHeader'
import SiteFooter from '../../../components/site/SiteFooter'
import EnquireWidget from '../../../components/EnquireWidget'
import Projects from './Projects'
import s from './portfolio.module.css'

const title = '31 Mechanic & Auto Trade Website Examples | Bluepeek'
const description = 'Compare 31 Australian automotive websites built by Bluepeek. Try live booking forms, repair quotes and wheel catalogues, with project reports for each workshop.'
const url = SITE.url + portfolioPath
export const metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: portfolioPath },
  openGraph: { title, description, url, type: 'website' },
}

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Work', path: '/work' }, { name: 'Automotive', path: portfolioPath }]
const collection = {
  '@context': 'https://schema.org', '@type': 'CollectionPage',
  url, name: title, description, dateModified: checked,
  publisher: { '@id': SITE.url + '/#organization' },
  mainEntity: {
    '@type': 'ItemList', numberOfItems: portfolio.length,
    itemListElement: portfolio.map((p, i) => ({
      '@type': 'ListItem', position: i + 1, url: SITE.url + p.report,
      item: { '@type': 'WebSite', '@id': SITE.url + p.report + '#website', name: p.name + ' website', url: p.url },
    })),
  },
}

export default function AutomotivePortfolio() {
  return <>
    <SiteHeader />
    <main className={s.page} id="main-content">
      <header className={s.hero}>
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/work">Work</Link> / Automotive</nav>
        <h1>Mechanic &amp; auto trade websites</h1>
        <p>Explore {portfolio.length} websites Bluepeek built across five Australian states. Pick two to compare how a driver books a service, describes a fault or asks for a quote.</p>
        <div className={s.links}>
          <Link href="/websites-for-mechanics#pricing">Mechanic website pricing <ArrowRight size={15} /></Link>
          <Link href="/industries/auto-trades">Auto trade services <ArrowRight size={15} /></Link>
          <Link href="/blog/automotive-website-enquiries">Enquiry data from 15 sites <ArrowRight size={15} /></Link>
        </div>
      </header>
      <Projects projects={portfolio} />
      <section className={s.end}>
        <div>
          <h2>What happens after a driver gets in touch?</h2>
          <p>Jac Thomas-Rees and Zach Colville lead our Gold Coast studio. We build the customer forms and give workshops a way to track enquiries, request website changes and follow up in the <Link href="/client-portal#tour">BluePeek Portal</Link>.</p>
          <Link className="bp-mp-btn" href="/websites-for-mechanics#audit">Request a workshop website audit <ArrowRight size={16} /></Link>
        </div>
        <figure>
          <blockquote>“Great guys, easy to chat to and quick set up”</blockquote>
          <figcaption>Procycle Dyno · <a href={REVIEWS_SOURCE_URL}>Google review of Bluepeek</a><br />10 November 2026</figcaption>
        </figure>
      </section>
      <p className={s.note}>We checked the BluePeek credits on all 31 client homepages on <time dateTime={checked}>31 December 2026</time>. Live websites can change. Each report gives the original dates for its search and enquiry figures.</p>
    </main>
    <SiteFooter /><EnquireWidget />
    <JsonLd data={breadcrumbSchema(crumbs)} />
    <JsonLd data={collection} />
  </>
}
