import ServicePreview from './ServicePreview'
import Explore from './Explore'
import s from './Explore.module.css'
import SiteHeader from '../site/SiteHeader'
import SiteFooter from '../site/SiteFooter'
import LeadForm from '../site/LeadForm'
import EnquireWidget from '../EnquireWidget'
import JsonLd from '../seo/JsonLd'
import {serviceSchema,faqSchema,breadcrumbSchema} from '../../lib/schema'

const shop='https://bluepeekreviews.com/products/bluepeek-'
const apple='https://apps.apple.com/au/app/bluepeek-reviews/id6807607070'
const flow='https://app.bluepeek.online/reviewflow'
const products=[['Review card','39','review-business-card','Keep it in your wallet for mobile jobs and handovers.'],['Wall plaque','49','wall-plaque','Mount it beside a service desk or waiting area.'],['Counter stand','59','stand','Place it beside the EFTPOS terminal at checkout.']]
export const guides={
 'seo-gold-coast':{
  nav:'Gold Coast SEO',metaTitle:'SEO Gold Coast | Local Search & Google Rankings',
  headline:'Get found on |Google.',
  metaDescription:'See how Gold Coast SEO works, from indexing service pages to improving Google Maps visibility. Get a free website audit from BluePeek.',
  lead:'See how a search for a logbook service in Molendinar can turn into a workshop booking. Explore the results, then check your own site.',
  price:'Gold Coast · Free website audit',cta:'Check my website',url:'/seo-audit',variant:'seo',
  caption:'Example search · Molendinar',demo:['logbook service Molendinar','Maps  /  Nearby workshops','The driver compares distance, opening hours and reviews.','Organic result  /  Logbook servicing','A service page explains what’s included and how to book.'],
  title:'From a search to a booked job',
  steps:[
  ['Make the page discoverable','We link your service page from the rest of the site, include it in the sitemap and check it in Google Search Console. Google needs to discover and index the page before it can appear in ordinary search results.'],
  ['Answer the search','For “logbook service Molendinar”, a useful page covers the vehicles you service, what the job includes, your workshop location and how to book. Photos and examples from real jobs help customers decide.'],
  ['Check the map results separately','Google Maps weighs relevance, distance and prominence. We check the profile category, address, hours and website link. A driver across town can see different results for the same search.'],
  ['Measure enquiries','We compare searches, impressions, clicks and average position in Search Console. Then we check tracked calls and forms. If impressions rise but clicks stay flat, we look at the page title and the results around it.']],
  faq:[['What does average position mean?','It averages the position of your highest result across impressions. A position of 8 doesn’t mean every customer sees you eighth. Device, query and location all matter.'],['How do I know what needs fixing?','Start with the free audit. If an important page is missing, we check indexing first. If it gets visits but few calls, we check the offer, mobile layout and booking path.'],['Can you guarantee first place?','No. Google decides which results to show. We track changes against your starting point and explain what we changed.']],
  links:[['See SEO and AI reports in BluePeek Portal','/client-portal#visibility'],['Local SEO across Australia','/local-seo'],['Google Business Profile management','/google-business-profile-management'],['See client work','/work']]},
 'google-reviews':{
  nav:'Google review automation',metaTitle:'Automated Google Review Requests by SMS & Email',
  headline:'A review request |after every job.',
  metaDescription:'Automate Google review requests by SMS or email with BluePeek ReviewFlow. Choose the trigger, message and timing. A$40 per month including SMS.',
  lead:'Send a personalised Google review link by SMS or email when a job is complete or an invoice is paid. You choose the timing.',
  price:'A$40/month · SMS included',cta:'Set up review automation',variant:'reviews',
  caption:'Example · ReviewFlow',demo:['Service completed','2.00 pm  /  Job marked complete','The workshop sends the job update to ReviewFlow.','4.00 pm  /  SMS sent','Hi Sam, thanks for bringing your car in today. How did we do? Share your experience on Google.'],
  title:'Set up your review requests',
  steps:[['Connect your Google listing','Choose the correct location and test its review link on a phone. A customer should land on the review form for the branch they visited.'],
  ['Pick a trigger','Add a customer individually, or connect compatible job or invoicing software. A completed job or paid invoice can start an automated request once the integration is configured.'],
  ['Write the request','Choose SMS or email, personalise the template and set a delay. Send the same invitation to eligible customers who have agreed to hear from you, whatever their experience.'],
  ['Check requests in the web app','Open ReviewFlow to see customers, requests and automations. Use Templates to update your message and Automations to change the timing for future jobs.']],
  faq:[['Which app do I use?','BluePeek Portal shows your connected Google rating and review count. ReviewFlow runs in your browser and manages requests. The free Bluepeek Reviews iPhone app reads and writes NFC tags. Your customers don’t need either app.'],['Do I need a card?','No. SMS and email work without a card. A card gives customers another way to leave feedback while they’re still with you.'],['Can I send only happy customers to Google?','No. Ask for honest feedback and give everyone the same Google review link.']],
  links:[['See review reporting in BluePeek Portal','/client-portal#workshop'],['Open ReviewFlow','https://app.bluepeek.online/reviewflow'],['Download Bluepeek Reviews for iPhone',apple]]},
 'google-review-cards':{
  nav:'NFC Google review cards',metaTitle:'Buy NFC Google Review Cards, Plaques & Stands Australia',
  headline:'Google reviews |in one tap.',
  metaDescription:'Buy BluePeek NFC Google review cards from A$39, wall plaques for A$49 and counter stands for A$59. Choose a product and order online in Australia.',
  lead:'Hold the card near a compatible phone. Your customer taps the notification, opens your Google listing and writes their own review.',
  price:'From A$39 · One-off purchase',cta:'Buy the review card',url:shop+'review-business-card',variant:'reviews',
  title:'From checkout to the first tap',
  steps:[['Choose the format','Select your colour and quantity in the BluePeek store. Give us your Google review link or business details at checkout so we can program the correct destination.'],
  ['Test the link','Hold the card near the top of an iPhone or the NFC reader on the back of a compatible Android phone. Open the notification and check the business name before handing it to staff.'],
  ['Ask at handover','Try “Would you like to leave us a Google review?” The customer controls the rating, text and whether to post. If their phone doesn’t support NFC, share your review link by message.']],
  faq:[['Does a card need the monthly plan?','No. The physical product is a one-off purchase. Automated SMS and email requests are a separate service.'],['Do customers need an app?','No BluePeek app is required. Google may ask them to sign in before posting.'],['Can I program a tag myself?','The free Bluepeek Reviews iPhone app can read tags and write a link to a compatible unlocked NFC tag.']],
  links:[['Download the iPhone NFC app',apple],['Browse the full store','https://bluepeekreviews.com/collections/all']]},
 'ai-phone-agents':{
  nav:'AI receptionist',metaTitle:'AI Receptionist Australia | After-Hours Calls & Bookings',
  headline:'An AI receptionist |for missed calls.',
  metaDescription:'BluePeek answers overflow and after-hours calls, takes messages and arranges follow-ups for Australian businesses. A$199/month with no setup fee.',
  lead:'Keep your number. When your team is busy or closed, your AI receptionist can answer questions, take messages and book appointments.',
  price:'A$199/month · $0 setup',cta:'Arrange a demo',variant:'ai',
  caption:'Example call · After hours',demo:['Tuesday, 7.42 pm','Caller','“Can I bring the ute in for a service tomorrow morning?”','AI receptionist','“I’m the workshop’s AI assistant. We’re closed now. Can I take your name and number so the team can confirm a time when they open?”'],
  title:'What happens when the phone rings?',
  steps:[['Set your call rules','We agree on your greeting, opening hours, services and escalation contacts. Configure forwarding with your carrier for busy or unanswered calls, or route calls after closing. Test each route before going live.'],
  ['Answer and qualify','The assistant introduces itself, asks what the caller needs and confirms their name and callback number. It uses approved answers for routine questions and passes unusual requests to your team.'],
  ['Check availability','With a connected Google Calendar and booking rules, the assistant can check a time and create a booking. Without confirmed availability, it records a preferred time for your team to confirm.'],
  ['Follow up after the call','Choose who receives the call summary by email and which bookings get an SMS confirmation. For an after-hours callback, the team gets the caller’s details, reason and preferred time for the next business day.']],
  faq:[['What does it cost?','A$199 per month on its own with no setup fee. The Scale website plan includes the AI receptionist. Portal clients can review call summaries in AI Agent. Tell us your expected call volume so we can confirm minute allowances, usage charges and any carrier forwarding costs before you switch on.'],['Can someone speak to a person?','Set a transfer number for staffed hours. When nobody is available, the assistant can take a message and request a callback.'],['What do I need to connect?','You need access to your phone forwarding settings. For bookings and notifications, connect your calendar and confirm the email addresses and SMS settings you want to use.']],
  links:[['Try the workshop phone demo','/client-portal#tour'],['Missed call recovery','/missed-call-recovery'],['Business automation','/ai-automation-australia']]}
}

