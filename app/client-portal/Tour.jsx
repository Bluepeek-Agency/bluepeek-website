'use client'
import {useState} from 'react'
import {Home,Inbox,ClipboardList,Search} from 'lucide-react'
import s from './portal.module.css'

const screens = [
  {name:'Home', icon:Home, title:'Good morning.',sub:'Here’s how your website is doing.',rows:[['Website','Online'],['Change requests','1 in progress']]},
  {name:'Leads', icon:Inbox, title:'Leads',sub:'24 in the last 30 days',rows:[['Alex M.','Today','Could you quote on a full detail for my ute?'],['Sam R.','Yesterday','Do you have a spot on Friday morning?'],['Chris T.','Mon','Can you remove light scratches?']]},
  {name:'Requests',icon:ClipboardList,title:'Requests',sub:'Ask for a change. Track it to done.',rows:[['Add workshop photos','In progress','Use the new before and after photos on our gallery page.'],['Change Saturday hours','Done','Update opening hours to 8 am – 1 pm.']]},
  {name:'SEO',icon:Search,title:'Search readiness',sub:'How well your site is set up for Google.',rows:[['Page titles','Passed'],['Image descriptions','Review']]}
]
export default function Tour(){
  const [tab,setTab]=useState(0)
  const screen=screens[tab]
  return <div className={s.stage}>
    <div className={s.phone}>
      <div className={s.brand}><b>BluePeek</b><span>Coast Auto · Demo</span></div>
      <div aria-live="polite" className={s.body}>
        <h2>{screen.title}</h2><p>{screen.sub}</p>
        {tab===0&&<div className={s.metric}>Website leads · Last 30 days<strong>24</strong>
          <div className={s.bars} aria-hidden="true">{[2,4,3,5,4,6,5,9].map((v,i)=><i key={i} style={{height:v*6}}/>)}</div>
          <small>Weekly leads · Last 8 weeks</small></div>}
        {tab===3&&<div className={s.metric}>Search readiness<strong>86 / 100</strong><small>Review the highlighted checks with BluePeek.</small></div>}
        {screen.rows.map(([label,state,text])=><div className={s.row} key={label}>
          <div><b>{label}</b><span>{state}</span></div>{text&&<p>{text}</p>}</div>)}
      </div>
      <div className={s.tabs} role="group" aria-label="Explore sample portal screens">
        {screens.map(({name,icon:Icon},i)=><button type="button" key={name} aria-pressed={tab===i} onClick={()=>setTab(i)}><Icon size={19} aria-hidden="true"/>{name}</button>)}
      </div>
    </div>
    <p>Tap a tab to explore · Sample data</p>
  </div>
}