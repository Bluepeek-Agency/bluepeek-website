import s from './Explore.module.css'
import { Search, MessageCircle, PhoneCall, Nfc, ArrowUpRight } from 'lucide-react'
const items = [
  ['seo-gold-coast','Local SEO','See how your pages rank on Google and which searches lead to calls.','Free SEO audit',Search],
  ['google-reviews','Google review automation','Send a review request after a job or a paid invoice.','A$40/month · SMS included',MessageCircle],
  ['google-review-cards','NFC review cards','Put your Google review link on the counter or in your wallet.','Shop from A$39',Nfc],
  ['ai-phone-agents','AI receptionist','Answer missed calls, handle after-hours enquiries and arrange follow-ups.','A$199/month · $0 setup',PhoneCall]
]
export default function Explore({except}) {
 return <section className={s.explore} aria-label="Explore BluePeek services">
 <div className={s.wrap}><span className={s.tag}>BluePeek services</span>
 <h2>{except?'Related services':'What would you like to improve?'}</h2>
 <div className={s.tiles}>{items.filter(([key])=>key!==except).map(([key,title,copy,price,Icon])=>
 <a href={'/'+key} key={key}><Icon size={30} strokeWidth={1.6}/><strong>{title}</strong><p>{copy}</p><b>{price}<ArrowUpRight size={19}/></b></a>)}</div></div></section>
}
