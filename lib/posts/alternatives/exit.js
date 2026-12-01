// "How to leave X and keep your domain" guides. Same rules as ./make.js: every
// term is quoted from the provider's own terms or help centre, with the source.
// Not legal advice; readers are told to check their own order form.
import { CHECKED_ON } from './make'

const DATE = '2026-12-01'
const AUDA_CODE = 'https://www.auda.org.au/au-domain-names/domain-name-help/transfer-name-different-registrant'
const AUDA_PW = 'https://www.auda.org.au/au-domain-names/domain-name-help/domain-passwords-aka-authorisation-codes'

const AU_DOMAIN_SECTION = {
  h2: 'Moving a .com.au domain: the basics',
  bullets: [
    '**You need the domain’s authorisation code** (sometimes called the domain password). auDA says it is sent to the registrant contact email listed in the .au registry, and it is different from your account login.',
    '**If you cannot get it,** auDA runs a password recovery tool that sends it to the registrant contact email. Make sure that email is one you still check.',
    '**Moving registrar is free under the .au rules.** auDA says there is no fee to transfer a .au licence between registrars. Changing the owner of a domain is a different process, and providers may charge for that.',
    '**Keep your email working.** If your email runs on your domain, copy the MX and other DNS records before you change anything, then re-add them at the new host.',
  ],
}

function exitPost(d) {
  return {
    slug: d.slug,
    kind: 'alternative',
    group: 'exit',
    competitor: d.name,
    blurb: d.blurb,
    title: d.title,
    metaTitle: d.metaTitle,
    description: d.description,
    targetQuery: `cancel ${d.name.toLowerCase()} website`,
    primaryService: 'website-design-australia',
    date: DATE,
    updated: DATE,
    readTime: '6 min read',
    intro: `**Short answer:** ${d.answer} This guide is published by Bluepeek, a website provider, and is not legal advice. Always check your own order form and the terms you signed.`,
    sections: [
      { h2: 'Before you cancel anything', steps: d.before },
      { h2: `What ${d.name}’s terms say`, bullets: d.terms, after: [`Quoted from ${d.name}’s published terms and help pages, checked on ${CHECKED_ON}. Terms change, and your own order form may differ.`] },
      { h2: 'Step by step', steps: d.steps },
      ...(d.au === false ? [] : [AU_DOMAIN_SECTION]),
      {
        h2: 'Want someone to handle the move?',
        paragraphs: [
          `Switching to Bluepeek, we do the technical side: we rebuild your site, point your domain, redirect your old page addresses so rankings you have earned carry across, keep your email records intact, and update your Google Business Profile link. It is $149 a month, GST included, with the build and full monthly SEO, no build fee, no lock-in contract, and the first month free.`,
          `Read our [${d.name} comparison](/blog/${d.compareSlug}), see [every provider we have compared](/blog/website-provider-alternatives-australia), or [start your switch](/#contact).`,
        ],
      },
    ],
    faqs: [...d.faqs, {
      q: `Will I lose my Google rankings if I leave ${d.name}?`,
      a: 'Not if the move is done carefully. Keep the same domain, rebuild the pages that rank, and set up 301 redirects from every old page address to its new one. Rankings can move for a few weeks while Google re-crawls.',
    }],
    sources: [...d.sources, AUDA_CODE, AUDA_PW],
  }
}

