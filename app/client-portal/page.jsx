import SiteHeader from '../../components/site/SiteHeader'
import SiteFooter from '../../components/site/SiteFooter'
import Tour from './Tour'
import s from './portal.module.css'

const title = 'BluePeek Portal | Website leads, SEO and change requests'
const description = 'Explore the BluePeek Portal app. Follow up website leads, check search readiness and request changes. Included in the $199 monthly website and advanced SEO plan.'
export const metadata = {title,description,alternates:{canonical:'/client-portal'},openGraph:{title,description,url:'/client-portal'}}
const login = 'https://bluepeekdashboard.com.au/portal'
export default function ClientPortal(){
  return <>
    <SiteHeader/>
    <main className={s.page}>
      <div className={s.wrap}>
        <section className={s.hero}>
          <div>
            <p className={s.label}>BluePeek Portal</p>
            <h1>Your website,<br/>in your <em>pocket.</em></h1>
            <p className={s.intro}>See who’s enquired, check how your site is set up for Google and ask us for changes from your phone.</p>
            <div className={s.actions}>
              <a href="/free-quote">Get a website <span aria-hidden="true">↗</span></a>
              <a href={login}>Client sign in →</a>
            </div>
            <p className={s.note}>Included in your $199/month website plan. No extra app fee.</p>
          </div>
          <Tour/>
        </section>
        <section className={s.gallery} aria-labelledby="screens">
          <p className={s.label}>Inside the app</p>
          <h2 id="screens">From enquiry to follow-up</h2>
          <p>Browse the iPhone screens below. All names and figures are examples.</p>
          <div className={s.shots}>
            {['Dashboard with website enquiries and search readiness','Website enquiries in the Leads inbox','Website changes and request progress','Search readiness checks for Google','Lead details with call and message options'].map((label,i)=>
              <a key={label} href={'/portal-shots/'+(i+1)+'.webp'} aria-label={'Enlarge screenshot — '+label}>
                <img src={'/portal-shots/'+(i+1)+'.webp'} loading="lazy" alt={label} width={660} height={1434}/>
              </a>)}
          </div>
          <a className={s.download} href="https://apps.apple.com/au/app/bluepeek-portal/id6824723365">Download on the App Store ↗</a>
        </section>
        <section className={s.details}>
          <h2>What can I do in the app?</h2>
          <div>
            <details open><summary>What happens when someone asks for a quote?</summary><p>When a visitor sends an enquiry through a connected website form, open Leads to read their message and find the contact details they shared. You can follow up between jobs.</p></details>
            <details><summary>Can I change my website?</summary><p>Edit supported details in Website. For other changes, open Requests, describe what you need and attach photos. Check back there to see progress.</p></details>
            <details><summary>What does the search score mean?</summary><p>Search readiness checks how well your website is set up for Google. Open the report to review issues and ask us for help. The score doesn’t tell you where you rank for a keyword.</p></details>
            <details><summary>Can I check my advertising?</summary><p>Clients with connected advertising accounts can review campaign performance in Ads. Ad management and media spend are separate from the website plan.</p></details>
            <details><summary>How do I sign in?</summary><p><a href={login}>Open BluePeek Portal</a> on your phone or computer. Enter the email linked to your account and use the code sent to your inbox. If you need help, email <a href="mailto:info@bluepeek.com.au">info@bluepeek.com.au</a>.</p></details>
          </div>
        </section>
        <section className={s.plan}>
          <div><p className={s.label}>Website + advanced SEO</p><h2>$199/month · $0 setup</h2>
          <p>Includes hosting, maintenance and the BluePeek Portal app.</p></div>
          <a href="/free-quote">Talk to Jac &amp; Zach ↗</a>
        </section>
      </div>
    </main>
    <SiteFooter/>
  </>
}