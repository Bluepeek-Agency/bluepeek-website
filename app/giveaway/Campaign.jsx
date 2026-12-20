"use client"
import {useState,useEffect} from 'react'

export default function Campaign({enabled,terms,video}){
 const [code,setCode]=useState("")
 const [invite,mode]=useState(false)
 const [notice,say]=useState("")
 const [busy,wait]=useState(false)
 const [done,finish]=useState(false)
 const [closed,close]=useState(false)
 useEffect(()=>{
  const p=new URLSearchParams(location.search)
  const ref=p.get("ref")||""
  if(/^[a-z0-9_-]{6,32}$/i.test(ref))setCode(ref)
  mode(p.has("invite"))
  function tick(){close(Date.now()>=Date.parse("2027-01-01T00:00:00+10:00"))}
  tick();const timer=setInterval(tick,1000);return ()=>clearInterval(timer)
 },[])
 const link="https://www.bluepeek.com.au/giveaway?invite=1&ref="+encodeURIComponent(code)
 const message="I use BluePeek for my business. If you're looking for a website, my link gives you the first month free with no setup fee, then $199/month. I get a giveaway entry if you join. "+link
 async function submit(e){
  e.preventDefault()
  if(!enabled||closed||busy)return
  wait(true);say("")
  try{
   const data=new FormData(e.currentTarget)
   const r=await fetch("/api/giveaway",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({business:data.get("business"),email:data.get("email"),consent:data.has("consent"),code})})
   const result=await r.json()
   if(!r.ok||!result.ok) say(result.error||"Try again later.")
   else finish(true)
  }catch{say("Connection interrupted. Please try again.")}finally{wait(false)}
 }
 return <main className="draw27">
 <style>{`
 .draw27{background:#eff4ff;color:#0b2043;min-height:100vh;font:17px/1.5 var(--font-body,Arial),sans-serif;padding:0 5vw 60px}
 .draw27 *{box-sizing:border-box}.draw27>div{max-width:1140px;margin:auto}
 .draw27 nav,.draw27 header,.draw27 section,.draw27 article{display:flex;gap:20px;justify-content:space-between}
 .draw27 nav{align-items:center;padding:25px 0}.draw27 nav a{font-size:26px;letter-spacing:-1.6px;font-weight:900;color:#1145dc;text-decoration:none}
 .draw27 small{font:700 12px/1.6 monospace;letter-spacing:1.3px;text-transform:uppercase}
 .draw27 header{background:radial-gradient(ellipse at 95% 0%,#438bff,transparent 60%),#103edb;border-radius:32px;color:white;padding:clamp(24px,5vw,70px);align-items:center;overflow:hidden}
 .draw27 h1{font-size:clamp(43px,6.2vw,88px);line-height:.98;letter-spacing:-.065em;font-weight:800;margin:24px 0;color:inherit}
 .draw27 h2{font-size:clamp(24px,2.3vw,35px);line-height:1.1;font-weight:750;letter-spacing:-.045em;margin:14px 0}
 .draw27 p{margin:12px 0;max-width:56ch}.draw27 video{width:min(34%,290px);border-radius:20px}
 .draw27 aside{width:31%;flex-shrink:0;transform:rotate(7deg);background:#c8ff80;color:#082b77;border-radius:16px;padding:26px;text-align:center}
 .draw27 aside b{display:block;font-size:clamp(44px,6vw,90px);letter-spacing:-.08em;line-height:1;border-top:2px dashed #082b77;border-bottom:2px dashed #082b77;padding:24px 0;margin:16px 0}
 .draw27 section{margin:20px 0}.draw27 article,.draw27 .box{background:white;padding:28px;border-radius:24px;flex:1}
 .draw27 article{flex-direction:column;gap:0}.draw27 article small,.draw27 .box small{color:#1045d9}
 .draw27 button,.draw27 .btn{display:inline-block;border:none;border-radius:40px;padding:15px 23px;margin:12px 10px 0 0;background:#123ed5;color:white;font:700 16px Arial;cursor:pointer;text-decoration:none}
 .draw27 header .btn{color:#092773;background:#c8ff80}.draw27 a{text-decoration:underline}
 .draw27 label{display:block;margin:16px 0}.draw27 input:not([type=checkbox]){display:block;border:1px solid #869bcc;border-radius:10px;padding:12px;width:100%;max-width:510px;color:#112344;background:white;font-size:16px}
 .draw27 footer{padding:24px 0;font-size:14px}.draw27 .box{margin-top:20px}
 @media(max-width:740px){.draw27 section,.draw27 header{flex-direction:column}.draw27 aside{display:none}.draw27 video{width:100%}.draw27 nav small{max-width:155px;text-align:right}.draw27 .box{padding:21px}}
 `}</style>
 <div><nav><a href="/">BluePeek</a><small>Client giveaway / 2027</small></nav>
 <header><div><small>Gold Coast · Draw 01 Jan 2027</small>
 <h1>{invite?<>Your first month<br/>is on us.</>:<>Your website.<br/>Free for a year.</>}</h1>
 <p>{invite?"Get a custom website, advanced SEO, hosting, maintenance and the BluePeek Portal app. $0 setup, then $199 a month after your free first month.":"Know a business owner who needs a website? Give them their first month free with $0 setup. Every new business that joins through you earns you one entry."}</p>
 <a href="#enter" className="btn">{closed?"Entries closed":invite?"Get in touch →":"Share my invite →"}</a></div>
 {video?<video src={video} controls playsInline preload="metadata" aria-label="Jac and Zach explain the giveaway"/>:<aside><small>BluePeek • 2027</small><b>{invite?"$0":"01 JAN"}</b><small>{invite?"Setup fee":"New Year’s Draw"}</small></aside>}</header>
 {!invite&&<section>{[["12 months","Website + advanced SEO","We cover your website plan for a year, including hosting, maintenance and the Portal app."],["12 months","AI receptionist","Give callers a way to leave details and request a booking, even after hours."],["90 days","Google or Meta Ads","Pick one platform. We set up and manage your campaign. You pay the ad spend."]].map(([duration,title,desc],i)=><article key={title}><small>0{i+1} / {duration}</small><h2>{title}</h2><p>{desc}</p></article>)}</section>}
 <div id="enter" className="box"><small>Closes 31 Dec 2026 · 11:59 pm AEST</small>
 <h2>{closed?"Entries have closed":invite?"Let’s talk about your website":"One new business, one entry"}</h2>
 <p>New businesses must complete onboarding and agree to the $199 monthly website plan before closing. The first month is free with $0 setup. The referring client gets a draw entry only. Three different clients win.</p>
 {!closed&&(!enabled?<p><b>Preview only. Entries are not open.</b></p>:!code?<p>Open the personal giveaway link BluePeek sent you or email <a href="mailto:info@bluepeek.com.au">info@bluepeek.com.au</a> for help.</p>:invite?done?<p role="status">Thanks! We’ll check your details and follow up by email. This enquiry hasn’t started a subscription.</p>:<form onSubmit={submit}>
 <label>Business name<input name="business" autoComplete="organization" maxLength={100} required/></label>
 <label>Work email<input type="email" name="email" autoComplete="email" maxLength={254} required/></label>
 <label><input type="checkbox" name="consent" required/> I agree to BluePeek contacting me about this enquiry and accept the <a href={terms}>promotion terms</a>.</label>
 <button disabled={busy}>{busy?"Sending…":"Request an email →"}</button></form>:<>
 <p>Send this link to a business owner who’s happy to hear from you. They fill in their own details.</p>
 <label>Your invitation link<input readOnly value={link} onFocus={e=>e.target.select()}/></label>
 <button onClick={async()=>{try{await navigator.clipboard.writeText(link);say("Link copied.")}catch{say("Select and copy the link above.")}}}>Copy link</button>
 <a className="btn" href={"https://wa.me/?text="+encodeURIComponent(message)}>Share on WhatsApp ↗</a></>)}
 <p role="status">{notice}</p></div>
 <footer>{terms&&<a href={terms}>Promotion terms</a>} · <a href="/privacy">Privacy</a> · <a href="mailto:info@bluepeek.com.au">Contact BluePeek</a></footer></div></main>
}