const localsearch = exitPost({
  slug: 'how-to-leave-localsearch',
  name: 'Localsearch',
  compareSlug: 'localsearch-website-alternative',
  title: 'How to Leave Localsearch and Keep Your Domain (2026 Guide)',
  metaTitle: 'How to Cancel a Localsearch Website & Keep Your Domain',
  blurb: 'Minimum terms, the 10-day content window and your domain, from its terms.',
  description:
    'How to cancel a Localsearch website subscription and keep your domain: the minimum terms, notice periods, the 10-day window to ask for your content, and what you can take.',
  answer:
    'Check your minimum term first: Localsearch’s terms set 12 months for website subscriptions and 24 months for domain names. Give 30 days’ written notice, ask in writing for your materials within 10 days of termination, and get your domain’s authorisation code before you go. Its terms say its HTML5 websites cannot be exported, so plan to rebuild the site.',
  before: [
    { title: 'Find your order form', text: 'Your minimum terms and start dates are on it. The terms below are the defaults.' },
    { title: 'Check who the registrant of your domain is', text: 'Look up your domain and confirm the registrant is your business, with an email you can access.' },
    { title: 'Save your content', text: 'Copy your page text, photos and reviews. Localsearch’s terms say its HTML5 sites cannot be exported, so you will rebuild from your own copies.' },
    { title: 'Line up the new site first', text: 'Have the new site ready before the old one goes down, so there is no gap.' },
  ],
  terms: [
    '**Website minimum term.** Module 1, clause 3.10(a): “Website Subscription Services have a minimum term of 12 months from the Subscription Start Date”.',
    '**Domain minimum term.** Module 1, clause 1.7(a): “Domain Name Services have a minimum term of 24 months”. Clause 1.3(b): to stop a renewal you must give “written notice at least 30 days prior to when the next domain name renewal fee falls due.”',
    '**After the minimum.** Subscription Agreement, clause 5(c): services continue month by month “until you provide us with a minimum 30 days written notice of cancellation”.',
    '**Ending early.** Clause 19(c): early termination is at Localsearch’s “sole discretion”, and “you will be liable to pay all fees owing for the remaining term”.',
    '**Your content.** Clause 20(c): Localsearch “may delete or destroy all Your Materials if a written request to return Your Materials is not received within ten (10) days following termination”. Clause 20(b) says a copy is returned within 30 days of the request, once fees are paid, and you pay reasonable fees for it.',
    '**The website itself.** Module 1, clause 3.9(b): “HTLM5 platform websites cannot be exported or hosted elsewhere” (their spelling). Clause 6 says Localsearch retains the rights in its website platforms.',
    '**The registrar.** Module 1, clause 1.4(a): Localsearch is “an authorised reseller of Melbourne IT’s domain name registration services”, not an accredited registrar.',
  ],
  steps: [
    { title: 'Ask for your domain’s authorisation code', text: 'Request it from Localsearch in writing, or use auDA’s password recovery tool if the registrant email is yours.' },
    { title: 'Give written notice', text: 'At least 30 days, after any minimum term. For the domain, at least 30 days before its next renewal fee.' },
    { title: 'Request your materials in writing straight away', text: 'Clause 20(c) gives a 10-day window after termination. Ask before you cancel, and keep a copy of your request.' },
    { title: 'Transfer the domain and point it at the new site', text: 'Give the authorisation code to your new registrar, then point the domain at your new site and re-add your email records.' },
    { title: 'Redirect old page addresses', text: 'Map each old URL to its new page with a 301 redirect, and update your Google Business Profile website link.' },
  ],
  faqs: [
    { q: 'Can I take my Localsearch website with me?', a: 'Its Module 1 terms say HTML5 platform websites “cannot be exported or hosted elsewhere”. Sites listed as WordPress on the order form are built on WordPress. Plan to rebuild from your own copies of your content.' },
    { q: 'How much notice do I need to give Localsearch?', a: 'At least 30 days’ written notice after the minimum term (Subscription Agreement, clause 5(c)). Domain names have a 24-month minimum and need 30 days’ notice before the next renewal fee (Module 1, clauses 1.7 and 1.3(b)).' },
  ],
  sources: [
    'https://www.localsearch.com.au/public/module-1-digital-marketing-services.pdf',
    'https://www.localsearch.com.au/public/subscription-agreement.pdf',
  ],
})

