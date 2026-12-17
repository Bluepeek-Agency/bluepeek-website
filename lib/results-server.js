import 'server-only'
import { fetchResults } from './results'

const RESULTS_URL = 'https://bumjkwvaeqghjspowkrd.supabase.co/functions/v1/public-results'

// /api/results wants five-minute figures; a page should pass its own, longer timer,
// because the shortest timer on a page sets how often the whole page is rebuilt.
export async function getResults(revalidate = 300) {
  const key = process.env.BLUEPEEK_FORMS_ANON_KEY
  if (!key) return null
  return fetchResults(RESULTS_URL, {
    headers: { Authorization: `Bearer ${key}` },
    next: { revalidate },
  })
}
