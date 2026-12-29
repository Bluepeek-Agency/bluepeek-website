'use client'
import { useCallback, useState } from 'react'
import PlanDetails from './PlanDetails'
import EnquireFlow from './EnquireFlow'

/** The same two-step enquiry as the floating panel, sitting in the page. */
export default function EnquireInline() {
  const [service, setService] = useState(null)
  const [status, setStatus] = useState('idle')
  const onStatus = useCallback(value => setStatus(value), [])
  return (
    <div className="bp-enq-card">
      <p className="bp-enq-card-title">Start your project now</p>
      <p className="bp-enq-card-sub">{subhead(service, status)}</p>
      {!service && <details open style={{marginBottom:16,fontSize:14,lineHeight:1.5}}>
        <summary style={{cursor:'pointer',fontWeight:650}}>Compare monthly plans from A$199</summary>
        {[
          ['Starter','A$199','Custom website, advanced SEO, hosting, maintenance, 24/7 support, portal access and five website revisions per month through the portal.'],
          ['Growth','A$499','Everything in Starter plus Google and Meta Ads management, Google review requests and automated lead follow-ups.'],
          ['Scale','A$649','Everything in Growth plus an AI receptionist to answer calls and collect enquiries. Save A$49/month versus buying both separately.'],
        ].map(([plan,price,detail])=><div key={plan} style={{borderTop:'1px solid #8291a844',paddingBlock:12}}>
          <strong>{plan} · {price}/month</strong>
          <p style={{margin:'4px 0 8px'}}>{detail}</p>
          <PlanDetails name={plan} price={price} uk={false} onChoose={()=>setService(plan+" package")} />
          <button type="button" style={{color:'inherit',fontWeight:650,textDecoration:'underline',cursor:'pointer'}} onClick={()=>setService(plan+' package')}>Enquire about {plan}</button>
        </div>)}
        <p>No setup fee or minimum term. Month one is due at signup. Ad spend is separate. <a href="/terms" style={{textDecoration:'underline'}}>Service terms</a></p>
      </details>}
      <EnquireFlow variant="inline" service={service} onService={setService} onStatus={onStatus} />
    </div>
  )
}

function subhead(service, status) {
  if (status === 'sent') return 'One of us will call you personally.'
  if (service) return 'Two details and we\u2019ll call you back.'
  return 'Pick what you need and we\u2019ll come back to you within one business day.'
}
