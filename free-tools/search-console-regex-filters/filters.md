# Search Console regex filter library

Paste any regex below into Google Search Console: Performance > Search results > + New > Query > Custom (regex). Pick "Matches regex" unless the table says "Doesn't match regex".

Every regex below was sent once to the Search Console API as a query regex filter and accepted (RE2 syntax). Search Console limits a custom regex to 4,096 characters; the longest here is 352.

Notes: `(?i)` makes a filter case-insensitive. `(^|\s)` and `(\s|$)` act as word boundaries that work reliably in Search Console. For "new queries" and "striking distance" (positions 8 to 20) there is no regex: export the Queries tab for two periods and compare in a spreadsheet, or filter the Position column.

## Core

### Questions

- What it finds: Queries phrased as a question, including anything ending in a question mark.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(who|what|why|how|is|are|can|does|do|should|which|where|when)(\s|$)|\?
```

- What to do with the results: Group by topic and add a short, direct answer (H2 plus two or three sentences) on the page that already ranks.

### How-to

- What it finds: Step-by-step and process questions.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)how\s+(to|do|does|can|should|would|much|many|long|often)(\s|$)
```

- What to do with the results: Check the ranking page has clear numbered steps; add a HowTo-style section if the steps are buried.

### Comparisons (vs)

- What it finds: Queries comparing two products, services or brands.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(vs|vs\.|versus|compare|compared|comparing|comparisons?|difference\s+between)(\s|$|\?)
```

- What to do with the results: If you rank 4 to 20, add a comparison table or section to the ranking page before creating a new one.

### Alternatives

- What it finds: People looking for options other than a named product or brand.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(alternatives?|competitors?|instead\s+of|replacements?|similar\s+to|sites?\s+like|apps?\s+like)(\s|$)
```

- What to do with the results: A focused alternatives page can work well; check no existing page already ranks for the same query first.

### Reviews, legit and trust

- What it finds: Trust checks: reviews, "is it legit", scam worries.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(reviews?|rated|ratings?|legit|legitimate|scam|scams|trustworthy|worth\s+it|complaints?)(\s|$|\?)
```

- What to do with the results: Make sure a reviews or "is it legit" page exists and answers plainly; link it to your main conversion page.

### Best and top

- What it finds: Shortlist queries where searchers want a recommendation.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(best|top|top\s+\d+|leading|recommended)(\s|$)
```

- What to do with the results: Use list formats with clear criteria; refresh pages in positions 4 to 20 rather than writing new ones.

### Price and cost

- What it finds: Queries about what something costs.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(price|prices|pricing|cost|costs|how\s+much|cheap|cheapest|affordable|fees?)(\s|$)
```

- What to do with the results: Show prices or price ranges on the ranking page; hidden pricing loses these clicks.

### Free

- What it finds: Searchers looking for a free option or trial.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(free|no\s+cost|freemium|trial)(\s|$)
```

- What to do with the results: State clearly what is free and what is paid; mismatch here hurts conversion even when you rank.

### Near me

- What it finds: Local-intent queries using "near me" and variants.
- Search Console option: Matches regex
- Regex:

```
(?i)near\s+(me|you)|nearby|close\s+to\s+me|around\s+me
```

- What to do with the results: Check your Google Business Profile and local landing pages; add location and service-area detail.

### Local intent (city names)

- What it finds: Queries naming a town or city, or ending in "in <place>". Swap the city list for your own markets.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(in|near|around)\s+[a-z]+$|(^|\s)(london|manchester|birmingham|leeds|glasgow|liverpool|bristol|edinburgh|cardiff|belfast|nottingham|sheffield|newcastle|new york|los angeles|chicago|houston|phoenix|philadelphia|san antonio|san diego|dallas|austin|seattle|denver|boston|sydney|melbourne|brisbane|perth|adelaide|canberra|gold coast|hobart)(\s|$)
```

- What to do with the results: Map each city to one local page; if two pages compete for the same city, strengthen the one Google ranks better.

### Long-tail (5+ words)

- What it finds: Queries of five or more words, usually specific and lower competition.
- Search Console option: Matches regex
- Regex:

```
^\S+(\s+\S+){4,}$
```

- What to do with the results: Find high-impression, low-click long queries and answer them directly on the ranking page.

### Very long-tail (8+ words)

- What it finds: Queries of eight or more words, often full questions.
- Search Console option: Matches regex
- Regex:

```
^\S+(\s+\S+){7,}$
```

- What to do with the results: Use the exact wording as an H2 and answer it in the first two sentences below it.

### Year-modified

- What it finds: Queries that include a year, such as "best ... 2026".
- Search Console option: Matches regex
- Regex:

```
(^|\s)20(2[4-9]|3[0-9])(\s|$)
```

- What to do with the results: Keep the year in titles and content current, and refresh these pages early each year.

### Transactional

- What it finds: Queries showing intent to buy, book, hire or sign up.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(buy|order|purchase|book|booking|hire|quote|quotes|subscribe|sign\s+up|signup|join|discount|coupon|deal|deals|voucher)(\s|$)
```

