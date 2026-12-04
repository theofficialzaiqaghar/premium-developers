# Premium Developers — Complete A–Z SEO Audit Report

**Site:** https://premiumdevelopers.co/  
**Audit date:** 26 November 2026  
**Stack (verified):** Static HTML on Vercel; GTM `GTM-WF285DKZ`; apex primary with `www` → apex **308**  
**OpenSEO project:** `a0470362-0433-422f-8956-432a92d82225` (UK market)  
**Data used:** Live crawl/status checks, local HTML source inspection, Google Search Console (last 28 days via OpenSEO), Google Analytics organic overview, 20 saved keyword metrics  
**Data not used (limitation):** Ahrefs/Semrush/DataForSEO domain & backlink APIs (OpenSEO ~**7 credits** remaining; backlink overview alone costs ~50). No PageSpeed/CrUX field dataset pulled in this run.

---

## Overall Website SEO Score: **56 / 100**

| Pillar | Score | Weight | Weighted |
|--------|------:|-------:|---------:|
| Technical on-page foundation | 88 | 35% | 30.8 |
| Organic visibility & CTR (GSC) | 28 | 35% | 9.8 |
| Indexation / host consolidation | 55 | 20% | 11.0 |
| Measurement & conversion proof (GA4) | 40 | 10% | 4.0 |
| **Composite** | | | **55.6 → 56** |

**Interpretation:** Titles, meta, canonicals (apex), schema, HTTPS, and robots/sitemaps are largely in good shape. Organic **demand exists** (especially WooCommerce), but **clicks and rankings do not**. Several money/supporting URLs are **crawled but not indexed**. This is a **visibility & intent-mapping** problem more than a missing-tags problem.

Page-level scores in `complete-page-audit.csv` blend technical checks with GSC/index evidence (so a perfect-looking page with 1,000 impressions and 0 clicks is not scored “excellent”).

---

## Audit inventory snapshot

| Metric | Value |
|--------|------:|
| Public HTML pages scored | **56** |
| Sitemap `<loc>` count (sitemap.xml) | **52** |
| Inventory URLs (incl. aliases/redirects) | **62** (see `_url-inventory-raw.txt`) |
| Pages EXCELLENT (90–100) | 37 |
| Pages GOOD (75–89) | 12 |
| Pages NEEDS IMPROVEMENT (50–74) | 7 |
| Pages POOR (30–49) | 0 |
| Pages CRITICAL (0–29) | 0 |
| Critical issues (sitewide list) | 3 |
| High-priority issues | 4 |
| Medium-priority issues | 4 |
| Low-priority issues | 1 |

### GSC (2026-10-27 → 2026-11-23) — verified

| Country | Clicks | Impressions | CTR | Avg position |
|---------|-------:|------------:|----:|-------------:|
| Pakistan | 37 | 74 | 50.0% | 10.1 |
| United Kingdom | 11 | 1,166 | 0.9% | 72.5 |
| United States | 0 | 818 | 0.0% | 69.9 |

**Top failing demand cluster:** `woocommerce developer` — **669 impressions, 0 clicks, avg position 79.9**.  
**Top page by impressions:** `/services/woocommerce-development.html` — **~1,052 merged impr (apex+www), 0 clicks**.

### GA4 organic (2026-10-29 → 2026-11-25) — verified

- Sessions: **72** | Engaged sessions: **43** | Engagement rate: **0.60**  
- Key events: **0** | Transactions: **0**

---

## Verified vs potential vs external-data-needed

| Class | Examples |
|-------|----------|
| **Verified** | www→apex 308; HTTP→HTTPS 308; robots.txt; sitemap 200; sitemap-0.xml 404; Elementor/Divi/Contact/Woo guide “crawled not indexed”; Woo/Custom GSC impression waste; saved KW volumes/KD/CPC for 20 terms |
| **Potential** | Cannibalization severity between Woo URLs; thin work/case overlap impact; CWV regressions from GTM/AdSense |
| **External data needed** | Full KD/volume for all GSC queries; backlinks/referring domains; competitor keyword gap; CrUX LCP/INP/CLS; Search Console “why not indexed” detail beyond API verdict |

---

## Best performing pages (evidence-based)

