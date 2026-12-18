'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './IndustryWheel.module.css'

const projects = [
  ['Byron Bay Tiles', 'Tiles & bathrooms', '#24596a', 'byronbaytiles.com.au', 'byron'],
  ['Empire Cuts', 'Barbering', '#443125', 'empirecuts.com.au', 'empire'],
  ['Jasmine Health Spa', 'Health & wellness', '#754a42', 'jasminehealthandspa.com.au', 'jasmine'],
  ['Lazer Lures', 'E-commerce · Fishing', '#134a86', 'www.lazerlures.com.au', 'lazer'],
  ['Pelvi', 'E-commerce · Personal care', '#94435c', 'pelvi.com', 'pelvi'],
  ['Express Motorcycle Services', 'Motorcycle servicing', '#283849', 'www.expressmotorcycleservices.com', 'express'],
  ['RTB Asphalt', 'Trades · Asphalt & civil', '#854128', 'rtb-asphalt.vercel.app', 'rtb'],
]
const last = projects.length - 1

export default function IndustryWheel({ gallery = false }) {
  const track = useRef(null)
  const stage = useRef(null)
  const wheel = useRef(null)
  const start = useRef(null)
  const [index, setIndex] = useState(0)
  const [name, industry, colour, host] = projects[index]

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame=0, visible=true, previous=-1
    function update(){
      frame=0
      const box=track.current.getBoundingClientRect()
      const range=box.height-stage.current.offsetHeight
      if (motion.matches || range<=1) {
        wheel.current.style.removeProperty('transform')
        previous=-1
        return
      }
      const raw=Math.max(0, Math.min(last, -box.top/range*last))
      const whole=Math.floor(raw), t=raw-whole
      const position=whole+t*t*(3-2*t)
      const selected=Math.round(raw)
      wheel.current.style.transform='rotate('+(-20*position)+'deg)'
      if (previous!==selected) setIndex(previous=selected)
    }
    function queue(){ if(visible && !frame) frame=requestAnimationFrame(update) }
    const observer=new IntersectionObserver(([entry])=>{ visible=entry.isIntersecting; queue() },{rootMargin:'300px'})
    observer.observe(track.current)
    const resize=new ResizeObserver(queue)
    resize.observe(document.body)
    window.addEventListener('scroll',queue,{passive:true})
    window.addEventListener('resize',queue)
    motion.addEventListener('change',queue)
    update()
    return ()=>{
      observer.disconnect()
      resize.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll',queue)
      window.removeEventListener('resize',queue)
      motion.removeEventListener('change',queue)
    }
  }, [])

  function move(delta) {
    const target = Math.max(0, Math.min(last, index + delta))
    if (target === index) return
    const box = track.current.getBoundingClientRect()
    const range = box.height - stage.current.offsetHeight
    if (range <= 1 || matchMedia('(prefers-reduced-motion: reduce)').matches) return setIndex(target)
    if (range > 0) window.scrollTo({ top: window.scrollY + box.top + range * target / last, behavior: 'smooth' })
  }

  return (
    <div ref={track} className={styles.track}>
      <div ref={stage} className={styles.stage} style={{ backgroundColor: colour }}
        role="region" aria-label="Selected client websites" tabIndex={0}
        onKeyDown={e => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault()
            move(e.key === 'ArrowRight' ? 1 : -1)
          }
        }}
        onPointerDown={e => { if (!e.target.closest("button,a")) { start.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId) } }}
        onPointerCancel={() => { start.current = null }}
        onPointerUp={e => {
          if (start.current !== null && Math.abs(e.clientX - start.current) > 42) move(e.clientX < start.current ? 1 : -1)
          start.current = null
        }}>
        <div className={styles.title} aria-live="polite">
          <span>{industry}</span>
          <h2 id="work-h">{name}</h2>
        </div>
        <div ref={wheel} className={styles.wheel} style={{ '--rest': 'rotate(' + (-20 * index) + 'deg)' }}>
          {projects.map(([title, , , , slug], i) => (
            <div key={slug} aria-hidden={i !== index} className={styles.card} style={{ transform: 'rotate(' + (20 * i) + 'deg)' }}>
              <img src={'/bp-work-' + slug + '.webp'} loading={Math.abs(i-index) < 2 ? "eager" : "lazy"} alt={title + ' homepage'} draggable={false} width="1440" height="806" />
            </div>
          ))}
        </div>
        <svg className={styles.arc} viewBox="0 0 800 90" aria-hidden="true">
          <path id="work-curve" d="M0 8 Q400 106 800 8" fill="none" />
          <text fill="currentColor" textAnchor="middle">
            <textPath href="#work-curve" startOffset="50%">BLUEPEEK　 /　 SELECTED WORK　 /　 BLUEPEEK</textPath>
          </text>
        </svg>
        <div className={styles.controls}>
          <a href={gallery ? '#all-sites' : '/gallery'}>Full gallery ↗</a>
          <a href={'https://' + host} target="_blank" rel="noopener noreferrer">{host.endsWith('.vercel.app') ? 'View preview' : 'Visit website'} ↗</a>
          <div>
            <button type="button" aria-label="Previous website" disabled={!index} onClick={() => move(-1)}>←</button>
            <button type="button" aria-label="Next website" disabled={index === last} onClick={() => move(1)}>→</button>
          </div>
        </div>
      </div>
    </div>
  )
}

