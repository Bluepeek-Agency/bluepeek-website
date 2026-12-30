"use client";
import { useRef, useState } from "react";

const services = [
  [
    "Website design",
    "Build a clear path from a first visit to a call or quote.",
    "We map your services and locations, write the page copy, design for mobile and connect enquiry forms. You review the site before it goes live.",
    "We check the enquiry path and apply approved edits through the portal.",
    "website"
  ],
  [
    "Advanced SEO",
    "Help people find the services you want to sell.",
    "We research local searches, review page structure, write titles and descriptions and check that search engines can index the site.",
    "We review search visibility, improve relevant pages and fix indexing issues. Rankings depend on competition and are never guaranteed.",
    "seo"
  ],
  [
    "Hosting",
    "Keep your site available on your domain.",
    "We connect the domain, configure HTTPS and publish the approved site.",
    "We manage the hosting environment, deployments and certificate renewals. Ask us to confirm domain registration costs in your quote.",
    "hosting"
  ],
  [
    "Maintenance",
    "Keep the website functioning as things change.",
    "We check mobile layouts, navigation and contact forms before launch.",
    "We investigate faults, maintain integrations within scope and test updates. New functionality is quoted before work starts.",
    "maintenance"
  ],
  [
    "24/7 support",
    "Report a problem whenever it happens.",
    "We give your team a support channel and show you how to log issues.",
    "Submit requests at any hour. Include the affected page and a screenshot. Resolution time depends on the issue.",
    "support"
  ],
  [
    "BluePeek Portal",
    "Keep enquiries and website changes together.",
    "We set up your account and show you where to see enquiries and submit changes.",
    "Track your enquiries and follow the progress of service requests without chasing separate message threads.",
    "portal"
  ],
  [
    "Five monthly revisions",
    "Keep services, opening hours and photos up to date.",
    "We show you how to submit the page, new wording or image and desired change through the portal.",
    "Five website revision requests are included each month. We confirm scope and any extra fee before larger changes or extra requests.",
    "revisions"
  ],
  [
    "Google Ads management",
    "Reach people actively searching for your trade.",
    "We map service areas and search terms, write ads, set budgets with you and configure conversion tracking for calls and forms.",
    "We review search terms, exclude irrelevant searches, adjust bids and budgets and compare cost per enquiry. Google charges your approved media budget separately.",
    "google"
  ],
  [
    "Meta Ads management",
    "Show your offer to potential customers on Facebook and Instagram.",
    "We agree the audience, offer and budget, prepare campaign copy and supplied creative, and connect the enquiry form and tracking.",
    "We compare ads by lead cost and quality, test variations and move spend towards better performers within the approved budget. Media spend and separate shoots are extra.",
    "meta"
  ],
  [
    "Google review automation",
    "Make it easier for customers to share genuine feedback.",
    "We link the correct Google Business Profile, agree when a job counts as complete and configure the request and review link.",
    "We check request delivery, manage opt-outs and refine timing. Customers choose whether to review and what to say.",
    "reviews"
  ],
  [
    "Lead follow-up automation",
    "Follow up consistently when enquiries arrive.",
    "We map enquiry sources, agree message wording and timing, and set rules for replies, bookings and opt-outs.",
    "We monitor delivery and update the sequence when your offer or availability changes. We confirm any messaging charges in your quote.",
    "follow"
  ],
  [
    "AI receptionist",
    "Capture calls when your team is busy.",
    "We agree the greeting, services, hours, questions and handover rules. We connect the number and test common calls together.",
    "We refine answers and routing as your business changes. Calendar bookings depend on your connected system. Your quote confirms any call limits and usage charges.",
    "ai"
  ]
];
const rates = {"uk":{"google":99,"meta":99,"both":149,"reviews":49,"follow":49,"ai":99},"au":{"google":199,"meta":199,"both":299,"reviews":99,"follow":99,"ai":199}};
export default function PlanDetails({name,price,uk,onChoose}) {
  const ref=useRef(null);
  const [active,setActive]=useState(-1);
  const monthly=uk?'£':'A$';
  const limit=name==='Starter'?7:name==='Growth'?11:12;
  const standalone = (key) => {
    const amount = (uk?rates.uk:rates.au)[key];
    return amount ? monthly+amount+'/mo' : 'By quote';
  };
  return <>
    <button type="button" aria-haspopup="dialog" aria-label={'View '+name+' service breakdown'} onClick={()=>{setActive(-1);ref.current?.showModal()}}
      style={{cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'space-between',width:'100%',margin:'16px 0 10px',padding:'12px 14px',border:'1px solid #699bf38a',borderRadius:10,background:'#4789ff15',color:'inherit',fontWeight:650,fontSize:14}}>
      <span>Explore {name}</span><span aria-hidden="true">↗</span>
    </button>
    <dialog ref={ref} className="bp-plan-detail" aria-label={name+' package'} onClick={e=>{if(e.target===e.currentTarget)ref.current?.close()}}
      style={{position:'fixed',inset:0,margin:'auto',width:'min(620px,94vw)',maxHeight:'88dvh',padding:0,border:0,borderRadius:20,background:'#fff',color:'#112a49',boxShadow:'0 30px 90px #06152c55',overflowY:'auto',overscrollBehavior:'contain',textAlign:'left',fontFamily:'inherit',fontSize:15,lineHeight:1.5}}>
      <style>{'.bp-plan-detail::backdrop{background:#061633a8;backdrop-filter:blur(4px)} .bp-plan-detail button:focus-visible{outline:3px solid #60a5fa;outline-offset:-3px}.bp-plan-detail button:hover{filter:brightness(.93)}'}</style>
      <div>
        <div style={{background:'#0d2851',color:'white',padding:'20px 22px',position:'sticky',top:0,zIndex:1}}>
          <button type="button" aria-label="Close breakdown" onClick={()=>ref.current?.close()} style={{float:'right',border:0,borderRadius:30,width:36,height:36,background:'#ffffff25',color:'white',cursor:'pointer',fontSize:23}}>×</button>
          <div style={{fontSize:23,fontWeight:700}}>{name} · {price}<span style={{fontSize:14,fontWeight:450}}>/month</span></div>
          {name==='Scale' && Number(price.replace(/[^0-9.]/g,''))===(uk?319:649) && (
            <p style={{marginTop:8,fontSize:15,fontWeight:600}}>Save {uk?'£29':'A$49'} a month compared with buying Growth and the AI receptionist separately ({uk?'£348':'A$698'}/month).</p>
          )}
          <div style={{color:'#cce1ff',fontSize:13,marginTop:4}}>No setup fee · First month due at signup · Cancel anytime</div>
        </div>
        <div style={{padding:'18px 20px'}}>
          <p style={{fontSize:14,margin:'0 0 14px',color:'#415576'}}>All {limit} items below are included. Tap a service to see how we set it up and manage it. Prices on the right are standalone monthly rates.</p>
          {services.slice(0,limit).map(([title,why,start,ongoing,key],i)=>(
            <div key={key} style={{borderTop:'1px solid #dde4ef'}}>
              <button type="button" aria-expanded={active===i} onClick={()=>setActive(active===i?-1:i)} style={{display:'grid',alignItems:'center',gridTemplateColumns:'1fr auto 18px',gap:10,width:'100%',padding:'14px 0',textAlign:'left',background:'white',border:0,cursor:'pointer',color:'#112a49',fontSize:15,fontWeight:620}}>
                <span>{title}</span><span style={{fontSize:13,color:'#2255ab',fontWeight:550}}>{standalone(key)}</span><span aria-hidden="true" style={{fontSize:19}}>{active===i?'−':'+'}</span>
              </button>
              {active===i && <div style={{padding:16,background:'#f0f5fc',borderRadius:12,marginBottom:14,color:'#263e60',fontSize:14}}>
                <strong>{why}</strong>
                <div style={{marginTop:12,fontWeight:700}}>Setup</div>{start}
                <div style={{marginTop:12,fontWeight:700}}>Ongoing service</div>{ongoing}
                {(key==='google'||key==='meta') && <div style={{marginTop:12}}>Both platforms together · {standalone('both')}. Media spend is separate.</div>}
                {standalone(key)==='By quote' && <div style={{marginTop:12}}>Included in {name}. Ask for a separate quote if you only need this service.</div>}
              </div>}
            </div>
          ))}
          <p style={{fontSize:13,color:'#415576',margin:'12px 0'}}>Setup is included at the listed rates. Advertising spend is separate from management fees. Ask us about any usage charges before signing up.</p>
          {onChoose && <button type="button" onClick={()=>{ref.current?.close();onChoose()}} style={{width:'100%',padding:14,color:'white',background:'#1456cb',fontWeight:650,borderRadius:12,cursor:'pointer'}}>Enquire about {name}</button>}
        </div>
      </div>
    </dialog>
  </>;
}
