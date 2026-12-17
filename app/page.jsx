import Nav from '../components/Nav'
import DescentFilm from '../components/DescentFilm'
import BottomHalf from '../components/bottom/BottomHalf'
import HomeFooter from '../components/HomeFooter'
import EnquireWidget from '../components/EnquireWidget'
import { getResults } from '../lib/results-server'
import JsonLd from '../components/seo/JsonLd'
import { faqSchema } from '../lib/schema'
import { GOLD_COAST_FAQS } from '../lib/faqs'

// Six hours. The figures refresh in the browser from /api/results.
export const revalidate = 21600

export default async function Home() {
  const results = await getResults(21600)
  return (
    <div className="bp-home bp-home--film">
      <a className="bp-skip" href="#main-content">Skip to content</a>
      <Nav film />
      <main id="main-content">
        <DescentFilm />
        <BottomHalf results={results} />
      </main>
      <HomeFooter />
      <EnquireWidget />
      <JsonLd data={faqSchema(GOLD_COAST_FAQS)} />
    </div>
  )
}
