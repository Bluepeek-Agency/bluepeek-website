'use client'
import { useState } from 'react'
import { Inbox, Phone, Star, ClipboardList, Search } from 'lucide-react'
import { track } from '../../lib/track'
import s from './portal.module.css'

const screens = [
  { name:'Leads', icon:Inbox, title:'Website enquiry', plan:'Starter', time:'7.42 am',
    label:'Sam R. · Logbook service', message:'“My HiLux is due for its 90,000 km service. Can I drop it off before work on Friday?”',
    action:'Check the diary', note:'Open the lead and call Sam to agree on a time. The form only records a preferred day.' },
  { name:'Phone', icon:Phone, title:'AI receptionist', plan:'Scale', time:'9.15 am',
    label:'Alex M. · Call summary', message:'Corolla makes a noise on cold starts. Alex can bring it in tomorrow. Call back after lunch.',
    action:'Return the call', note:'While you’re on the tools, the AI agent takes the details. You decide how long to allow for an inspection.' },
  { name:'Website', icon:ClipboardList, title:'Website changes', plan:'Starter', time:'11.30 am',
    label:'Before-hours drop-off', message:'Three drivers this week have asked about early drop-off. Add the process to the service page.',
    action:'Request in progress', note:'Edit supported details yourself or send the team a change request and follow its progress here.' },
  { name:'Reviews', icon:Star, title:'Google reviews', plan:'Growth', time:'4.10 pm',
    label:'After vehicle collection', message:'“Thanks for visiting Coast Auto. How was your service? We’d appreciate an honest Google review.”',
    action:'Review follow-up', note:'Agree when to send requests to customers after their jobs. Connect your profile to see the rating and review count.' },
  { name:'Search', icon:Search, title:'AI search visibility', plan:'Starter', time:'5.20 pm',
    label:'Sample Claude answer', message:'“Who does logbook servicing near Nerang?”',
    action:'Workshop absent from this answer', note:'The site lists its services. Review the wording and compare this answer with your Google search report.' },
]

export default function Tour() {
  const [tab,setTab] = useState(0)
  const screen = screens[tab]
  function select(i) {
    setTab(i)
    track('portal_demo_view', { screen: screens[i].name })
  }
  return <div className={s.stage} id="tour">
    <div className={s.phone}>
      <div className={s.brand}><b>BluePeek</b><span>Coast Auto · Demo</span></div>
      <div className={s.body} aria-live="polite" aria-atomic="true">
        <h2>{screen.title}</h2>
        <p>{screen.time} · {screen.plan} plan</p>
        <div className={s.metric}><b>{screen.label}</b><div>{screen.message}</div></div>
        <div className={s.row}><b>{screen.action}</b><p>{screen.note}</p></div>
      </div>
      <button type="button" className={s.next} onClick={()=>select((tab+1)%screens.length)}>
        {tab===screens.length-1 ? 'Start again' : 'Next · '+screens[tab+1].title} <span aria-hidden="true">→</span>
      </button>
      <div className={s.tabs} role="group" aria-label="Explore sample portal screens">
        {screens.map(({name,icon:Icon},i)=><button type="button" key={name} aria-pressed={tab===i} onClick={()=>select(i)}><Icon size={19} aria-hidden="true"/>{name}</button>)}
      </div>
    </div>
    <p>Workshop walkthrough · Fictional examples</p>
  </div>
}