for(const g of Object.values(guides)) g.h1=g.headline.replace('|','')
export default function ServiceGuide({slug}) {
 const g=guides[slug],path='/'+slug
 return <><SiteHeader/><main className={s.guide} data-service={slug} id="main-content">
 <div className={s.wrap}>
 <header className={s.hero}><div><a className={s.tag} href="/services">Services</a> / {g.nav}
 <h1>{g.headline.split('|')[0]}<em>{g.headline.split('|')[1]}</em></h1><p>{g.lead}</p><strong>{g.price}</strong>
 <div className={s.actions}><a className={s.button} href={g.url||'#start'}>{g.cta} →</a>
 {slug==='google-reviews'?<a href={flow}>Open ReviewFlow ↗</a>:<a href="#how">How it works ↓</a>}</div></div>
 <ServicePreview slug={slug} products={products}/></header>
 {!g.demo&&<section className={s.shop}><h2>Choose your review card or display</h2><p>Australian dollars, GST included. Choose colour and quantity in the store.</p><div className={s.tiles}>{products.map(([name,price,id,line],i)=><a key={id} href={shop+id}><img src={'/bp-'+['card-blue','plaque-blue','stand-black'][i]+'.webp'} loading="lazy" alt={name}/><strong>{name}</strong><p>{line}</p><b>Buy for A${price} ↗</b></a>)}</div></section>}
 <section className={s.split} id="how"><div className={s.sticky}><span className={s.tag}>How it works</span><h2>{g.title}</h2>{!g.demo&&<img src="/bp-hero-cafe.webp" loading="lazy" alt="BluePeek review display at a café counter"/>}</div><div>{g.steps.map(([title,line],i)=><article key={title}><small>0{i+1}</small><div><h3>{title}</h3><p>{line}</p></div></article>)}</div></section>
 <section className={s.bar}><h2>{slug==='google-reviews'?'Manage your requests':slug==='google-review-cards'?'Program your own tags':slug==='ai-phone-agents'?'What happens after a call?':'Beyond your website'}</h2>
 {['google-reviews','google-review-cards'].includes(slug)&&<p>Use ReviewFlow in your browser to manage requests. The free iPhone app lets you read and write NFC tags.</p>}{g.links.map(([label,url])=><a key={label} href={url}>{label} ↗</a>)}</section>
 <section className={s.split}><div><span className={s.tag}>FAQ</span><h2>Common questions</h2></div><div>{g.faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
 <section className={s.split} id="start"><div><span className={s.tag}>{g.nav}</span><h2>{g.url?.startsWith('https')?'Need help ordering?':g.cta}</h2><p>{g.price}</p></div><LeadForm variant={g.variant} source={path} submitLabel={g.variant==='seo'?'Request my audit':'Contact BluePeek'}/></section>
 </div><Explore except={slug}/></main><SiteFooter/><EnquireWidget/>
 <JsonLd data={serviceSchema({name:g.nav,description:g.metaDescription,path,serviceType:g.nav,area:slug==='seo-gold-coast'?'gold-coast':'australia'})}/>
 <JsonLd data={faqSchema(g.faq.map(([q,a])=>({q,a})))}/>
 <JsonLd data={breadcrumbSchema([{name:'Home',path:'/'},{name:'Services',path:'/services'},{name:g.nav,path}])}/></>
}

