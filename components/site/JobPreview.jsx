'use client'

import { useState } from 'react'
import { cars, jobs, previewJob } from '../../lib/job-preview.mjs'

export default function JobPreview({ type }) {
  const [vehicle, setVehicle] = useState(1)
  const [job, setJob] = useState(0)
  const [extra, setExtra] = useState(false)
  const detailing = type === 'detailing'
  const preview = previewJob(type, vehicle, job, extra)
  return <section id="job-preview" className="bp-mp-section bp-job">
    <h2>{detailing ? 'Try a car detailing quote calculator' : 'Try a mechanic booking request'}</h2>
    <p>{detailing
      ? 'See how vehicle size and condition change an estimate. Choose paint correction to see when the studio should inspect the car first. Prices are fictional examples. Custom calculators are quoted separately.'
      : 'Choose a service to see which details go to the front desk. A calendar integration needs a separate check of your software, job durations and availability.'}</p>
    <div className="bp-job-panel">
      <div className="bp-job-inputs">
        <span>Customer view</span>
        <label>Vehicle<select value={vehicle} onChange={e => setVehicle(Number(e.target.value))}>
          {cars.map((c,i) => <option key={c} value={i}>{c}</option>)}
        </select></label>
        <label>Service<select value={job} onChange={e => { setJob(Number(e.target.value)); setExtra(false) }}>
          {jobs[type].map((s,i) => <option key={s} value={i}>{s}</option>)}
        </select></label>
        {job !== 2 && <label className="bp-job-check"><input type="checkbox" checked={extra} onChange={e => setExtra(e.target.checked)} />
          {detailing ? 'Heavy pet hair inside' : 'Also investigate an unusual noise'}</label>}
      </div>
      <div className="bp-job-ticket" role="status" aria-live="polite" aria-atomic="true">
        <span>{detailing ? 'Detailer view' : 'Workshop view'} · Demo</span>
        <strong>{preview.label}</strong>
        <p>{preview.vehicleName} · {preview.service}</p>
        <p>{preview.note}</p>
        <div><b>Ask the driver for</b>{preview.fields}</div>
      </div>
    </div>
    <small>Interactive example only. Nothing is sent or booked. <a className="bp-inline-link" href="#audit">Discuss your own workflow</a></small>
  </section>
}
