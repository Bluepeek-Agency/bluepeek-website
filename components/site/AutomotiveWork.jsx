import Image from 'next/image'
import Link from 'next/link'
import { CLIENT_POSTS } from '../../lib/blog'
import { CLIENT_SHOTS } from '../../lib/hubs'
import { ArrowUpRight } from 'lucide-react'

// Link to the exact customer task, with a separate path to the agency's evidence.
const detail = ['attention-detailing', 'ceramic-coating-gold-coast']
const workshop = ['auto-ace-garage', 'freddys-auto-care']
const repair = ['malaga-smash-repair', 'htw-offroad']
const examples = {
  'auto-trades': [...workshop, repair[0], 'a-grade-tyre-auto', detail[0], repair[1]],
  'car-detailing-websites': detail,
  'websites-for-mechanics': workshop,
}
const tasks = {
  'a-grade-tyre-auto': ['See the tyre booking form', '/book', 'A driver can request a time for tyres or mechanical work, or call for an urgent job. The website recorded five forms from 13 September to 14 October 2026.'],
  'attention-detailing': ['Compare detail packages', '/car-detailing-packages/', 'See how a customer chooses a package before requesting a time. The website recorded 270 quote forms across all channels from 21 September to 27 December 2026.', '/blog/automotive-website-enquiries#detailing'],
  'ceramic-coating-gold-coast': ['See the vehicle quote form', '/contact/', 'Follow the path from paint preparation to a vehicle-specific enquiry. The website received 16 forms from 21 September to 14 October 2026.'],
  'auto-ace-garage': ['See the booking request', '/bookings', 'The customer describes the vehicle and the job before the mechanic confirms a time. We built 11 service pages and a guide to nearby suburbs.'],
  'freddys-auto-care': ['View roadworthy inspections', '/roadworthy-certificate-craigieburn', 'A driver can find the inspection page directly from search. The workshop received 12 website forms from 10 September to 14 October 2026.'],
  'malaga-smash-repair': ['See the repair enquiry', '/contact/#quote', 'Compare the information a panel shop needs for a written quote with a routine booking request. The site received 11 forms from 20 July to 14 October 2026.'],
  'htw-offroad': ['Browse the wheel range', '/wheels/', 'Start with a wheel design and check the next step for fitment. Customers can compare options before asking the shop what will suit their 4WD.'],
}
export default function AutomotiveWork({ slug }) {
  const ids = examples[slug]
  if (!ids) return null
  const title = slug === 'auto-trades' ? 'Six Australian automotive websites by Bluepeek'
    : slug === 'car-detailing-websites' ? 'Car detailing websites by Bluepeek on the Gold Coast'
    : 'Mechanic websites by Bluepeek in Queensland and Victoria'
  return <section id="live-work" className="bp-mp-section bp-live-work">
    <h2>{title}</h2>
    <p>Visit each client site to check the BluePeek credit in the footer, or open the project report. Form counts include all traffic sources and exclude phone calls. They measure enquiries only.</p>
    <div className="bp-live-grid">
      {ids.map(id => {
        const project = CLIENT_POSTS.find(p => p.client.id === id)
        const { name, url, suburb, state, trade } = project.client
        const [action, path, explanation, report] = tasks[id]
        return <article key={id}>
          <a className="bp-live-shot" href={url} aria-label={'Visit ' + name}>
            <Image src={CLIENT_SHOTS[id]} alt={name + ' website designed by Bluepeek'} width={690} height={430} sizes="(max-width: 680px) 94vw, 415px" />
          </a>
          <div className="bp-live-info">
            <small>{suburb}, {state} · {trade}</small>
            <h3>{name}</h3>
            <p>{explanation}</p>
            <div><a href={new URL(path, url).href}>{action} <ArrowUpRight size={15} aria-hidden="true" /></a>
            <Link href={report || '/blog/' + project.slug}>{report ? 'Weekly data' : 'Project report'}</Link></div>
          </div>
        </article>
      })}
    </div>
  </section>
}
