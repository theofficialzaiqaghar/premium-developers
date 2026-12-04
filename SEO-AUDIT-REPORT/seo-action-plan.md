# SEO Action Plan — premiumdevelopers.co

**Do not implement until the audit report is approved.**  
Overall site SEO score: **56/100**. Goal: raise visibility CTR and indexation on money pages first.

---

## PHASE 1 — Critical fixes (first 24–48 hours)

| Task | Affected pages | Priority | Expected outcome |
|------|----------------|----------|------------------|
| Confirm all canonicals, OG URLs, sitemap locs are apex-only (grep + spot-check live) | Sitewide | CRITICAL | Stop feeding www signals |
| Resubmit `sitemap.xml` + `sitemap-blog.xml` in GSC (apex property / domain property) | Sitemaps | CRITICAL | Faster host consolidation |
| URL Inspection on Elementor, Divi, Contact, Woo guide — document “why” notes | 4 URLs | CRITICAL | Baseline before content edits |
| noindex or 308 `/blog/article.html` → `/blog/` | article.html | HIGH | Remove template URL risk |
| Verify GTM → GA4 key events (`generate_lead`, `form_submit`, `consultation_click`) in DebugView | Analytics | HIGH | SEO→lead measurement |

---

## PHASE 2 — Technical SEO (Week 1)

| Task | Affected pages | Priority | Expected outcome |
|------|----------------|----------|------------------|
| Add 3–5 contextual internal links from `/`, `/services.html`, top blogs → Elementor, Divi, Contact, Woo service | Link graph | CRITICAL | Indexation + crawl priority |
| Ensure redirected `/work/*` case URLs stay out of sitemaps | work/case-studies | MEDIUM | Cleaner index |
| Fix inaccurate/future `lastmod` values in sitemap generator | Blog sitemap | LOW | Trustworthy signals |
| Optional: 301 `/sitemap-0.xml` → `/sitemap.xml` if GSC shows fetch errors | sitemap-0 | LOW | Cleanup |
| Run PSI mobile/desktop on home + Woo + WP (record LCP/INP/CLS) | CWV | MEDIUM | Evidence-based speed work |

---

## PHASE 3 — On-page SEO (Week 2)

| Task | Affected pages | Priority | Expected outcome |
|------|----------------|----------|------------------|
| Apply title/meta from `optimized-meta-tags.csv` | Woo, Custom, Elementor, Divi, key blogs, Contact | CRITICAL | CTR lift |
| Align H1 with primary keyword map (`keyword-mapping.csv`) | Money services | HIGH | Relevance |
| Add visible FAQ blocks (then schema if eligible) | Woo, WP, Maintenance | HIGH | SERP/PAA coverage |
| Image alt cleanup on About + thin work leftovers | about, work | LOW | Accessibility + image search |

---

## PHASE 4 — Keyword targeting & content (Weeks 3–4)

| Task | Affected pages | Priority | Expected outcome |
|------|----------------|----------|------------------|
| Full WooCommerce service content upgrade (proof, process, pricing bands) | Woo service | CRITICAL | Rank + CTR for developer queries |
| Unique-ify Elementor + Divi pages (remove shared boilerplate) | Elementor, Divi | CRITICAL | Get indexed + rank builder queries |
| Expand Custom Development page | custom-development | HIGH | Capture 99+ impr cluster |
| Expand Maintenance page for “website maintenance services” | maintenance-support | HIGH | New commercial traffic |
| Retarget Woo blogs away from transactional primary KWs | woo-developer-uk, woo-guide | HIGH | End cannibalization |
| 301 consolidate cost / maintenance / vs-Shopify year twins | Blog pairs | HIGH | Signal consolidation |
| Deepen Woo vs Shopify UK comparison | vs-shopify-uk | MEDIUM | Move up from ~pos 77 |

---

## PHASE 5 — Backlinks & authority (Month 2)

| Task | Notes | Priority | Expected outcome |
|------|-------|----------|------------------|
| Run backlink overview when credits ≥50 | See `backlink-analysis.md` | MEDIUM | Baseline |
| Client link outreach to service URLs | 3–5 requests | HIGH | Referring domains |
| One linkable asset refresh (UK Woo guide or cost guide) | After consolidation | MEDIUM | Natural links |
| Competitor SERP pull for top 6 money KWs | Credits required | MEDIUM | Gap list |

---

## PHASE 6 — Continuous growth (Month 3+)

| Task | Cadence | Expected outcome |
|------|---------|------------------|
| GSC query review — new page opportunities | Biweekly | Catch rising queries |
| Refresh top 5 landing pages | Monthly | Freshness + accuracy |
| Publish 2 targeted articles/month mapped to gaps | Monthly | Topical coverage |
| Monitor www vs apex impression split | Weekly until stable | Consolidation complete |
| CWV + conversion rate review | Monthly | UX + lead quality |

---

## Explicit non-actions (until approved)

- No production HTML/meta deploys from this audit  
- No mass URL renames of `/services/*.html`  
- No deleting case studies  
- No buying links  
- No inventing LocalBusiness city pages without a real local strategy  