const yellow = exitPost({
  slug: 'how-to-cancel-yellow-pages-website',
  name: 'Yellow',
  compareSlug: 'yellow-pages-website-alternative',
  title: 'How to Cancel a Yellow Pages Website and Keep Your Domain',
  metaTitle: 'Cancel a Yellow Pages (Thryv) Website & Keep Your Domain',
  blurb: 'Minimum period, cancellation fee, back-ups and domain transfer, from its terms.',
  description:
    'How to cancel a Yellow Pages (Thryv) website and keep your domain: the minimum period, cancellation fee, back-ups you must keep, and the domain transfer admin fee.',
  answer:
    'Thryv says you can cancel by writing, email or phone, actioned within 14 days. Cancelling inside the minimum period costs the rest of the minimum period’s price plus GST. Back up your content first, because its terms say back-ups are your job, and ask for your domain to be transferred, which may carry an admin fee.',
  before: [
    { title: 'Check your minimum period', text: 'The Yellow Websites product page says 12 months; Thryv’s April 2025 customer terms say 6 months unless your order says otherwise. Your order form decides.' },
    { title: 'Back up everything', text: 'Thryv’s terms say keeping backups of your content is your responsibility. Copy your text, photos and any reviews before you cancel.' },
    { title: 'Check whether you have a domain or a subdomain', text: 'Thryv says it won’t transfer subdomains. If your site lives on a subdomain, you will need a new domain.' },
  ],
  terms: [
    '**Cancelling.** “You can cancel at any time. Just let us know by writing, email or phone and we’ll action it within 14 days.” (Customer Terms, April 2025, section 1, Key Product Features.)',
    '**Cancellation fee.** “If you cancel within the Minimum Period, the cancellation fee is the total remaining price of the Contract for the Minimum Period, plus GST. Set up fees are non-refundable.”',
    '**Domain.** “At the end of your Contract, we won’t transfer any website subdomains to you but may transfer a website domain to you.” And: “If you cancel your Website and request transfer of your domain, you may be required to pay an admin fee.” (Section 14.)',
    '**Back-ups.** “You are responsible for making and keeping backups of your content; make sure you do this regularly as this is not part of the Product features.” (Section 14.)',
    '**Content after you leave.** Thryv “may retain, delete or continue to display any Content relating to it (even if you cancel your paid Product).” (Section 2.)',
  ],
  steps: [
    { title: 'Request the domain transfer when you cancel', text: 'Ask in writing for the domain to be transferred to you, and ask what admin fee applies.' },
    { title: 'Get the authorisation code', text: 'You need it to move a .com.au to a new registrar.' },
    { title: 'Point the domain at your new site', text: 'Then re-add your email records so mail keeps flowing.' },
    { title: 'Redirect old pages and update Google', text: 'Set 301 redirects from old addresses and update your Google Business Profile website link.' },
  ],
  faqs: [
    { q: 'What does it cost to cancel a Yellow Pages website early?', a: 'Thryv’s terms say the cancellation fee inside the minimum period is the total remaining price for that period, plus GST, and set-up fees are non-refundable.' },
  ],
  sources: ['https://corporate.thryv.com.au/pdfs/Thryv-Australia-Customer-Terms-Apr-2025.pdf', 'https://www.yellow.com.au/product/yellow-websites/'],
})

const wix = exitPost({
  slug: 'how-to-move-from-wix',
  name: 'Wix',
  compareSlug: 'wix-alternative',
  title: 'How to Move Your Website Off Wix and Keep Your Domain',
  metaTitle: 'How to Move From Wix and Keep Your Domain (2026)',
  blurb: 'Why the site can’t come with you, the 60-day lock, and .com.au specifics.',
  description:
    'How to move from Wix to a new website and keep your domain: why Wix sites cannot be exported, the 60-day transfer lock, .com.au specifics and cancelling your plan.',
  answer:
    'A Wix site cannot be moved off Wix, so you rebuild it elsewhere. Your domain can come with you: unlock it, get the transfer code and move it, or keep it at Wix and point it to the new site. Wix’s 60-day lock applies after registering, transferring or changing contact details. Cancel the Premium plan last.',
  before: [
    { title: 'Copy your content', text: 'Wix says its architecture “does not support external hosting”, so save your text, images and blog posts for the rebuild.' },
    { title: 'Check for a 60-day lock', text: 'Wix says a domain can’t be transferred within 60 days of registering it, transferring it, or changing the registrant contact details. Don’t change contact details just before you move.' },
    { title: 'Copy your DNS records', text: 'Especially MX records if your email uses the domain.' },
  ],
  terms: [
    '**The site.** “The SaaS architecture does not support external hosting.”',
    '**Transfers.** “Your domain must be unlocked before you begin the transfer.” And: “A domain transfer usually takes up to 7 days to complete.”',
    '**The 60-day lock.** It is “not possible to transfer a domain within 60 days of” registering, changing registrant contact details or transferring between providers, and this “cannot be changed by Wix.”',
    '**Pointing instead of transferring.** You can keep the domain at Wix and connect it to an external site; Wix says to “delete any old A records after adding your new ones.”',
    '**.com.au.** Wix says transferring a .com.au from another host into Wix “is not currently possible”. It does not publish a separate process for moving a .com.au out.',
    '**Cancelling.** After cancelling a Premium plan, “your site address reverts to the free Wix URL”. Domains, email and apps are cancelled separately. New Premium plans have a 14-day money-back guarantee; domain purchases do not.',
  ],
  steps: [
    { title: 'Build the new site first', text: 'On its own address, ready to go live.' },
    { title: 'Point or transfer the domain', text: 'Point it from Wix to the new site, or unlock it, get the transfer code and move it to a new registrar.' },
    { title: 'Re-add email records', text: 'So your business email keeps working.' },
    { title: 'Set redirects', text: 'Wix blog posts sit under /post/ and products under /product-page/, so map each old address to its new page with a 301 redirect.' },
    { title: 'Cancel the Wix plan last', text: 'Only once the new site is live and the domain is pointing at it.' },
  ],
  faqs: [
    { q: 'Can I export my Wix website?', a: 'No. Wix says its SaaS architecture does not support external hosting, so the site has to be rebuilt. Your domain and your content can come with you.' },
  ],
  sources: [
    'https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere',
    'https://support.wix.com/en/article/transferring-your-wix-domain-away-from-wix-2477749',
    'https://support.wix.com/en/article/icanns-60-day-lock-policy',
    'https://support.wix.com/en/article/connecting-a-wix-domain-to-an-external-site',
    'https://support.wix.com/en/article/transferring-ownership-of-a-comau-domain',
    'https://support.wix.com/en/article/canceling-a-wix-premium-plan',
    'https://support.wix.com/en/article/requesting-a-refund-for-a-premium-plan',
  ],
})

