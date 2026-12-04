# Technical SEO Audit — premiumdevelopers.co

**Audit date:** 26 November 2026  
**Evidence sources:** Live HTTP checks, `robots.txt`, `sitemap.xml`, `vercel.json`, local HTML, GSC URL Inspection (10 URLs), GSC page/query reports.

---

## 1. Crawlability & robots.txt (verified)

```
User-agent: *
Allow: /
Disallow: /admin/

Sitemap: https://premiumdevelopers.co/sitemap.xml
Sitemap: https://premiumdevelopers.co/sitemap-blog.xml
Sitemap: https://premiumdevelopers.co/video-sitemap.xml
```

- GPTBot blocked; search-oriented AI bots allowed (declared).  
- `/admin/` disallowed — correct.  
- All three sitemap URLs return **200**.  
- `https://premiumdevelopers.co/sitemap-0.xml` returns **404** (not referenced in current robots — low risk).

**Verdict:** Crawlable. No sitewide robots block.

---

## 2. XML sitemaps (verified)

| Sitemap | Status | Notes |
|---------|--------|-------|
| `/sitemap.xml` | 200 | **52** `<loc>` entries; apex host; lastmod values present |
| `/sitemap-blog.xml` | 200 | Present |
| `/video-sitemap.xml` | 200 | Present |
| `/sitemap-0.xml` | 404 | Orphan/old pattern |

**Issues:**
- Sitemap lastmod on some blog posts still show **2025** dates while content may have been updated in 2026 — refresh when content updates.  
- One blog lastmod showed **2026-12-15** (future) for `speed-up-divi-website` — **potential** inaccurate lastmod (verify in source).  
- Redirected aliases (`about.html`, `work/*` case-study redirects, `services/divi-development.html`) should **not** appear as sitemap targets (current main sitemap correctly lists `/divi-development/` and `/about` clean URLs).

---

## 3. HTTPS, host, redirects (verified)

| Check | Result |
|-------|--------|
| `https://premiumdevelopers.co/` | **200** |
| `https://www.premiumdevelopers.co/` | **308** → `https://premiumdevelopers.co/` |
| `http://premiumdevelopers.co/` | **308** → HTTPS apex |
| `/index.html` | **308** → `/` |
| `/about.html` | **308** → `/about` |
| `/contact.html` | **308** → `/contact` |
| `/services/divi-development.html` | **308** → `/divi-development/` |
| `/work/the-lynx-med-spa.html` (and similar) | **308** → `/case-studies/.../` |
| `/blog/elementor-vs-divi/` | **308** → `/blog/divi-vs-elementor/` |

**Redirect chains / loops:** No multi-hop chains observed on sampled URLs (single 308). No loops detected.

### CRITICAL: Google host consolidation incomplete

GSC **page** dimension still attributes large impression share to `https://www.premiumdevelopers.co/...` URLs.  
URL Inspection on `/case-studies/`: **Duplicate — Google chose `www` canonical** while page declares apex.

Local HTML canonicals sampled are **apex** (`https://premiumdevelopers.co/...`). Google’s index has not fully caught up.

**Action:** Do not flip hosts again. Keep 308. Resubmit apex sitemaps. Re-inspect weekly until www impressions collapse.

---

## 4. Indexability (verified sample + GSC)

| URL | URL Inspection verdict |
|-----|------------------------|
| `/` | Submitted and indexed (canonical matches apex) |
| `/services/woocommerce-development.html` | Submitted and indexed |
| `/services/wordpress-development.html` | Indexed; **historical www/apex canonical mismatch noted** |
| `/services/custom-development.html` | Indexed; **historical mismatch noted** |
| `/blog/woocommerce-developer-uk/` | Submitted and indexed |
| `/services/elementor-development.html` | **Crawled – currently not indexed** |
| `/divi-development/` | **Crawled – currently not indexed** |
| `/blog/woocommerce-website-development-guide/` | **Crawled – currently not indexed** |
| `/contact` | **Crawled – currently not indexed** |
| `/case-studies/` | **Duplicate – Google chose www** |

**Why it matters:** Elementor/Divi/Contact cannot rank while not indexed. Soft-404/duplicate/quality signals are the usual causes for “crawled not indexed” — pages need clearer uniqueness and stronger internal links.

---

## 5. Canonical tags (source-verified)

- Public pages use `<link rel="canonical" href="https://premiumdevelopers.co/...">`.  
- Grep found **0** remaining `www.premiumdevelopers` canonicals in current public HTML.  
- Divi HTML file at `services/divi-development.html` correctly canonicalizes to `/divi-development/` and redirects.

**Residual risk:** Google still selecting www for some URLs (index lag / historical signals).

---

## 6. URL structure

- Mix of clean paths (`/about`, `/blog/slug/`, `/divi-development/`) and `.html` service URLs (`/services/*.html`).  
- Not ideal for consistency, but **not a ranking blocker** if stable and canonicalized.  
- **Do not** mass-rename service `.html` URLs without 301 plan — high risk, low reward right now.

Pagination: not applicable (no paginated archives beyond static blog index).

---

## 7. Structured data / schema (source-verified)

Most money pages include JSON-LD `@graph` with `Organization` + `ProfessionalService`, plus page-level types (Service/WebPage/etc. depending on template).

**Gaps:**
- `/sitemap/`, `/special-offer/`, privacy, terms — missing JSON-LD (low priority).  
- FAQPage schema: only add where visible FAQ content exists (do not fabricate).  
- Validate with Rich Results Test after content edits (not run in this audit session).

Homepage rich results: URL Inspection reported **PASS** for `/`.

---

## 8. JavaScript / rendering

- Site is primarily **static HTML** — favorable for SEO.  
- GTM + Consent Mode + AdSense load on pages — can affect INP/LCP; **no field CWV numbers claimed here**.  
- Blog SSR utilities exist in repo (`api/blog`) — published blog posts audited are static `index.html` outputs.

---

## 9. Internal linking (high-level)

- Service pages and homepage include internal navigation.  
- Money pages that are not indexed need **more contextual** links from high-authority URLs (`/`, `/services.html`, top blogs), not only nav.  
- Woo cluster needs intentional linking: guides → service CTA; service → relevant guides (not reciprocal keyword stuffing).

---

## 10. Core Web Vitals / speed

**Not measured with field or lab tools in this audit.**

Required next measurement (external):
- PageSpeed Insights (mobile+desktop) for `/`, Woo service, WP service, Elementor, Divi  
- GSC Core Web Vitals report  

Likely suspects to test (hypothesis only): hero images, GTM/AdSense, large CSS.

---

## 11. Hreflang

Not implemented. Acceptable if single English worldwide offering; optional `en-GB` / `en-US` only if you create truly localized pages.

---

## 12. Mixed content / security headers

- HTTPS enforced via redirect.  
- Security headers / CSP: not deeply audited this run (optional follow-up via live response header dump).

---

## Technical priority summary

1. **CRITICAL** — Host consolidation in Google + not-indexed money pages  
2. **HIGH** — Internal link graph to Elementor/Divi/Contact/Woo guide  
3. **MEDIUM** — lastmod hygiene; article.html handling; CWV measurement  
4. **LOW** — sitemap-0.xml 404 cleanup; schema on legal pages  
