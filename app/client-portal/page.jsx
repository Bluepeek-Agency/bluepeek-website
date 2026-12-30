import SiteHeader from '../../components/site/SiteHeader'
import SiteFooter from '../../components/site/SiteFooter'
import Tour from './Tour'
import s from './portal.module.css'

import JsonLd from '../../components/seo/JsonLd'
import { PLANS, starterPrice } from '../../lib/plans'
import { SITE } from '../../lib/site'

const title = 'BluePeek Portal | Website Leads, AI Calls & Google Reviews'
const description = 'Explore the BluePeek client portal for Australian small businesses. Track website leads, edit your site, check SEO and AI visibility, and compare optional services.'
const appStore = 'https://apps.apple.com/au/app/bluepeek-portal/id6824723365'
const app = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': SITE.url + '/client-portal#app',
  name: 'BluePeek Portal',
  url: SITE.url + '/client-portal',
  publisher: { '@id': SITE.url + '/#organization' },
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'iOS, Web',
  description,
  downloadUrl: appStore,
  screenshot: [1,2,3,4,5].map(n => SITE.url + '/portal-shots/' + n + '.webp'),
}
export const metadata = {title,description,alternates:{canonical:'/client-portal'},openGraph:{title,description,url:'/client-portal'}}
const login = 'https://bluepeekdashboard.com.au/portal'
export default function ClientPortal(){
  return <>
    <JsonLd data={app}/>
    <SiteHeader/>
    <main className={s.page}>
      <div className={s.wrap}>
        <section className={s.hero}>
          <div>
            <p className={s.label}>BluePeek Portal</p>
            <h1>Run your website<br/><em>between jobs.</em></h1>
            <p className={s.intro}>Track website leads, make changes and check search visibility from your phone. Try a day at a mechanic’s workshop, from the first booking request to an after-hours search.</p>
            <div className={s.actions}>
              <a href="#plans">Compare plans <span aria-hidden="true">↓</span></a>
              <a href={login}>Client sign in →</a>
            </div>
            <p className={s.note}>Portal included from {starterPrice}/month. Review requests and AI phone answering depend on your plan. <a href="#tour">Try the demo</a></p>
          </div>
          <Tour/>
        </section>
        <section className={s.guide} id="plans" aria-labelledby="which-plan">
          <p className={s.label}>Website and client portal plans</p>
          <h2 id="which-plan">Which website plan fits my business?</h2>
          <dl>
            {PLANS.map(plan => <div key={plan.name} className={s.line}>
              <dt>{plan.name}<small>A${plan.monthly}/month</small></dt>
              <dd>{plan.detail}</dd>
            </div>)}
          </dl>
          <p className={s.scope}>These are Bluepeek’s Australian website plans. Portal access carries no extra app fee. Ad spend is separate. We confirm any software connections, call limits and usage charges in your quote. <a href="/terms">Read the terms</a>.</p>
          <p className={s.scope}>Already have a website? We also offer a standalone <a href="/ai-phone-agents">AI receptionist for A$199/month</a> and <a href="/google-reviews">ReviewFlow for A$40/month</a>. You don’t pay twice for services included in your plan.</p>
        </section>
        <section className={s.guide} id="workshop" aria-labelledby="workflow">
          <p className={s.label}>Inside a mechanic’s workshop</p>
          <h2 id="workflow">What can a mechanic manage in one app?</h2>
          <dl>
            <div className={s.line}>
              <dt>Website enquiries<small>Leads · Starter</small></dt>
              <dd>A driver requests a Friday service on your <a href="/websites-for-mechanics#job-preview">mechanic website</a>. Read the message in Leads and use the supplied contact details to confirm the job. A request leaves the bay free until you agree on a time.</dd>
            </div>
            <div className={s.line}>
              <dt>Missed calls<small>AI Agent · Scale</small></dt>
              <dd>Forward calls you can’t take to the <a href="/ai-phone-agents">AI voice receptionist</a>. Review the caller’s details and summary in the portal. For a noise that needs investigation, call back before committing to a diagnosis, price or time. Live bookings depend on your calendar setup.</dd>
            </div>
            <div className={s.line}>
              <dt>Website edits<small>Website and Requests · Starter</small></dt>
              <dd>If callers keep asking about Saturday hours, edit them in Website where supported. For a larger change, send a photo of the workshop entrance with a request for drop-off instructions. Track the request through to completion.</dd>
            </div>
            <div className={s.line}>
              <dt>Google reviews<small>Review requests · Growth and Scale</small></dt>
              <dd>Connect your Google Business Profile to check your rating and review count in the portal. Ask us to set up <a href="/google-reviews">automated review requests</a> after collection for every customer who opted in. Use ReviewFlow in your browser to manage SMS and email templates and timing. Tap card setup and tap activity use the separate <a href="https://apps.apple.com/au/app/bluepeek-reviews/id6807607070">BluePeek Reviews app</a>.</dd>
            </div>
          </dl>
          <p className={s.scope}>Compare <a href="/industries/auto-trades#live-work">six live automotive websites</a> or see how the same process works for <a href="/website-design">other small businesses</a>.</p>
        </section>
        <section className={s.guide} id="visibility" aria-labelledby="search-checks">
          <p className={s.label}>Search reporting</p>
          <h2 id="search-checks">Can customers find you on Google and in AI answers?</h2>
          <dl>
            <div className={s.line}>
              <dt>Google search<small>SEO</small></dt>
              <dd>Check site issues and download available monthly SEO reports. For example, if drivers see your logbook service page but rarely click, check how the page title describes the service and suburb.</dd>
            </div>
            <div className={s.line}>
              <dt>Answer readiness<small>AEO and GEO</small></dt>
              <dd>Answer engine optimisation (AEO) and generative engine optimisation (GEO) help people and search tools understand your business. Technical checks cover service information, questions and answers, contact details and structured data. A high score cannot predict a recommendation.</dd>
            </div>
            <div className={s.line}>
              <dt>AI search visibility<small>Sampled answers</small></dt>
              <dd>Open AI search to see which questions were tested, whether Claude identified the business and whether its website appeared among the search sources. A source can appear without a recommendation. These samples cover Claude only. ChatGPT, Gemini and Perplexity need separate tests.</dd>
            </div>
          </dl>
        </section>
        <section className={s.gallery} aria-labelledby="screens">
          <p className={s.label}>Inside the app</p>
          <h2 id="screens">See the iPhone app</h2>
          <p>Browse the iPhone screens below. All names and figures are examples.</p>
          <div className={s.shots}>
            {['Dashboard with website enquiries and search readiness','Website enquiries in the Leads inbox','Website changes and request progress','Search readiness checks for Google','Lead details with call and message options'].map((label,i)=>
              <a key={label} href={'/portal-shots/'+(i+1)+'.webp'} aria-label={'Enlarge screenshot — '+label}>
                <img src={'/portal-shots/'+(i+1)+'.webp'} loading="lazy" alt={label} width={660} height={1434}/>
              </a>)}
          </div>
          <a className={s.download} href={appStore}>Download on the App Store ↗</a>
        </section>
        <section className={s.details}>
          <h2>Using your portal</h2>
          <div>
            <details open><summary>What happens when someone asks for a quote?</summary><p>When a visitor sends an enquiry through a connected website form, open Leads to read their message and find the contact details they shared. You can follow up between jobs.</p></details>
            <details><summary>Can I change my website?</summary><p>Edit supported details in Website. For other changes, open Requests, describe what you need and attach photos. Check back there to see progress.</p></details>
            <details><summary>What does the search score mean?</summary><p>Search readiness checks how well your website is set up for Google. Open the report to review issues and ask us for help. The score doesn’t tell you where you rank for a keyword.</p></details>
            <details><summary>Can I check my advertising?</summary><p>Clients with connected advertising accounts can review campaign performance in Ads. Ad management and media spend are separate from the website plan.</p></details>
            <details><summary>How do I sign in?</summary><p><a href={login}>Open BluePeek Portal</a> on your phone or computer. Enter the email linked to your account and use the code sent to your inbox. If you need help, email <a href="mailto:info@bluepeek.com.au">info@bluepeek.com.au</a>.</p></details>
          </div>
        </section>
        <section className={s.plan}>
          <div><p className={s.label}>Website + advanced SEO</p><h2>{starterPrice}/month · $0 setup</h2>
          <p>Includes hosting, maintenance and the BluePeek Portal app.</p></div>
          <a href="/free-quote">Talk to Jac &amp; Zach ↗</a>
        </section>
      </div>
    </main>
    <SiteFooter/>
  </>
}