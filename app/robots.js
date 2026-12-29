import { SITE } from '../lib/site'

// Public crawling is allowed. Access alone does not guarantee a citation.
const AI_BOTS = [
  'GPTBot',            // OpenAI training
  'OAI-SearchBot',     // ChatGPT search
  'ChatGPT-User',      // ChatGPT live browsing
  'PerplexityBot',     // Perplexity index
  'Perplexity-User',   // Perplexity live fetch
  'ClaudeBot',         // Anthropic
  'Claude-Web',
  'Google-Extended',   // Separate from Google Search crawling
  'Applebot-Extended', // Apple Intelligence
  'CCBot',             // Common Crawl (feeds many models)
  'Bytespider',
]

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      ...AI_BOTS.map(userAgent => ({ userAgent, allow: '/', disallow: '/api/' })),
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  }
}
