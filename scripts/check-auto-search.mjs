// Run after npm run build. Inspects public output without a browser or API keys.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PLANS, starterPrice } from '../lib/plans.js'

const base = 'https://www.bluepeek.com.au'
const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')
const output = file => read('.next/server/app/' + file)
const page = path => output((path.slice(1) || 'index') + '.html')
const main = path => page(path).match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || ''
const links = html => [...html.matchAll(/<a\b[^>]*?href="(\/[^"]*)"/g)].map(m => m[1])
const sitemap = [...output('sitemap.xml.body').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1])
assert.equal(new Set(sitemap).size, sitemap.length, 'Duplicate sitemap URL')
const index = read('public/llms.txt')
const hub = '/industries/auto-trades'
const trades = ['/car-detailing-websites', '/websites-for-mechanics', '/industries/smash-repairs', '/industries/tyres-and-4wd']
const articles = ['automotive-website-enquiries', 'automotive-website-examples','automotive-website-cost-australia','car-detailing-website-checklist','workshop-online-booking','google-maps-for-auto-trades','choosing-an-automotive-web-designer'].map(s => '/blog/' + s)
const paths = [hub, ...trades, ...articles]
const stories = links(main(hub).split('id="local-clients"')[1].split('</section>')[0]).filter(p => p.startsWith('/blog/'))
assert.equal(new Set(stories).size, 31)
assert.ok(!stories.some(p => p.includes('coastal-2pac')))
assert.ok(main(hub).includes('31 automotive'))
assert.ok(main('/about').includes('31 automotive'))
assert.ok(main('/blog/automotive-website-enquiries').includes('Of the 31 websites'))
for (const story of stories) {
  const back = links(main(story))
  assert.ok(back.includes(hub) && trades.some(t => back.includes(t)), 'Missing project links on ' + story)
}
for (const path of paths) {
  const html = page(path)
  const body = main(path)
  const url = base + path
  assert.ok(sitemap.includes(url) && index.includes(url), 'Missing from sitemap or llms.txt ' + path)
  assert.ok(html.includes('rel="canonical" href="' + url + '"'), 'Canonical ' + path)
  assert.doesNotMatch(html, /name="robots" content="[^"]*noindex/i)
  assert.equal((body.match(/<h1\b/g) || []).length, 1, path)
  const schema = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]))
  const node = type => schema.find(s => s['@type'] === type)
  assert.ok(node('BreadcrumbList') && node('ProfessionalService'), path)
  for (const url of ['https://clutch.co/profile/bluepeek', 'https://themanifest.com/company/bluepeek']) {
    assert.ok(node('ProfessionalService').sameAs.includes(url), path + ' missing ' + url)
  }
  if (articles.includes(path)) {
    assert.equal(node('Article')?.url, url)
    assert.ok(links(main('/blog')).includes(path))
    assert.ok(links(body).includes(hub), 'Missing contextual link to auto trades ' + path)
  } else {
    assert.equal(node('Service')?.url, url)
    assert.ok(body.includes('id="audit"') && body.includes('<form'))
    for (const plan of PLANS) assert.ok(body.includes('A$' + plan.monthly), path)
    for (const q of node('FAQPage').mainEntity) assert.ok(body.includes(q.name), path + ' ' + q.name)
    for (const article of articles) {
      if (article.includes('checklist') && path !== trades[0]) continue
      assert.ok(links(body).includes(article), path + ' missing ' + article)
    }
  }
  for (const href of new Set(links(body))) {
    const [destination, anchor] = href.split('#')
    if (destination === '/data/automotive-enquiries-2026.csv') continue
    const target = page(destination)
    if (anchor) assert.ok(target.includes('id="' + anchor + '"'), path + ' broken link ' + href)
  }
}
for (const path of [hub, ...trades.slice(0, 2)]) assert.ok(links(main('/')).includes(path))
for (const bot of ['OAI-SearchBot', 'PerplexityBot', 'ChatGPT-User']) {
  assert.ok(output('robots.txt.body').includes('User-Agent: ' + bot + '\nAllow: /'))
}
for (const url of sitemap.filter(url => url.startsWith(base + '/blog/'))) {
  const text = main(url.slice(base.length)).replace(/<[^>]+>/g, '')
  assert.doesNotMatch(text, /first month (is )?free|free first month|\$5,215|\$1,639|\$149 (a|per) month|\$149\/mo/i, url)
}
for (const plan of PLANS) {
  assert.ok(index.includes(plan.name + ' A$' + plan.monthly + '/month'), plan.name)
  assert.ok(main('/terms').includes('A$' + plan.monthly), plan.name)
}
assert.ok(index.includes(starterPrice))
console.log('Checked ' + paths.length + ' commercial pages and guides, ' + stories.length + ' client reports and ' + sitemap.length + ' sitemap URLs.')
for (const path of [hub, ...trades.slice(0,2)]) {
  const work = main(path).split('id="live-work"')[1].split('</section>')[0]
  const count = path === hub ? 6 : 2
  assert.equal((work.match(/<article>/g) || []).length,count)
  assert.equal((work.match(/href="https:\/\//g) || []).length,2 * count)
  if (path !== hub) assert.match(main(path), /id="job-preview"/)
}

// The public tour should be useful without interacting or signing in.
const portal = '/client-portal'
assert.ok(sitemap.includes(base + portal) && index.includes(base + portal))
const html = page(portal)
assert.ok(html.includes('rel="canonical" href="' + base + portal + '"'))
const portalBody = main(portal)
for (const id of ['tour','plans','workshop','visibility','screens']) assert.ok(portalBody.includes('id="' + id + '"'))
for (const plan of PLANS) assert.ok(portalBody.replace(/<!--.*?-->/g,'').includes('A$' + plan.monthly + '/month'))
assert.match(portalBody, /Claude only/)
assert.match(portalBody, /separate <a[^>]+>BluePeek Reviews app/)
const app = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
  .map(m => JSON.parse(m[1])).find(x => x['@type'] === 'SoftwareApplication')
assert.equal(app?.url, base + portal)
assert.ok(links(portalBody).includes('/websites-for-mechanics#job-preview'))
for (const url of app.screenshot) {
  assert.ok(portalBody.includes(url.slice(base.length)))
  assert.ok(read('public' + url.slice(base.length)).length)
}
const sources = [hub,...trades,'/industries/mechanics','/industries/tradies','/website-design','/website-design-gold-coast','/website-design-australia','/ai-phone-agents','/google-reviews','/seo-gold-coast']
for (const path of sources) {
  const refs = links(main(path)).filter(h => h.startsWith(portal + '#'))
  assert.ok(refs.length, 'Missing tour link on ' + path)
  for (const ref of refs) assert.ok(portalBody.includes('id="' + ref.split('#')[1] + '"'), ref)
}
console.log('Verified the portal, its screenshots and contextual links from ' + sources.length + ' pages.')

const mechanicsPath = '/websites-for-mechanics'
for (const path of [mechanicsPath,hub]) {
  const services = [...page(path).matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .map(m => JSON.parse(m[1])).find(x => x['@type'] === 'Service')
  assert.deepEqual(services.offers.map(o => o.price),PLANS.map(p => p.monthly))
  for (const o of services.offers) {
    assert.equal(o.priceCurrency,'AUD')
    assert.equal(o.priceSpecification.unitCode,'MON')
    assert.equal(o.priceSpecification.price,o.price)
    assert.ok(main(path).includes(o.description))
  }
  assert.doesNotMatch(main(path),/\$149\b|first month (is )?free/i)
}
const csvPath = '/data/automotive-enquiries-2026.csv'
const studyPath = '/blog/automotive-website-enquiries'
const csv = output(csvPath.slice(1) + '.body').trim().split(/\r?\n/).slice(1)
  .map(row => row.slice(1,-1).split('","'))
assert.equal(csv.length,15)
assert.equal(new Set(csv.map(r => r[3])).size,15)
const selected = csv.filter(row => row[5].startsWith('mechanic '))
const sum = rows => rows.reduce((n,row) => n + Number(row[9]),0)
assert.equal(sum(csv),222)
assert.equal(sum(selected),81)
assert.equal(selected.length,8)
assert.equal(sum(selected.filter(r => r[6]==='Outside 10')),55)
for (const path of [studyPath,mechanicsPath]) assert.ok(links(main(path)).includes(csvPath))
for (const row of csv) {
  assert.equal(row.length,11)
  const report = row[10].slice(base.length)
  assert.ok(links(main(studyPath)).includes(report))
  assert.ok(main(studyPath).includes('href="' + row[3] + '"'))
  assert.ok(row[7] < row[8])
  assert.ok(main(report).toLowerCase().includes(row[5].toLowerCase()),row[5])
  if (selected.includes(row)) assert.ok(links(main(mechanicsPath)).includes(report))
}
for (const path of ['/work','/work/superior-garage','/industries/mechanics',hub,studyPath]) {
  assert.ok(links(main(path)).includes(mechanicsPath + '#workshop-results'),path)
}
console.log('Verified monthly offers, 15 CSV records, eight workshop results and five referral paths.')

const portfolioPath = '/work/automotive'
const jsonNodes = path => [...page(path).matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]))
const list = jsonNodes(portfolioPath).find(n => n['@type'] === 'CollectionPage').mainEntity
assert.equal(list.numberOfItems, 31)
assert.equal(list.itemListElement.length, 31)
assert.equal((main(portfolioPath).match(/<article\b/g) || []).length, 31)
assert.ok(sitemap.includes(base + portfolioPath) && index.includes(base + portfolioPath))
assert.ok(page(portfolioPath).includes('rel="canonical" href="' + base + portfolioPath + '"'))
assert.deepEqual(new Set(list.itemListElement.map(x => x.url)), new Set(stories.map(p => base + p)))
for (const path of ['/', '/work', hub, mechanicsPath]) assert.ok(links(main(path)).includes(portfolioPath), path)
for (const path of [hub, mechanicsPath]) assert.match(jsonNodes(path).find(n => n['@type'] === 'Service').audience.name, /mechanics/i)
const sites = new Set()
const states = new Set()
for (const [i, entry] of list.itemListElement.entries()) {
  const report = entry.url.slice(base.length)
  const website = jsonNodes(report).find(n => n['@id'] === entry.item['@id'])
  assert.equal(website['@type'], 'WebSite')
  assert.equal(website.creator['@id'], base + '/#organization')
  assert.equal(website.url, entry.item.url)
  assert.equal(website.subjectOf.url, entry.url)
  assert.equal(entry.position, i + 1)
  assert.ok(links(main(portfolioPath)).includes(report) && links(main(report)).includes(portfolioPath))
  assert.ok(main(report).includes('id="website"') && main(report).includes('href="' + website.url + '"'))
  assert.ok(website.image.startsWith(base + '/') && read('public' + website.image.slice(base.length)).length > 0)
  sites.add(website.url)
  states.add(website.about.address.addressRegion)
}
assert.equal(sites.size, 31)
assert.equal(states.size, 5)
console.log('Verified all 31 portfolio entries, creator credits, live domains, images and links across five states.')
for (const slug of ['superior-garage', 'ae-ac-service-center', 'attention-detailing', 'airborne-suspension-mechanical']) {
  const path = '/work/' + slug
  assert.ok(links(main(path)).includes(portfolioPath), path)
  const record = jsonNodes(path).find(n => n.creator && sites.has(n.url))
  assert.ok(record && links(main(path)).includes(record['@id'].slice(base.length)), path)
}
assert.ok(main(mechanicsPath).includes('id="audit"'))
console.log('Verified four case studies against their individual project reports.')
