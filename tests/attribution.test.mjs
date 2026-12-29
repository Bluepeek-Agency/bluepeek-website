import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
const code = readFileSync(new URL('../lib/attribution.js', import.meta.url), 'utf8').replaceAll('export function ', 'function ')
function browser(path = '/seo-gold-coast', search = '', referrer = 'https://www.google.com/') {
  const storage = () => {const values = new Map(); return {getItem:k=>values.get(k),setItem:(k,v)=>values.set(k,v)}}
  const context = vm.createContext({URL,URLSearchParams,Date,window:{location:{pathname:path,hostname:'www.bluepeek.com.au',search},localStorage:storage(),sessionStorage:storage()},document:{referrer}})
  vm.runInContext(code, context)
  return {context, get:()=>JSON.parse(vm.runInContext('JSON.stringify(attributionFields())',context)), analytics:()=>JSON.parse(vm.runInContext('JSON.stringify(analyticsAttribution())',context))}
}
test('organic entry survives navigation to the quote page',()=>{
 const b=browser();assert.equal(b.get().session_source,'organic_search');
 b.context.window.location.pathname='/free-quote';b.context.document.referrer='https://www.bluepeek.com.au/seo-gold-coast';
 assert.equal(b.get().landing_page,'/seo-gold-coast');assert.equal(b.get().conversion_page,'/free-quote');assert.equal(b.get().referrer,'www.google.com');
});
test('campaign clicks persist for CRM while analytics receives only visit context',()=>{
 const b=browser('/website-design-gold-coast','?utm_source=google&utm_campaign=websites&gclid=click123');b.get();
 b.context.window.location.pathname='/free-quote';b.context.window.location.search='';
 assert.equal(b.get().gclid,'click123');assert.equal(b.get().campaign_landing_page,'/website-design-gold-coast');assert.equal(b.analytics().gclid,undefined);assert.equal(b.analytics().landing_page,'/website-design-gold-coast');
});
test('expired visits and campaigns do not contaminate a fresh direct enquiry',()=>{
 const b=browser('/seo-gold-coast','','');
 b.context.window.sessionStorage.setItem('bp_visit',JSON.stringify({landing_page:'/old',last_seen:Date.now()-31*60*1000}));
 b.context.window.localStorage.setItem('bp_attr',JSON.stringify({gclid:'old',ts:Date.now()-91*86400000}));
 const data=b.get();assert.equal(data.landing_page,'/seo-gold-coast');assert.equal(data.session_source,'direct');assert.equal(data.gclid,undefined);
});
test('storage restrictions still preserve entry during client navigation',()=>{
 const b=browser();Object.defineProperty(b.context.window,'sessionStorage',{get(){throw new Error('denied')}});Object.defineProperty(b.context.window,'localStorage',{get(){throw new Error('denied')}});
 b.get();b.context.window.location.pathname='/free-quote';assert.equal(b.get().landing_page,'/seo-gold-coast');
});
test('a new tagged campaign replaces the previous campaign within a visit',()=>{
 const b=browser('/seo-gold-coast','?gclid=first');b.get();b.context.window.location.pathname='/website-design-gold-coast';b.context.window.location.search='?gclid=second';
 assert.equal(b.get().landing_page,'/website-design-gold-coast');assert.equal(b.get().gclid,'second');
});

test('AI referral labels survive navigation and preserve the original campaign', () => {
  const entry = '/car-detailing-websites'
  const b = browser(entry, '?utm_source=chatgpt.com', '')
  assert.equal(b.get().utm_source, 'chatgpt.com')
  b.context.window.location.pathname = '/free-quote'
  b.context.window.location.search = ''
  assert.equal(b.analytics().session_source, 'ai_chatgpt')
  assert.equal(b.get().landing_page, entry)
  assert.equal(b.get().conversion_page, '/free-quote')
})

test('recognises known AI sources without relabelling ordinary search or paid clicks', () => {
  for (const [host, source] of Object.entries({
    'www.perplexity.ai': 'ai_perplexity', 'chatgpt.com': 'ai_chatgpt',
    'chat.openai.com': 'ai_chatgpt', 'gemini.google.com': 'ai_gemini',
    'copilot.microsoft.com': 'ai_copilot', 'claude.ai': 'ai_claude',
    'chatgpt.com.example.com': 'referral', 'fakeperplexity.ai': 'referral',
    'www.google.com.au': 'organic_search',
  })) {
    assert.equal(browser('/', '', 'https://' + host + '/').analytics().session_source, source)
  }
  assert.equal(browser('/', '?gclid=test', 'https://chatgpt.com').get().session_source, 'google_ads')
})
