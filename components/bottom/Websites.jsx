'use client'
import { useEffect, useState } from 'react'
import { fetchResults, RESULTS_REFRESH_MS, resultDate, weeklySummary } from '../../lib/results'
import { openEnquire } from '../../lib/enquire'
import { Headline, Eyebrow } from './parts'
import s from './Websites.module.css'
import IndustryWheel from './IndustryWheel'

const WEEKS = [2, 3, 12, 14, 11, 19, 29, 18, 24, 30, 29, 41, 42, 48, 48, 65, 75, 99]
const FALLBACK_WEEKS = WEEKS.map((count, i) => ({ start: new Date(Date.UTC(2026, 5, 8 + i * 7)).toISOString().slice(0, 10), count }))
const TOTAL = 649 // to 14 October 2026, including the part week
const STORIES = [
  { name: 'Attention Detailing', where: 'Nerang', url: 'https://attentiondetailing.com.au', domain: 'attentiondetailing.com.au', num: '54', what: 'quote form submissions, 17 September–9 October 2026', img: '/bottom/proof/attention.webp', alt: 'A black four-wheel drive inside the Attention Detailing workshop', story: '/work/attention-detailing' },
  { name: 'Textured Barber Lounge', where: 'Beeliar, WA', url: 'https://www.texturedbarberlounge.com.au', domain: 'texturedbarberlounge.com.au', num: '282', what: 'booking requests and enquiries, 26 June–14 October 2026', story: '/blog/textured-barber-lounge-beeliar-local-seo', img: '/bottom/proof/textured.webp', alt: 'Barber chairs inside Textured Barber Lounge', weeks: [5, 9, 9, 16, 16, 10, 12, 15, 16, 18, 29, 29, 22, 20, 25, 25] },
  { name: 'S.T.S.B Gardening', where: 'Albury', url: 'https://stsbgardening.com.au', domain: 'stsbgardening.com.au', num: '20', what: 'quote requests from July to 14 October 2026', story: '/blog/stsb-gardening-albury-wodonga-local-seo', img: '/bottom/proof/stsb.webp', alt: 'An S.T.S.B gardener edging a lawn', weeks: [2, 0, 1, 0, 1, 1, 2, 2, 4, 4, 1, 2] },
]

function WeeklyChart({ weeks }) {
  const W = 1000, H = 300, P = 8
  const { max: highest, peak } = weeklySummary(weeks)
  const step = Math.max(1, Math.ceil(highest / 4))
  const max = step * 4
  const ticks = [1, 2, 3, 4].map(n => n * step)
  const x = i => P + (i / Math.max(1, weeks.length - 1)) * (W - 2 * P)
  const y = v => H - 24 - (v / max) * (H - 54)
  const pts = weeks.map((week, i) => [x(i), y(week.count)])
  const line = pts.map(([px, py], i) => `${i ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`).join(' ')
  const area = `${line} L${x(weeks.length - 1)},${H - 24} L${x(0)},${H - 24} Z`
  const months = []
  weeks.forEach((week, i) => {
    const d = new Date(`${week.start}T00:00:00Z`)
    if (i === 0 || d.getUTCDate() <= 7) months.push([x(i), d.toLocaleString('en-AU', { month: 'short', timeZone: 'UTC' })])
  })
  const peakWeek = weeks[peak]
  return (
    <figure className={s.chart} aria-label={peakWeek ? `Weekly enquiries across client sites, ${resultDate(weeks[0].start)} to ${resultDate(weeks[weeks.length - 1].start)}. Highest completed week: ${peakWeek.count} enquiries, starting ${resultDate(peakWeek.start)}.` : 'No completed reporting weeks yet.'}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="wkArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0B3ED9" stopOpacity=".18" />
            <stop offset="1" stopColor="#0B3ED9" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map(v => <line key={v} x1="0" x2={W} y1={y(v)} y2={y(v)} className={s.grid} vectorEffect="non-scaling-stroke" />)}
        {weeks.length > 0 && <><path d={area} fill="url(#wkArea)" /><path d={line} className={s.line} vectorEffect="non-scaling-stroke" /></>}
      </svg>
      {ticks.map(v => <span key={v} className={s.yTick} style={{ top: `${(y(v) / H) * 100}%` }}>{v}</span>)}
      {peakWeek && <span className={s.peak} style={{ left: `${(x(peak) / W) * 100}%`, top: `${(y(peakWeek.count) / H) * 100}%`, transform: peak === 0 ? 'translate(0,-150%)' : undefined }}><b>{peakWeek.count}</b> week of {resultDate(peakWeek.start)}</span>}
      <div className={s.months} aria-hidden="true">{months.map(([mx, m]) => <span key={m + mx} style={{ left: `${(mx / W) * 100}%` }}>{m}</span>)}</div>
      <figcaption className={s.chartCap}>Enquiries per completed week</figcaption>
    </figure>
  )
}

function Bars({ data }) {
  const max = Math.max(1, ...data)
  return (
    <div className={s.bars} aria-hidden="true">
      {data.map((v, i) => <span key={i} style={{ height: `${(v / max) * 100}%` }} data-last={i === data.length - 1 ? '' : undefined} />)}
    </div>
  )
}

