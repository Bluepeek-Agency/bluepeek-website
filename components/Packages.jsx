'use client'
import s from './Packages.module.css'
import { PACKAGES, AD_ADDON, PRICE_NOTE } from '../lib/packages'
import { openEnquire } from '../lib/enquire'

/**
 * The four website packages plus the ad management add-on.
 * Reads lib/packages.js, so prices never drift between pages.
 * `headingLevel` lets a page that already has an h2 above it nest this one.
 */
export default function Packages({ id = 'packages', title = 'Pick your package.', intro, headingLevel = 'h2' }) {
  const H = headingLevel
  const Sub = headingLevel === 'h2' ? 'h3' : 'h4'
  const pick = (e, plan) => {
    e.preventDefault()
    openEnquire('New website or redesign', { package: `${plan.name} ($${plan.price}/mo)` })
  }
  return (
    <section id={id} className={s.packages} aria-labelledby={`${id}-heading`}>
      <div className={s.wrap}>
        <header className={s.head}>
          <p className={s.kicker}>Packages</p>
          <H id={`${id}-heading`}>{title}</H>
          <p className={s.intro}>{intro || PRICE_NOTE}</p>
        </header>

        <ul className={s.grid}>
          {PACKAGES.map(p => (
            <li key={p.id} className={s.card} data-popular={p.popular ? '' : undefined} data-plan={p.id}>
              {p.popular && <span className={s.badge}>Most popular</span>}
              <Sub className={s.name}>{p.name}</Sub>
              <p className={s.tagline}>{p.tagline}</p>
              <p className={s.price}><span className={s.amount}>${p.price}</span><span className={s.per}>/month</span></p>
              <p className={s.gst}>GST included</p>
              <a href="#contact" className={s.cta} onClick={e => pick(e, p)} aria-label={`Choose ${p.name}`}>Choose {p.short || p.name} <span aria-hidden="true">→</span></a>
              {p.value && <p className={s.value}>{p.value}</p>}
              {p.includes && <p className={s.includes}>{p.includes}</p>}
              <ul className={s.features}>
                {p.features.map(f => <li key={f}>{f}</li>)}
              </ul>
            </li>
          ))}
        </ul>

        <div className={s.addon}>
          <div>
            <p className={s.addonName}>Add-on: {AD_ADDON.name}</p>
            <p className={s.addonCopy}>Google, Meta or Google Shopping, for Launch, Growth or Authority. Ad spend is separate and paid directly to the platform. Business Essentials includes all three.</p>
          </div>
          <p className={s.addonPrice}><span className={s.amount}>${AD_ADDON.price}</span><span className={s.per}>/month per platform</span></p>
        </div>
      </div>
    </section>
  )
}
