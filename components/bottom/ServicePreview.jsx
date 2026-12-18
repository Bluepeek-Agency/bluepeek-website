'use client'
import {useState} from 'react'
import { Search, MapPin, Phone, Check, MessageCircle, ArrowUpRight, CalendarDays, ChevronRight } from 'lucide-react'
import s from './Preview.module.css'
const tabs={
 'seo-gold-coast':['Search','Maps','Enquiry'],
 'ai-phone-agents':['Answer','Book','Follow up'],
 'google-reviews':['Job done','Request','Review'],
 'google-review-cards':['Card','Plaque','Stand']
}
const calls=[
 ['7.42 pm','Can I get the ute serviced tomorrow?', 'I’m the workshop’s AI assistant. We’re closed now, but I can check tomorrow’s availability.'],
 ['7.43 pm','Could I bring it in before work?', 'I can see an 8 am opening. Shall I book that for you?'],
 ['7.44 pm','Yes, please send me the details.', 'You’re booked for 8 am. I’ll text you the address and let the team know you’re coming.']
]
const actions=['After-hours call','Connected calendar','Confirmation SMS']
const messages=[
 ['Service completed','The workshop marks the job complete. ReviewFlow schedules a request for two hours later.'],
 ['New message','Hi Sam, thanks for bringing your car in today. Would you share your experience on Google?'],
 ['Google review','Sam opens the review form, chooses a rating and writes their own feedback.']
]
const seo=[
 ['Logbook servicing in Molendinar','Service options, workshop hours and a booking link in one place.','Your service page'],
 ['Workshops nearby','A driver checks distance, opening hours and reviews before choosing a workshop.','Your Google Business Profile'],
 ['Request a service','The driver opens your page and calls or submits a booking request.','Your enquiry form']
]
export default function ServicePreview({slug,products}){
 const [i,select]=useState(slug==='google-reviews'?1:0)
 const card=slug==='google-review-cards',ai=slug==='ai-phone-agents',review=slug==='google-reviews'
 const labels=tabs[slug], Icon=[Search,MapPin,CalendarDays][i]
 return <section className={s.scene} data-type={slug} aria-label={card?'Choose a review product':'Interactive example'}>
 <div className={s.head}><span>{card?'BluePeek NFC':ai?'Example call':review?'Example workflow':'Example search'}</span><span>0{i+1} / 03</span></div>
 <div className={s.stage} aria-live="polite"><div className={s.enter} key={i}>
 {card?<a className={s.product} href={'https://bluepeekreviews.com/products/bluepeek-'+products[i][2]}>
 <img src={'/bp-'+['card-blue','plaque-blue','stand-black'][i]+'.webp'} alt={products[i][0]}/>
 <span>{products[i][0]} · A${products[i][1]} <ArrowUpRight size={20}/></span></a>
 :ai?<div className={s.call}><div className={s.line}><Phone size={17}/>{actions[i]} <time>{calls[i][0]}</time></div>
 <div aria-hidden className={s.sound}>{Array.from({length:54},(_,j)=><i key={j} style={{height:(9+Math.abs(Math.sin(j*.35)*Math.cos(j*1.15))*90)+'%',animationDelay:-j*.13+'s'}}/>)}</div>
 <div className={s.caller}>{calls[i][1]}</div><div className={s.reply}>{calls[i][2]}</div></div>
 :review?<div className={s.phone}><div className={s.notch}/><div className={s.avatar}>{i===0?<Check/>:i===1?<MessageCircle/>:'G'}</div>
 <div>{messages[i][0]}</div><small>{i===0?'Today, 2.00 pm':'Today, 4.00 pm'}</small>
 <div className={s.sms}>{messages[i][1]}{i===1&&<span>Leave a Google review ↗</span>}</div>
 <div className={s.done}><Check size={15}/>{['Request scheduled','SMS delivered','Review form opened'][i]}</div></div>
 :<div className={s.browser}><div className={s.chrome}><i/><i/><i/></div>
 <div className={s.query}><Search size={18}/> logbook service Molendinar</div>
 <div className={s.result}><div className={s.line}><Icon size={20}/>{seo[i][2]}</div><strong>{seo[i][0]}</strong><div>{seo[i][1]}</div></div>
 <div className={s.bottom}><span>{['Search results','Local results','Customer action'][i]}</span><ChevronRight size={18}/></div></div>}
 </div></div>
 <div className={s.switch}>{labels.map((label,n)=><button type="button" key={label} aria-pressed={i===n} onClick={()=>select(n)}>{label}</button>)}</div>
 </section>
}
