# Content SEO Audit — premiumdevelopers.co

**Audit date:** 26 November 2026  
**Method:** Local HTML word-count/heading/schema inspection + GSC query/page intent matching.  
**Note:** Word counts are approximate (DOM text tokenization), not Google’s token count.

---

## Executive content findings

1. **Service templates are generally complete** (title, meta, H1, schema, CTA) — technical “thin tag” issues are rare.  
2. **Visibility failure is content-competitive**, not missing-H1: WooCommerce and custom-development queries show the site in deep positions with **0 CTR**.  
3. **Intent collisions** inside the WooCommerce topic cluster are the #1 content strategy risk.  
4. **Year-twin blog posts** create near-duplicate intents.  
5. **Portfolio/work leftovers** are thin relative to case-study URLs (mostly redirected — good).

---

## Pages needing rewrite / major expansion

| URL | Problem | Recommendation |
|-----|---------|----------------|
| `/services/woocommerce-development.html` | 1,052 impr / 0 clicks / pos ~77; competes with blogs | Rewrite above-fold for “WooCommerce developer” commercial intent; add process, deliverables, pricing bands, FAQs, 2–3 proof blocks; CTA clarity |
| `/services/custom-development.html` | 253 impr / 0 clicks / deep pos | Expand “what custom means” (plugins, workflows, integrations); case snippets; FAQ |
| `/services/elementor-development.html` | Crawled not indexed; overlaps WP/Divi | Make copy unmistakably Elementor-specific (builder workflows, template kits, editable handoff); unique screenshots/proof |
| `/divi-development/` | Crawled not indexed | Divi-only proof: module patterns, Divi+Woo, speed fixes; avoid generic WP boilerplate |
| `/services/maintenance-support.html` | Under-represented vs saved KW vol 320 | Expand packages, SLAs, what’s included/excluded; target “website maintenance services” + WP packages |
| `/contact` | Crawled not indexed | Add unique trust copy (response time, what to send, service shortlist); ensure not thin/parameter-heavy only |

---

## Pages needing content expansion (not full rewrite)

| URL | Notes |
|-----|-------|
| `/blog/woocommerce-vs-shopify-uk/` | 298 impr / 0 clicks — deepen UK fees/VAT/checkout comparison; update year in title; clearer table |
| `/blog/how-to-speed-up-wordpress-website/` | 94 impr — add 2026 stack notes + link to `/services/speed-performance.html` |
| `/blog/improve-woocommerce-checkout/` | Solid intent match; expand with checklist + link to Woo service |
| `/blog/speed-up-divi-website/` | Decent mid positions on some Divi speed queries — expand + link Divi service |
| Case studies | Add measurable outcomes (speed, conversions, scope) where missing |

---

## Duplicate / near-duplicate content (consolidate)

| Keep (canonical) | Merge / 301 candidate | Why |
|------------------|-----------------------|-----|
| `/blog/wordpress-website-cost-uk-2027/` | `/blog/wordpress-website-cost-uk/` | Same cost-guide intent |
| `/blog/wordpress-maintenance-checklist-2027/` | `/blog/wordpress-website-maintenance-checklist/` | Same checklist intent |
| `/blog/woocommerce-vs-shopify-uk/` | `/blog/woocommerce-vs-shopify-2027/` | Same comparison intent (UK angle wins on GSC) |
| `/blog/divi-vs-elementor/` | `/blog/elementor-vs-divi/` (already 308) | Already handled |

**SEO impact of 301:** consolidates ranking signals; temporary fluctuation possible; update internal links + sitemap the same day.

---

## Keyword cannibalization report

### Cluster A — WooCommerce commercial

| URL | Role should be | Current risk |
|-----|----------------|--------------|
| `/services/woocommerce-development.html` | **Primary** for `woocommerce developer`, `woocommerce development`, `woocommerce development services` | Deep rankings; needs ownership reinforcement |
| `/blog/woocommerce-developer-uk/` | Informational “what to expect / UK market” — **not** hire-CTA twin | 283 impr; overlaps commercial queries |
| `/blog/woocommerce-website-development-guide/` | Checklist / features before launch | Not indexed; title historically close to service intent |

**Fix:** Retarget blog titles/H1s away from pure “hire developer” phrasing; service owns transactional terms; blogs end with soft CTA.

### Cluster B — WordPress cost / maintenance

Year twins listed above.

### Cluster C — Builder services

WP vs Elementor vs Divi pages must not share interchangeable boilerplate paragraphs. Uniqueness is likely a factor in “crawled not indexed.”

---

## Thin content (verified approx. word counts)

| URL | Approx words | Action |
|-----|-------------:|--------|
| `/work/top-dog-waste.html` | ~103 | Already redirects to case study — OK |
| `/work/regenerative-wellness-nc.html` | ~106 | Redirects — OK |
| `/work/the-lynx-med-spa.html` | ~144 | Redirects — OK |
| `/blog/article.html` | template-like | **noindex or 301 → `/blog/`** |

Case-study destinations should carry the substantive content (verify each has unique narrative + outcomes).

---

## Search intent mismatches

| Query evidence (GSC) | Best page intent | Mismatch if ranked URL is… |
|----------------------|------------------|----------------------------|
| `woocommerce developer` | Service / hire | Long checklist blog |
| `woocommerce vs shopify` | Comparison blog | Service page |
| `custom wordpress development services` | Custom service | Homepage-only |
| `how to speed up wordpress…` | Guide | Service-only with no how-to |
| Brand `premium developers` | Homepage | Legal pages (terms got a click — fine but not strategy) |

---

## E-E-A-T & trust (content layer)

**Present (verified in source patterns):** Organization schema, founder references on home, contact email, case studies, LinkedIn/social `sameAs`, privacy & terms.

**Gaps / opportunities:**
- Named author bylines on blog posts (experience signals).  
- More quantified case outcomes.  
- Clear “who we are / who we are not” (SMB WP/Woo specialist vs enterprise Woo agency) to reduce bounce from mismatched SERP expectations.  
- Reviews: no Google Business Profile local-review system required if non-local — but testimonials with full names/companies help.  
- GA4 key events = 0 — trust/measurement gap for optimization loops.

---

## FAQ opportunities (eligible where visible on-page)

Add visible FAQs (then optional FAQ schema) on:

- WooCommerce service  
- WordPress service  
- Maintenance packages  
- Woo vs Shopify UK guide  
- Cost UK 2027 guide  

Only mark up FAQs that appear as visible Q&A on the page.

---

## Content priority order

1. WooCommerce service rewrite + proof  
2. Unique-ify Elementor + Divi for indexing  
3. Custom development expansion  
4. Consolidate year-twin blogs  
5. Retarget Woo blogs to non-cannibal intents  
6. Maintenance page expansion (volume opportunity)  
7. Comparison/speed guides CTR + depth  
