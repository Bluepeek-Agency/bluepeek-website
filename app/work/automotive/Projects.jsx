'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import s from './portfolio.module.css'

const initial = { category: '', state: '', features: '', search: '' }
const fields = [
  ['category', 'Workshop type', 'All workshops'],
  ['state', 'State', 'All states'],
  ['features', 'Website feature', 'All features'],
]

export default function Projects({ projects }) {
  const [filters, setFilters] = useState(initial)
  const [selected, setSelected] = useState([])
  const comparison = useRef(null)
  const query = filters.search.trim().toLowerCase().replace(/[’']/g, '')
  const shown = projects.filter(p =>
    (!filters.category || filters.category === p.category) &&
    (!filters.state || filters.state === p.state) &&
    (!filters.features || p.features.includes(filters.features)) &&
    [p.name, p.suburb, p.trade, p.state, p.title, p.detail].join(' ').toLowerCase().replace(/[’']/g, '').includes(query))
  const update = key => e => setFilters({ ...filters, [key]: e.target.value })
  const toggle = p => setSelected(current => current.includes(p) ? current.filter(x => x !== p) : [...current, p])
  return <>
    <div className={s.filters} role="search" aria-label="Filter automotive projects">
      {fields.map(([key, label, all]) => <label key={key}>{label}
        <select value={filters[key]} onChange={update(key)}>
          <option value="">{all}</option>
          {[...new Set(projects.flatMap(p => p[key]))].sort().map(v => <option key={v}>{v}</option>)}
        </select>
      </label>)}
      <label>Search<input type="search" placeholder="Name or suburb" value={filters.search} onChange={update('search')} /></label>
    </div>
    <div className={s.count}>
      <span role="status">{shown.length} of {projects.length} projects</span>
      {Object.values(filters).some(Boolean) && <button onClick={() => setFilters(initial)}>Reset filters</button>}
    </div>
    {selected.length > 0 && <div className={s.tray}>
      <span aria-live="polite">{selected.length === 1 ? selected[0].name + ' selected. Pick one more.' : 'Two websites selected'}</span>
      {selected.length === 2 && <button onClick={() => comparison.current.showModal()}>Compare now</button>}
      <button onClick={() => setSelected([])}>Clear</button>
    </div>}
    <dialog ref={comparison} className={s.dialog} aria-label="Compare two websites">
      <div className={s.count}><strong>Website comparison</strong><button onClick={() => comparison.current.close()}>Close</button></div>
      <div className={s.pair}>
        {selected.map(p => <section key={p.id}>
          <small>{p.suburb}, {p.state}</small><h2>{p.name}</h2>
          <strong>{p.title}</strong>
          <p>{p.detail}</p>
          <p>{p.results ? p.results.count + ' form enquiries · ' + p.results.period + ' 2026' : 'No form count in this sample.'}</p>
          <a href={p.action}>Explore feature ↗</a>
        </section>)}
      </div>
      <p className={s.note}>Reporting periods vary. Forms count enquiries from all channels and exclude calls. A workshop still needs to confirm each job. <a href="/blog/automotive-website-enquiries">Read the methodology</a>.</p>
    </dialog>
    {shown.length === 0 && <p className={s.empty}>No projects match those filters. Try another suburb or reset the filters to see every workshop.</p>}
    <div className={s.grid}>
      {shown.map(p => <article key={p.id}>
        <a href={p.report} className={s.shot} aria-label={'Read the ' + p.name + ' project report'}>
          <Image src={p.shot} width={960} height={600} sizes="(max-width: 650px) 94vw, (max-width: 980px) 47vw, 380px" alt={p.name + ' website by Bluepeek'} />
        </a>
        <div className={s.info}>
          <small>{p.suburb}, {p.state} · {p.category}</small>
          <h2>{p.name}</h2>
          <p>{p.title}</p>
          <div className={s.actions}>
            <a href={p.report}>Project report <ArrowRight size={14} /></a>
            <a href={p.action}>Live feature <ArrowUpRight size={14} /></a>
          </div>
          <label><input type="checkbox" checked={selected.includes(p)} disabled={selected.length === 2 && !selected.includes(p)} onChange={() => toggle(p)} aria-label={'Compare ' + p.name} />Compare</label>
        </div>
      </article>)}
    </div>
  </>
}