1. **`/`** — Indexed; GSC clicks (mostly still attributed to www host in report); strong technical SEO  
2. **`/about`** — Clicks + strong avg position (~3.1)  
3. **`/services/wordpress-development.html`** — Indexed; relatively better avg position (~13) vs other services  
4. **`/services.html`, `/services/landing-pages.html`, `/services/essential-web.html`** — Decent avg positions where shown (snippet/brand SERPs), low volume  

## Worst SEO / business-priority pages

1. **`/services/woocommerce-development.html`** — Massive impressions, zero clicks, deep position  
2. **`/blog/woocommerce-website-development-guide/`** — Not indexed + overlapping Woo cluster  
3. **`/services/elementor-development.html`** — Not indexed  
4. **`/divi-development/`** — Not indexed  
5. **`/services/custom-development.html`** — High impressions, zero clicks  
6. **`/blog/woocommerce-developer-uk/`** — Indexed but deep; cluster overlap with service  

---

## Report files in this folder

| File | Contents |
|------|----------|
| `README.md` | Executive summary (this file) |
| `complete-page-audit.csv` | Every page score, GSC metrics, issues, actions |
| `technical-seo-audit.md` | Crawl, index, host, robots, schema, CWV limits |
| `keyword-research.csv` | Saved KW metrics + GSC query demand (no invented volumes) |
| `keyword-gap-analysis.csv` | Missing/underused opportunities |
| `keyword-mapping.csv` | Keyword → page assignments |
| `content-audit.md` | Thin/duplicate/intent recommendations |
| `backlink-analysis.md` | Data limitations + what to pull next |
| `competitor-analysis.md` | Method + gaps without fabricated rankings |
| `issues-and-priorities.csv` | Full issue register |
| `seo-action-plan.md` | Phased implementation roadmap |
| `optimized-meta-tags.csv` | Recommended titles/descriptions |
| `90-day-seo-strategy.md` | Growth plan |
| `_url-inventory-raw.txt` | URL inventory |
| `_page-audit-raw.csv` / `_enriched-*.json` | Working artifacts |

---

## Three answers (requested)

### 1) Which pages are good and should remain as they are?

Keep structure and primary targeting (refresh content quarterly only):

- `/` homepage  
- `/about`  
- `/services.html`  
- `/services/wordpress-development.html` (CTR polish OK; do not retarget away from WP developer intent)  
- `/services/landing-pages.html`, `/services/essential-web.html`, `/services/speed-performance.html`  
- Strong blog URLs with clear unique intent: `/blog/how-to-speed-up-wordpress-website/`, `/blog/improve-woocommerce-checkout/`, `/blog/signs-your-business-website-needs-redesign/`, `/blog/future-of-business-websites-2027/`  
- Case study hub + individual case studies (fix content; do not delete)  
- Legal: privacy + terms  

### 2) Which pages are bad and need immediate SEO improvement?

- `/services/woocommerce-development.html` — #1 revenue SEO priority  
- `/services/custom-development.html`  
- `/services/elementor-development.html` (indexing)  
- `/divi-development/` (indexing)  
- `/blog/woocommerce-website-development-guide/` (indexing + intent separation)  
- `/blog/woocommerce-developer-uk/` (demote transactional overlap)  
- `/blog/woocommerce-vs-shopify-uk/` (CTR + depth; huge impressions)  
- Near-duplicates: older cost/checklist/vs-Shopify year twins  
- `/contact` (indexing)  
- `/blog/article.html` (noindex or redirect)  

### 3) What exact SEO actions get better organic Google rankings?

1. **Finish apex consolidation** — only apex in canonicals, sitemaps, internal links; monitor until GSC www impressions die.  
2. **Get Elementor, Divi, Contact, Woo checklist indexed** — unique copy + internal links + inspect/request.  
3. **Make WooCommerce service the sole owner of “woocommerce developer / development”** — rewrite title/H1/proof/FAQ; blogs keep checklist/comparison/cost intents.  
4. **Consolidate duplicate blog pairs** (cost, maintenance, vs Shopify year variants) with 301s.  
5. **CTR rewrites** on high-impression zero-click URLs (see `optimized-meta-tags.csv`).  
6. **Expand maintenance page** for saved KW `website maintenance services` (vol 320, KD 0).  
7. **Fix GA4 key events** so SEO work can be measured.  
8. **When credits allow:** backlinks + competitor gap for top money terms.  

**Do not implement until you approve this report.**