- What to do with the results: Prioritise these for conversion work: clear calls to action, fast pages, visible pricing.

### Informational

- What it finds: Learning queries: definitions, guides, tips and examples.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(what\s+is|what\s+are|meaning|definition|guide|guides|tips|ideas|examples?|explained|tutorial)(\s|$)
```

- What to do with the results: Good for guides that link on to commercial pages; judge them on assisted sign-ups, not direct sales.

### Commercial investigation

- What it finds: Queries from people weighing options before choosing.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(best|top|reviews?|vs|versus|compare|alternatives?)(\s|$)
```

- What to do with the results: These convert better than pure informational queries; make sure comparison content is up to date.

### App and download

- What it finds: Queries looking for a mobile app or download.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(app|apps|download|downloads|apk|ios|android)(\s|$)
```

- What to do with the results: If you have an app page, check it is indexed; if you have no app, say so and point to the mobile site.

### Login and account (navigational)

- What it finds: Existing users trying to reach a login or account page.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(login|log\s+in|signin|sign\s+in|account|my\s+account|dashboard|portal)(\s|$)
```

- What to do with the results: Make sure the login page is easy to find; these clicks are rarely new customers, so separate them from growth reports.

### Problems and troubleshooting

- What it finds: Support-style queries, including cancellations and refunds.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(problem|problems|issue|issues|not\s+working|error|fix|broken|troubleshoot|troubleshooting|cancel|cancellation|refund)(\s|$)
```

- What to do with the results: Answer these in help or FAQ content; they show friction points worth fixing in the product or sign-up flow.

### Brand pattern template (misspelling-friendly)

- What it finds: Template for your own brand, including spaced, hyphenated and common misspelt forms. Replace "your brand" with yours.
- Search Console option: Matches regex
- Regex:

```
(?i)your\s*brand|yourbrand|your-brand|yor\s*brand|your\s*brnad|yourbrand\.com
```

- What to do with the results: Track branded demand separately; a drop in branded impressions at a stable position usually means lower demand, not a ranking loss.

### Non-brand (exclude brand)

- What it finds: Everything except your brand queries. Use "Custom (regex)" and choose "Doesn't match regex".
- Search Console option: Doesn't match regex
- Regex:

```
(?i)your\s*brand|yourbrand|your-brand|yor\s*brand|your\s*brnad|yourbrand\.com
```

- What to do with the results: This is the cleanest view of growth from new audiences; compare it with the prior period.

### Contact and opening hours

- What it finds: People looking for contact details, hours or directions.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(contact|phone\s+number|telephone|email|opening\s+hours|hours|open\s+now|address|directions)(\s|$)
```

- What to do with the results: Check contact details and hours are visible and in structured data; consider whether these visitors need a faster route to contact you.

### Jobs and careers

- What it finds: Job-seeker queries that can inflate impressions on business sites.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(jobs?|careers?|vacanc(y|ies)|hiring|salary|recruitment)(\s|$)
```

- What to do with the results: Exclude these from SEO performance reports unless recruitment is a goal.

## Dating and local services (optional)

### Dating intent

- What it finds: Dating and singles queries.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(dating|singles?|meet\s+singles|dating\s+(site|sites|app|apps))(\s|$)
```

- What to do with the results: Split by niche words (age, interest, location) to find gaps for guides or local pages.

### Age-based dating

- What it finds: Queries mentioning an age group, such as over 50s or senior.
- Search Console option: Matches regex
- Regex:

```
(?i)over\s?(40|50|60|70)s?|(^|\s)(older|mature|senior|seniors)(\s|$)
```

- What to do with the results: Check the page that ranks matches the age group in the query; mismatched age wording lowers click-through.

### Local services

- What it finds: Common local service trades.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(plumber|plumbing|electrician|locksmith|builder|roofer|cleaner|cleaning|gardener|painter|decorator|removal|removals|boiler|heating|pest\s+control)(\s|$)
```

- What to do with the results: Pair with the Near me and Local intent filters to find service-plus-city gaps.

### Emergency and same day

- What it finds: Urgent local-service queries.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(emergency|urgent|24\s?hour|24/7|same\s+day|today|tonight)(\s|$)
```

- What to do with the results: Make phone numbers and availability prominent on the pages that rank for these.

### Quotes and estimates

- What it finds: Searchers asking for a price quote.
- Search Console option: Matches regex
- Regex:

```
(?i)(^|\s)(quote|quotes|estimate|estimates|free\s+quote)(\s|$)
```

- What to do with the results: Put a simple quote form or call button high on the ranking page.