export default function Websites({ results }) {
  const [live, setLive] = useState(results)
  useEffect(() => {
    let active = true
    let controller
    async function refresh() {
      if (document.visibilityState !== 'visible') return
      controller?.abort()
      controller = new AbortController()
      const next = await fetchResults('/api/results', { cache: 'no-store', signal: controller.signal })
      if (active && next) setLive(next)
    }
    const interval = window.setInterval(refresh, RESULTS_REFRESH_MS)
    return () => { active = false; controller?.abort(); window.clearInterval(interval) }
  }, [])
  const weeks = live?.weeks ?? FALLBACK_WEEKS
  const total = live?.total ?? TOTAL
  const period = live ? `${resultDate(live.periodStart)}–${resultDate(live.asOf)}` : null
  const stories = STORIES.map(story => {
    const client = live?.clients.find(client => client.domain === story.domain)
    return client ? { ...story, num: client.total.toLocaleString('en-AU'), what: `recorded website enquiries, ${period}`, weeks: client.weeks.map(week => week.count) } : story
  })

  return (
    <section id="work" className={s.root} aria-labelledby="work-h">
      <IndustryWheel />

      {/* Beat 2: the proof, as real data. */}
      <div className={s.proof}>
        <Headline as="h3" className={s.proofHead} lead="Built to bring in work." dim="Every enquiry, counted." />
        <div className={s.hero}>
          <div className={s.heroStats}>
            <p className={s.heroNum}>{total.toLocaleString('en-AU')}</p>
            <p className={s.heroLabel}>{live ? 'recorded enquiries through our clients’ websites since June' : 'genuine enquiries through our clients’ websites to 14 October 2026 (saved snapshot)'}</p>
          </div>
          <WeeklyChart weeks={weeks} />
        </div>
        {live && <p className={s.source}>Current week, starting {resultDate(live.currentWeek.start)}: {live.currentWeek.count.toLocaleString('en-AU')} enquiries so far. This partial week is excluded from the chart.</p>}
        <ul className={s.stories}>
          {stories.map((c) => (
            <li key={c.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.img} alt={c.alt} loading="lazy" decoding="async" />
              <p className={s.storyWho}>{c.name} · {c.where}</p>
              <p className={s.storyNum}>{c.num}</p>
              <p className={s.storyWhat}>{c.what}</p>
              {c.weeks && <Bars data={c.weeks} />}
              <a className={s.storyLink} href={c.story}>Read {c.name}’s case study <span aria-hidden="true">→</span></a>
              <a className={s.storyLink} href={c.url} target="_blank" rel="noopener noreferrer">{c.domain} <span aria-hidden="true">↗</span></a>
            </li>
          ))}
        </ul>
        <p className={s.source}>Source: BluePeek Forms. {live ? `Spam and identified internal tests excluded; BluePeek and preview sites excluded. Updated ${resultDate(live.asOf)}; all counts cover ${period}. Updates every five minutes while this page is visible. Case studies retain their original reporting periods.` : 'Live results are unavailable. Showing the saved 14 October 2026 snapshot of genuine submissions, with spam and identified test entries removed under the historical reporting rules. Card reporting periods differ and are shown above.'} Enquiries are requests, not confirmed jobs.</p>
      </div>

      {/* Beat 3: how local search works. */}
      <div className={s.local}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.map} src="/bottom/p1/nerang-map.svg" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        <div className={s.localInner}>
          <div className={s.localCopy}>
            <Eyebrow>Local SEO · Google Maps</Eyebrow>
            <Headline as="h3" className={s.localHead} lead="Top of the map." dim="Suburb by suburb." />
            <ol className={s.steps}>
              <li><span>1</span><p><b>Someone nearby searches.</b> “Mechanic near me”, “detailing Nerang”.</p></li>
              <li><span>2</span><p><b>Google can show nearby businesses</b> in map results alongside ads and website listings.</p></li>
              <li><span>3</span><p><b>We improve your local visibility</b> with your Business Profile, useful local pages and genuine reviews.</p></li>
            </ol>
            <div className={s.cta}>
              <a href="#contact" className={s.pill} onClick={(e) => { e.preventDefault(); openEnquire('New website or redesign') }}>Start my website <span aria-hidden="true">→</span></a>
              <span className={s.offer}>Website + advanced SEO · $199/month · $0 setup</span>
              <a href="/client-portal" style={{color:'inherit',fontWeight:600,textDecoration:'underline',textUnderlineOffset:4}}>Track leads and edit your site in BluePeek Portal →</a>
            </div>
          </div>
          <figure className={s.pack} aria-label="Example Google search for mechanic near me, showing a map with three businesses and Your Business ranked first">
            <div className={s.packSearch}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
              mechanic near me
            </div>
            <div className={s.packMap} aria-hidden="true">
              <span className={s.mapPin} data-me="" style={{ left: '46%', top: '42%' }} />
              <span className={s.mapPin} style={{ left: '70%', top: '24%' }} />
              <span className={s.mapPin} style={{ left: '24%', top: '66%' }} />
            </div>
            <ul className={s.results}>
              {[['Your Business', '5.0', 'Open · Closes 5 pm', true], ['Another workshop', '4.3', 'Open · Closes 4 pm'], ['A third workshop', '4.1', 'Closed · Opens 8 am']].map(([name, r, hours, me], i) => (
                <li key={name} data-me={me ? '' : undefined}>
                  <span className={s.rank}>{i + 1}</span>
                  <span className={s.resText}>
                    <b>{name}</b>
                    <em>{r} ★★★★★ · Mechanic</em>
                    <em>{hours}</em>
                  </span>
                  {me && <span className={s.resBtns}><i>Call</i><i>Directions</i></span>}
                </li>
              ))}
            </ul>
            <figcaption>Example search</figcaption>
          </figure>
        </div>
        <p className={s.credit}>Map data © OpenStreetMap contributors</p>
      </div>
    </section>
  )
}
