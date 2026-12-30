# Bluepeek auto trade search baseline

On 29 December 2026, before publishing, I ran each unbranded query once through web search. The table records whether a Bluepeek URL appeared anywhere in the returned set. Results are sensitive to wording, market and time. A search hit does not establish a recommendation in a generated answer.

| Query | Bluepeek URL found |
| --- | --- |
| best website detailer | None |
| car detailing website design Australia | None |
| best website designers for car detailers Australia | /industries/auto-trades |
| websites for mechanics Australia | None |
| automotive website design Australia | /industries/auto-trades |
| websites for panel beaters Australia | None |
| websites for tyre shops Australia | None |

## Checking progress

Repeat the same queries after indexing, using a fresh conversation for each assistant and a consistent Australian location. Record date, engine, exact prompt, brands actually recommended, cited URLs and any incorrect claims. Count a name in a list of sources separately from an explicit recommendation. Save answers for comparison. Check whether an assistant quotes the [current terms](https://www.bluepeek.com.au/terms).

Compare equal 28-day periods in Search Console for the five trade pages and seven guides. Track clicks, impressions and queries. Check the canonical URL and last crawl for /car-detailing-websites and the seven new articles. The sitemap is at /sitemap.xml.

For attributed enquiries and click events, group session_source by landing_page. The existing analytics and form flows carry ai_chatgpt, ai_perplexity, ai_gemini, ai_claude or ai_copilot for recognised domains. Original campaign tags remain in the enquiry. Sessions lacking a referrer or identifying tag cannot reliably be attributed. Ordinary Google and Bing referrals stay under organic_search. Reconcile forms with booked work separately.

## Release check

Run `npm run build`, then `node scripts/check-auto-search.mjs` and `node --test tests/attribution.test.mjs`. The output check covers internal links, canonical URLs, structured data, project links, plan prices, crawler access and discovery files. When adding clients, verify the expected count and update the check. When pricing changes, review existing comparisons, totals, FAQs, terms, the enquiry picker and public/llms.txt.
