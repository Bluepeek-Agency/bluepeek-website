'use client'

import { useState } from 'react'

export default function WorkshopResults({ records, download }) {
  const [state, setState] = useState('All')
  const states = ['All', ...new Set(records.map(r => r.state).sort())]
  const rows = records.filter(r => state === 'All' || r.state === state)
  return <section className="bp-mp-section bp-workshop-results" id="workshop-results">
    <h2>Compare eight Australian mechanic websites</h2>
    <p>Open a live enquiry page to see what the driver fills in. Each site credits BluePeek in its footer. The project reports show when we counted the forms and what appeared in local search.</p>
    <div className="bp-state-filter" role="group" aria-label="Filter workshops by state">
      {states.map(option => <button type="button" key={option} aria-pressed={state === option}
        onClick={() => setState(option)}>{option}</button>)}
    </div>
    <div className="bp-sample-count" role="status">
      <strong>{rows.reduce((n,r) => n + r.count,0)} form enquiries</strong>
      <span>{rows.length === 1 ? '1 site · ' + rows[0].period + ' 2026' : rows.length + ' sites · Different periods in 2026'}</span>
    </div>
    <ul>
      {rows.map(r => <li key={r.id}>
        <div><strong>{r.name}</strong><small>{r.suburb}, {r.state}</small></div>
        <a className="bp-inline-link" href={r.example}>{r.task} ↗</a>
        <div><a className="bp-inline-link" href={r.report} aria-label={r.name + ' report, ' + r.count + ' forms'}>{r.count} forms</a><small>{r.period}</small></div>
      </li>)}
    </ul>
    <p>BluePeek Forms recorded submissions from all traffic sources. We excluded calls, spam and identified tests. One form can represent a repeat enquiry. The counts don’t establish completed jobs, revenue or the effect of SEO.</p>
    <p>These are the eight <a className="bp-inline-link" href="/blog/automotive-website-enquiries#mechanics">reports with searches starting with “mechanic”</a> in our 15-site study. We checked the live links on 30 December 2026.</p>
    <a className="bp-inline-link" href={download} download>Download all 15 automotive reports (CSV)</a>
  </section>
}