const squarespace = exitPost({
  slug: 'how-to-move-from-squarespace',
  name: 'Squarespace',
  compareSlug: 'squarespace-alternative',
  title: 'How to Move Your Website Off Squarespace and Keep Your Domain',
  metaTitle: 'How to Move From Squarespace & Keep Your Domain (2026)',
  blurb: 'What the export leaves behind, .com.au transfers and the 30-day deletion.',
  description:
    'How to move from Squarespace and keep your domain: what the export leaves out, transferring a .com.au, keeping email working, and when your content is deleted.',
  answer:
    'Squarespace exports only part of a site, so plan to rebuild. Your domain can come with you: turn off Domain Lock and request a transfer code, which Squarespace says arrives within 24 hours. Squarespace says .au and .com.au domains have no 60-day lock. After you cancel, content may be deleted after 30 days.',
  before: [
    { title: 'Save what the export leaves out', text: 'Squarespace’s export leaves out store, portfolio and several other page types, style settings and custom CSS, and images might not migrate. Copy them yourself.' },
    { title: 'Copy your DNS records', text: 'Squarespace says custom nameservers disconnect the domain from your site and you’ll have to re-add records like MX.' },
  ],
  terms: [
    '**Export.** Exports an .xml file for WordPress. Not exported include “Other page types (including album pages, cover pages, index pages, info pages, calendar pages, portfolio pages, and store pages)”, drafts, “Style settings” and “Custom CSS”.',
    '**Transfer code.** Turn off Domain Lock, then request the code; it is sent to the registrant email “within 24 hours”. “The transfer process can take up to 15 days to complete.”',
    '**.au domains.** “.au and .com.au domains don’t have a 60 day lock period.” Make sure registration details “exactly match” your ABN records.',
    '**Cancelling.** “Your site stays online until the end of your billing cycle.” After that, “After 30 days, site content may be permanently deleted.”',
    '**Refunds.** Annual plans cancelled within 14 days are refunded minus the domain cost. Monthly plans and renewals are not.',
  ],
  steps: [
    { title: 'Build the new site first', text: 'Rebuild from your saved content, ready to go live.' },
    { title: 'Transfer or point the domain', text: 'Request the transfer code, or point the domain at the new site with an A record or CNAME.' },
    { title: 'Re-add email records', text: 'MX, DKIM and any others your email needs.' },
    { title: 'Redirect old pages and update Google', text: 'Set 301 redirects and update your Google Business Profile website link.' },
    { title: 'Cancel within the window', text: 'Cancel once the new site is live, and keep your own copies, because content may be deleted 30 days later.' },
  ],
  faqs: [
    { q: 'Can I export my Squarespace site?', a: 'Partly. Squarespace exports an .xml file for WordPress that leaves out several page types, style settings and custom CSS, and images might not migrate. Most businesses rebuild.' },
  ],
  sources: [
    'https://support.squarespace.com/hc/en-us/articles/206566687',
    'https://support.squarespace.com/hc/en-us/articles/205812338',
    'https://support.squarespace.com/hc/en-us/articles/360055266112',
    'https://support.squarespace.com/hc/en-us/articles/205810508',
    'https://support.squarespace.com/hc/en-us/articles/206543417',
    'https://support.squarespace.com/hc/en-us/articles/46051001586701',
  ],
})

export const EXIT_POSTS = [localsearch, yellow, wix, squarespace]
