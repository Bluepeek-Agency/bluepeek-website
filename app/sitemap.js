import { SITE, SERVICES, INDUSTRIES, CASE_STUDIES, u } from '../lib/site'
import { BLOG_POSTS } from '../lib/blog'
import { SERVICE_PAGES, INDUSTRY_PAGES, TRADE_WEBSITES } from '../lib/pages'
import { portfolio, portfolioPath, checked } from '../lib/automotive-portfolio'
import { industryPath } from '../lib/growth'

// Only send lastmod for pages with a recorded edit. Rebuilding the site
// does not mean every URL has changed.
export default function sitemap() {
  const seen = new Set()
  const entries = []
  const add = (path, priority, lastModified) => {
    if (seen.has(path)) return
    seen.add(path)
    entries.push({ url: `${SITE.url}${path}`, ...(lastModified && { lastModified: new Date(lastModified) }), changeFrequency: 'monthly', priority })
  }

  add('/', 1.0, checked)
  Object.values(SERVICE_PAGES).forEach(p => add(`/${p.slug}`, 0.9, p.updated))
  add('/client-portal', 0.8, '2026-12-30')
  add('/services', 0.8)
  add('/industries', 0.7)
  Object.values(INDUSTRY_PAGES).forEach(p => add(industryPath(p.slug), 0.8, p.updated))
  add('/seo-audit', 0.8)
  add('/about', 0.7, '2026-12-30')
  add('/work', 0.7, checked)
  add(portfolioPath, 0.9, checked)
  add('/gallery', 0.6)
  add('/blog', 0.7, '2026-12-30')
  add('/faq', 0.6)
  SERVICES.forEach(s => add(u.service(s.slug), 0.7))
  Object.values(TRADE_WEBSITES).forEach(p => add(u.industry(p.slug), 0.9, p.updated))
  INDUSTRIES.forEach(i => add(u.industry(i.slug), 0.6))
  CASE_STUDIES.forEach(c => add(u.work(c.slug), 0.6, portfolio.some(p => p.work === c.slug) ? checked : undefined))
  const projectReports = new Set(portfolio.map(p => p.report))
  BLOG_POSTS.forEach(p => {
    const path = '/blog/' + p.slug
    const date = p.updated || p.date
    add(path, 0.6, projectReports.has(path) && date < checked ? checked : date)
  })
  return entries
}
