#!/usr/bin/env node
import fs from "fs";
import path from "path";

const OUT = "e:\\premium developer\\SEO-AUDIT-REPORT";
const SITE = "https://premiumdevelopers.co";

function parseCSV(t) {
  const lines = t.trim().split(/\r?\n/);
  const headers = splitCSVLine(lines[0]);
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = splitCSVLine(lines[i]);
    const o = {};
    headers.forEach((h, idx) => {
      o[h] = cols[idx] ?? "";
    });
    rows.push(o);
  }
  return rows;
}

function splitCSVLine(line) {
  const cols = [];
  let cur = "";
  let inQ = false;
  for (let j = 0; j < line.length; j++) {
    const c = line[j];
    if (c === '"') {
      if (inQ && line[j + 1] === '"') {
        cur += '"';
        j++;
      } else inQ = !inQ;
    } else if (c === "," && !inQ) {
      cols.push(cur);
      cur = "";
    } else cur += c;
  }
  cols.push(cur);
  return cols;
}

function toCSV(rows, fields) {
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  return [fields.join(","), ...rows.map((r) => fields.map((f) => esc(r[f])).join(","))].join(
    "\n"
  );
}

const pages = parseCSV(fs.readFileSync(path.join(OUT, "_page-audit-raw.csv"), "utf8"));

// Merged apex+www GSC page rows (last 28 days ending 2026-11-23)
const gsc = [
  ["/", 42, 140, 30.0, 7.1],
  ["/about", 5, 68, 7.3, 3.1],
  ["/contact", 2, 39, 5.1, 11.0],
  ["/blog/future-of-business-websites-2027/", 1, 1, 100, 1.0],
  ["/terms-and-conditions.html", 1, 32, 3.1, 6.7],
  ["/blog/divi-website-cost-uk/", 0, 3, 0, 22.0],
  ["/blog/woocommerce-developer-uk/", 0, 283, 0, 67.2],
  ["/blog/woocommerce-vs-shopify-2027/", 0, 3, 0, 89.0],
  ["/case-studies/the-resumer/", 0, 10, 0, 5.0],
  ["/privacy-policy.html", 0, 8, 0, 3.5],
  ["/services/ai-image-generation.html", 0, 4, 0, 25.0],
  ["/services/custom-development.html", 0, 253, 0, 74.5],
  ["/services/website-redesign.html", 0, 7, 0, 35.0],
  ["/services/woocommerce-development.html", 0, 1052, 0, 77.5],
  ["/services/wordpress-development.html", 0, 50, 0, 13.0],
  ["/blog/", 0, 22, 0, 3.5],
  ["/blog/divi-website-redesign/", 0, 13, 0, 48.2],
  ["/blog/divi-woocommerce-website/", 0, 20, 0, 61.4],
  ["/blog/divi-vs-elementor/", 0, 11, 0, 43.4],
  ["/blog/how-to-speed-up-wordpress-website/", 0, 94, 0, 66.1],
  ["/blog/improve-woocommerce-checkout/", 0, 29, 0, 38.7],
  ["/blog/small-business-website-features/", 0, 2, 0, 48.5],
  ["/blog/speed-up-divi-website/", 0, 43, 0, 27.7],
  ["/blog/woocommerce-vs-shopify-uk/", 0, 298, 0, 76.7],
  ["/blog/woocommerce-website-cost-uk/", 0, 7, 0, 84.9],
  ["/blog/woocommerce-website-development-guide/", 0, 204, 0, 86.9],
  ["/blog/wordpress-maintenance-checklist-2027/", 0, 6, 0, 30.3],
  ["/blog/wordpress-vs-wix-small-business/", 0, 1, 0, 85.0],
  ["/blog/wordpress-website-cost-uk-2027/", 0, 17, 0, 44.8],
  ["/blog/wordpress-website-cost-uk/", 0, 12, 0, 83.4],
  ["/blog/wordpress-website-maintenance-checklist/", 0, 18, 0, 82.2],
  ["/case-studies/", 0, 18, 0, 6.7],
  ["/case-studies/the-lynx-med-spa/", 0, 1, 0, 51.0],
  ["/divi-development/", 0, 24, 0, 63.1],
  ["/services.html", 0, 37, 0, 5.9],
  ["/services/custom-apps.html", 0, 14, 0, 20.0],
  ["/services/custom-wordpress-plugin-development.html", 0, 50, 0, 74.3],
  ["/services/elementor-development.html", 0, 70, 0, 76.3],
  ["/services/essential-web.html", 0, 16, 0, 5.8],
  ["/services/instagram-reels-creation.html", 0, 6, 0, 53.8],
  ["/services/landing-pages.html", 0, 25, 0, 7.3],
  ["/special-offer/", 0, 9, 0, 5.8],
  ["/work/ajj-vans-canarias.html", 0, 10, 0, 7.8],
  ["/work/routhexit.html", 0, 1, 0, 4.0],
];
const gscMap = Object.fromEntries(
  gsc.map(([p, clicks, impr, ctr, pos]) => [p, { clicks, impr, ctr, pos }])
);

const inspect = {
  [`${SITE}/`]: "Submitted and indexed",
  [`${SITE}/services/woocommerce-development.html`]: "Submitted and indexed",
  [`${SITE}/services/wordpress-development.html`]:
    "Indexed (URL Inspection noted www/apex canonical mismatch history)",
  [`${SITE}/services/elementor-development.html`]: "Crawled - currently not indexed",
  [`${SITE}/divi-development/`]: "Crawled - currently not indexed",
  [`${SITE}/blog/woocommerce-website-development-guide/`]: "Crawled - currently not indexed",
  [`${SITE}/blog/woocommerce-developer-uk/`]: "Submitted and indexed",
  [`${SITE}/contact`]: "Crawled - currently not indexed",
  [`${SITE}/services/custom-development.html`]:
    "Indexed (URL Inspection noted www/apex canonical mismatch history)",
  [`${SITE}/case-studies/`]: "Duplicate - Google chose www canonical",
};

function pathOf(url) {
  try {
    return new URL(url).pathname;
  } catch {
    return url;
  }
}

function priorityFor(score, notes, impr) {
  if (/not indexed/i.test(notes) || score < 40) return "CRITICAL";
  if (impr >= 100 || score < 55) return "HIGH";
  if (score < 75) return "MEDIUM";
  return "LOW";
}

function enrich(row) {
  const p = pathOf(row.PageURL);
  const g = gscMap[p] || { clicks: 0, impr: 0, ctr: 0, pos: null };
  let tech = +row.SEOScore;
  let visAdj = 0;
  const notes = [];

  if (g.impr >= 100 && g.clicks === 0 && g.pos >= 40) {
    visAdj -= 25;
    notes.push("High impressions + 0 clicks + deep avg position (GSC)");
  } else if (g.impr >= 40 && g.clicks === 0 && g.pos >= 40) {
    visAdj -= 18;
    notes.push("Meaningful impressions + 0 clicks + deep position (GSC)");
  } else if (g.impr >= 20 && g.clicks === 0 && g.pos >= 50) {
    visAdj -= 12;
    notes.push("Impressions without clicks at poor position (GSC)");
  } else if (g.impr >= 10 && g.clicks === 0 && g.pos != null && g.pos >= 30) {
    visAdj -= 6;
    notes.push("Some impressions, no clicks (GSC)");
  }
  if (g.clicks > 0 && g.pos <= 10) {
    visAdj += 5;
    notes.push("Verified clicks near top (GSC)");
  }

  const idx = inspect[row.PageURL] || "";
  if (/not indexed/i.test(idx)) {
    visAdj -= 20;
    notes.push("URL Inspection: crawled not indexed");
  } else if (/Duplicate/i.test(idx)) {
    visAdj -= 10;
    notes.push("URL Inspection: Google chose different canonical");
  } else if (/mismatch/i.test(idx)) {
    visAdj -= 8;
    notes.push("URL Inspection: canonical host mismatch history");
  }

  if (
    p.includes("woocommerce-development.html") ||
    p.includes("woocommerce-website-development-guide") ||
    p.includes("woocommerce-developer-uk")
  ) {
    notes.push("Keyword cluster overlap risk: WooCommerce commercial queries");
    visAdj -= 5;
  }
  if (p.includes("wordpress-website-cost-uk") && !p.includes("2027")) {
    notes.push("Near-duplicate cost guide vs 2027 version");
    visAdj -= 4;
  }
  if (p.includes("wordpress-website-maintenance-checklist") && !p.includes("2027")) {
    notes.push("Near-duplicate maintenance checklist vs 2027 version");
    visAdj -= 4;
  }
  if (p.includes("woocommerce-vs-shopify-2027")) {
    notes.push("Overlaps WooCommerce vs Shopify UK article");
    visAdj -= 4;
  }

  let score = Math.max(0, Math.min(100, tech + visAdj));
  let status =
    score >= 90
      ? "EXCELLENT"
      : score >= 75
        ? "GOOD"
        : score >= 50
          ? "NEEDS IMPROVEMENT"
          : score >= 30
            ? "POOR"
            : "CRITICAL";

  const actions = [];
  if (/not indexed/i.test(idx)) {
    actions.push("Strengthen uniqueness + internal links; request indexing after fixes");
  }
  if (g.impr >= 50 && g.clicks === 0) {
    actions.push("Rewrite title/meta for CTR; tighten primary keyword + intent match");
  }
  if (/www|mismatch|Duplicate/i.test(idx)) {
    actions.push("Confirm apex-only canonicals/sitemap; monitor GSC host consolidation");
  }
  if (String(row.MainIssues).includes("Thin content")) {
    actions.push("Expand unique case outcomes, process, proof");
  }
  if (String(row.MainIssues).includes("Work page")) {
    actions.push("Keep 308 to case-studies; ensure work HTML not in sitemap");
  }
  if (String(row.MainIssues).includes("Duplicate Divi")) {
    actions.push("Keep redirect; remove leftover internal links to .html path");
  }
  if (p.includes("wordpress-website-cost-uk/") && !p.includes("2027")) {
    actions.push("Consolidate into 2027 guide or differentiate year-intent clearly");
  }
  if (p.includes("wordpress-website-maintenance-checklist/") && !p.includes("2027")) {
    actions.push("Consolidate into 2027 checklist or differentiate clearly");
  }
  if (!actions.length && score >= 90) {
    actions.push("Maintain; refresh quarterly; add contextual internal links from new posts");
  }
  if (!actions.length) {
    actions.push("Improve topical depth, FAQ, and proof blocks for target queries");
  }

  const allIssues = [row.MainIssues, ...notes].filter(Boolean).join("; ");
  const pri = priorityFor(score, allIssues, g.impr);

  return {
    PageURL: row.PageURL,
    File: row.File,
    SEOScore: score,
    TechScore: tech,
    Status: status,
    Priority: pri,
    Title: row.Title,
    MetaDescription: row.MetaDescription,
    H1: row.H1,
    Canonical: row.Canonical,
    SchemaTypes: row.SchemaTypes,
    WordApprox: row.WordApprox,
    GSC_Clicks: g.clicks,
    GSC_Impressions: g.impr,
    GSC_CTR: g.ctr,
    GSC_Position: g.pos == null ? "" : g.pos,
    IndexStatus: idx || "Not URL-inspected this audit",
    MainIssues: allIssues,
    RecommendedActions: actions.join("; "),
  };
}

const enriched = pages
  .map(enrich)
  .sort((a, b) => a.SEOScore - b.SEOScore || a.PageURL.localeCompare(b.PageURL));

const byStatus = (s) => enriched.filter((r) => r.Status === s).length;
const overall = Math.round(enriched.reduce((s, r) => s + r.SEOScore, 0) / enriched.length);

// ---------- complete-page-audit.csv ----------
const pageFields = [
  "PageURL",
  "SEOScore",
  "Status",
  "Priority",
  "TechScore",
  "GSC_Clicks",
  "GSC_Impressions",
  "GSC_CTR",
  "GSC_Position",
  "IndexStatus",
  "Title",
  "H1",
  "MainIssues",
  "RecommendedActions",
];
fs.writeFileSync(path.join(OUT, "complete-page-audit.csv"), toCSV(enriched, pageFields));

// ---------- optimized-meta-tags.csv ----------
const metaRecs = [
  {
    PageURL: `${SITE}/services/woocommerce-development.html`,
    CurrentTitle: "WooCommerce Developer | UK & US Store Builds",
    RecommendedTitle: "WooCommerce Developer UK | Custom Stores & Checkout",
    CurrentDescription:
      "Hire a WooCommerce developer for UK and US stores — catalogues, checkout, payments and shipping. Fixed-scope builds. Reply within 24 hours.",
    RecommendedDescription:
      "Need a WooCommerce developer for a UK or US store? Catalogues, checkout, payments and shipping—fixed scope, clear timeline, reply within 24 hours.",
    Reason: "1,052 GSC impressions, 0 clicks, avg position ~77.5 — CTR rewrite + clearer commercial intent",
  },
  {
    PageURL: `${SITE}/services/custom-development.html`,
    CurrentTitle: "Custom WordPress Development Services | Premium Developers",
    RecommendedTitle: "Custom WordPress Development Services | Hire Specialists",
    CurrentDescription: "",
    RecommendedDescription:
      "Custom WordPress development for plugins, workflows and complex site features. UK/US businesses. Clear scope and reply within 24 hours.",
    Reason: "253 impressions, 0 clicks, deep position — strengthen transactional phrasing",
  },
  {
    PageURL: `${SITE}/services/elementor-development.html`,
    CurrentTitle: "",
    RecommendedTitle: "Elementor Developer UK | Custom WordPress Builds",
    CurrentDescription: "",
    RecommendedDescription:
      "Elementor developer for business sites that stay editable and fast. Rebuilds, templates and conversion-focused layouts. Reply within 24 hours.",
    Reason: "Crawled not indexed + 70 impressions — differentiate from WordPress/Divi service pages",
  },
  {
    PageURL: `${SITE}/divi-development/`,
    CurrentTitle: "",
    RecommendedTitle: "Divi Developer UK | Divi Website Builds & Speed Fixes",
    CurrentDescription: "",
    RecommendedDescription:
      "Divi developer for new builds, redesigns and speed work. Clean modules, WooCommerce-ready layouts. Fixed-scope quotes. Reply within 24 hours.",
    Reason: "Crawled not indexed — unique Divi commercial intent vs Elementor/WordPress pages",
  },
  {
    PageURL: `${SITE}/blog/woocommerce-vs-shopify-uk/`,
    CurrentTitle: "WooCommerce vs Shopify UK: Which Platform Wins?",
    RecommendedTitle: "WooCommerce vs Shopify UK (2026): Costs, Control, Fees",
    CurrentDescription: "",
    RecommendedDescription:
      "Compare WooCommerce vs Shopify for UK shops: fees, control, VAT checkout and when hiring a WooCommerce developer makes sense.",
    Reason: "298 impressions, 0 clicks, pos ~76.7 — informational CTR opportunity",
  },
  {
    PageURL: `${SITE}/blog/woocommerce-developer-uk/`,
    CurrentTitle: "",
    RecommendedTitle: "WooCommerce Developer UK: What to Expect & Costs",
    CurrentDescription: "",
    RecommendedDescription:
      "What a WooCommerce developer in the UK actually delivers, typical costs, and when to hire vs DIY. Written by Premium Developers.",
    Reason: "283 impressions, indexed but deep — guide intent; link strongly to service page CTA",
  },
  {
    PageURL: `${SITE}/blog/woocommerce-website-development-guide/`,
    CurrentTitle: "WooCommerce Store Checklist: Features Every UK Shop Needs",
    RecommendedTitle: "WooCommerce Store Checklist UK | Features Before Launch",
    CurrentDescription: "",
    RecommendedDescription:
      "UK WooCommerce store checklist: catalogue, checkout, payments, shipping and SEO basics before you launch or rebuild.",
    Reason: "204 impressions + crawled not indexed — checklist intent must not compete with service page for 'woocommerce developer'",
  },
  {
    PageURL: `${SITE}/services/wordpress-development.html`,
    CurrentTitle: "",
    RecommendedTitle: "WordPress Developer UK | Business Website Development",
    CurrentDescription: "",
    RecommendedDescription:
      "WordPress development for UK and US businesses: new sites, redesigns and Elementor/Divi builds. Fixed scope. Reply within 24 hours.",
    Reason: "Solid relative position (~13) but low clicks — improve CTR while protecting ranking",
  },
  {
    PageURL: `${SITE}/contact`,
    CurrentTitle: "Contact WordPress Developers UK | Premium Developers",
    RecommendedTitle: "Contact Premium Developers | WordPress & WooCommerce",
    CurrentDescription: "",
    RecommendedDescription:
      "Contact Premium Developers for WordPress, WooCommerce or Elementor projects. Tell us your goals—reply within 24 hours.",
    Reason: "Crawled not indexed despite brand clicks on www variant historically — reinforce uniqueness + apex consistency",
  },
];
fs.writeFileSync(
  path.join(OUT, "optimized-meta-tags.csv"),
  toCSV(metaRecs, [
    "PageURL",
    "CurrentTitle",
    "RecommendedTitle",
    "CurrentDescription",
    "RecommendedDescription",
    "Reason",
  ])
);

// ---------- keyword-research.csv (saved KW metrics + GSC queries; no invented volumes) ----------
const savedKw = [
  ["wordpress developer uk", 170, 29, 19.87, "Transactional/Commercial", `${SITE}/services/wordpress-development.html`, "HIGH", "OpenSEO saved keyword"],
  ["elementor wordpress developer", 20, "", "", "Transactional", `${SITE}/services/elementor-development.html`, "MEDIUM", "OpenSEO saved keyword"],
  ["elementor developer", 40, 51, 18.83, "Transactional", `${SITE}/services/elementor-development.html`, "HIGH", "OpenSEO saved keyword"],
  ["custom wordpress website development", 30, 0, "", "Transactional", `${SITE}/services/custom-development.html`, "MEDIUM", "OpenSEO saved keyword"],
  ["wordpress development company in uk", 50, 13, "", "Commercial", `${SITE}/`, "HIGH", "OpenSEO saved keyword"],
  ["wordpress website development agency", 90, 23, 17.44, "Commercial", `${SITE}/`, "HIGH", "OpenSEO saved keyword"],
  ["freelance wordpress developer uk", 110, 54, "", "Transactional", `${SITE}/services/wordpress-development.html`, "MEDIUM", "OpenSEO saved keyword"],
  ["wordpress website maintenance packages", 50, 0, 10.85, "Transactional", `${SITE}/services/maintenance-support.html`, "HIGH", "OpenSEO saved keyword"],
  ["hire dedicated wordpress developers", 20, "", "", "Transactional", `${SITE}/services/wordpress-development.html`, "MEDIUM", "OpenSEO saved keyword"],
  ["wordpress website development service", 140, 23, 30.17, "Transactional", `${SITE}/services/wordpress-development.html`, "HIGH", "OpenSEO saved keyword"],
  ["hire wordpress developer", 110, 21, 8.54, "Transactional", `${SITE}/services/wordpress-development.html`, "HIGH", "OpenSEO saved keyword"],
  ["wordpress website development company", 110, 21, 11.1, "Commercial", `${SITE}/`, "HIGH", "OpenSEO saved keyword"],
  ["website maintenance services", 320, 0, 12.27, "Transactional", `${SITE}/services/maintenance-support.html`, "HIGH", "OpenSEO saved keyword"],
  ["wordpress website price", 90, 16, 5.03, "Commercial Investigation", `${SITE}/blog/wordpress-website-cost-uk-2027/`, "MEDIUM", "OpenSEO saved keyword"],
  ["wordpress website development london", 40, 22, 12.4, "Local/Transactional", `${SITE}/services/wordpress-development.html`, "MEDIUM", "OpenSEO saved keyword"],
  ["woocommerce website development", 50, 38, "", "Transactional", `${SITE}/services/woocommerce-development.html`, "HIGH", "OpenSEO saved keyword"],
  ["woocommerce developer uk", 40, 12, "", "Transactional", `${SITE}/services/woocommerce-development.html`, "CRITICAL", "OpenSEO saved keyword + GSC demand"],
  ["wordpress website cost uk", 10, 7, 1.96, "Informational", `${SITE}/blog/wordpress-website-cost-uk-2027/`, "MEDIUM", "OpenSEO saved keyword"],
  ["woocommerce website development services", 20, "", "", "Transactional", `${SITE}/services/woocommerce-development.html`, "HIGH", "OpenSEO saved keyword"],
  ["wordpress website development", 260, 59, 14.77, "Commercial", `${SITE}/services/wordpress-development.html`, "HIGH", "OpenSEO saved keyword"],
];

const gscQueriesTop = [
  ["woocommerce developer", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Transactional", `${SITE}/services/woocommerce-development.html`, "CRITICAL", "GSC query: 669 impr / 0 clicks / pos 79.9"],
  ["woocommerce development", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Transactional", `${SITE}/services/woocommerce-development.html`, "CRITICAL", "GSC: 147 impr / 0 clicks / pos 75.4"],
  ["woocommerce vs shopify", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Commercial Investigation", `${SITE}/blog/woocommerce-vs-shopify-uk/`, "HIGH", "GSC: 104 impr / 0 clicks / pos 77.8"],
  ["shopify vs woocommerce", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Commercial Investigation", `${SITE}/blog/woocommerce-vs-shopify-uk/`, "HIGH", "GSC: 94 impr / 0 clicks / pos 82.1"],
  ["custom wordpress development services", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Transactional", `${SITE}/services/custom-development.html`, "HIGH", "GSC: 99 impr / 0 clicks / pos 79.9"],
  ["woocommerce developers", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Transactional", `${SITE}/services/woocommerce-development.html`, "HIGH", "GSC: 74 impr / 0 clicks / pos 75.5"],
  ["custom wordpress development", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Transactional", `${SITE}/services/custom-development.html`, "HIGH", "GSC: 62 impr / 0 clicks / pos 62.8"],
  ["woocommerce website development", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Transactional", `${SITE}/services/woocommerce-development.html`, "HIGH", "GSC: 54 impr / 0 clicks / pos 76.3"],
  ["woocommerce development services", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Transactional", `${SITE}/services/woocommerce-development.html`, "HIGH", "GSC: 46 impr / 0 clicks / pos 53.1"],
  ["woo commerce web developer", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Transactional", `${SITE}/services/woocommerce-development.html`, "HIGH", "GSC: 37 impr / 0 clicks / pos 48.9"],
  ["woocommerce developer uk", "40 (saved KW)", "12 (saved KW)", "NOT AVAILABLE", "Transactional", `${SITE}/services/woocommerce-development.html`, "CRITICAL", "GSC: 37 impr / 0 clicks / pos 96.6 + saved vol 40"],
  ["woo commerce developer", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Transactional", `${SITE}/services/woocommerce-development.html`, "HIGH", "GSC: 32 impr / 0 clicks / pos 66.2"],
  ["woocommerce store development", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Transactional", `${SITE}/services/woocommerce-development.html`, "MEDIUM", "GSC: 28 impr"],
  ["wordpress woocommerce development", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Transactional", `${SITE}/services/woocommerce-development.html`, "MEDIUM", "GSC: 28 impr"],
  ["custom wordpress plugin development", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Transactional", `${SITE}/services/custom-wordpress-plugin-development.html`, "MEDIUM", "GSC: 27 impr"],
  ["elementor developer", "40 (saved KW)", "51 (saved KW)", "18.83 (saved KW)", "Transactional", `${SITE}/services/elementor-development.html`, "HIGH", "GSC: 25 impr / pos 79.2"],
  ["wordpress performance", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Informational", `${SITE}/blog/how-to-speed-up-wordpress-website/`, "MEDIUM", "GSC: 24 impr"],
  ["woocommerce web developer", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Transactional", `${SITE}/services/woocommerce-development.html`, "MEDIUM", "GSC: 21 impr"],
  ["elementor developers", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Transactional", `${SITE}/services/elementor-development.html`, "MEDIUM", "GSC: 19 impr"],
  ["premium developers", "NOT AVAILABLE", "NOT AVAILABLE", "NOT AVAILABLE", "Navigational", `${SITE}/`, "LOW", "GSC brand: 1 click / 7 impr / pos 2.0"],
];

const kwRows = [
  ...savedKw.map((k) => ({
    Keyword: k[0],
    SearchVolume: k[1],
    KeywordDifficulty: k[2] === "" ? "NOT AVAILABLE" : k[2],
    Competition: "NOT AVAILABLE",
    SearchIntent: k[4],
    CPC: k[3] === "" ? "NOT AVAILABLE" : `$${k[3]}`,
    TargetPage: k[5],
    Priority: k[6],
    DataSource: k[7],
  })),
  ...gscQueriesTop.map((k) => ({
    Keyword: k[0],
    SearchVolume: k[1],
    KeywordDifficulty: k[2],
    Competition: "NOT AVAILABLE",
    SearchIntent: k[4],
    CPC: k[5].startsWith("http") ? k[3] : k[3],
    TargetPage: k[5],
    Priority: k[6],
    DataSource: k[7],
  })),
];
// fix CPC field mapping for gsc rows - I messed CPC/TargetPage. Rebuild cleanly:
const kwRowsClean = [
  ...savedKw.map((k) => ({
    Keyword: k[0],
    SearchVolume: k[1],
    KeywordDifficulty: k[2] === "" ? "NOT AVAILABLE" : k[2],
    Competition: "NOT AVAILABLE",
    SearchIntent: k[4],
    CPC: k[3] === "" ? "NOT AVAILABLE" : `$${k[3]}`,
    TargetPage: k[5],
    Priority: k[6],
    DataSource: k[7],
  })),
  ...gscQueriesTop.map((k) => ({
    Keyword: k[0],
    SearchVolume: k[1],
    KeywordDifficulty: k[2],
    Competition: "NOT AVAILABLE",
    SearchIntent: k[4],
    CPC: k[3],
    TargetPage: k[5],
    Priority: k[6],
    DataSource: k[7],
  })),
];
fs.writeFileSync(
  path.join(OUT, "keyword-research.csv"),
  toCSV(kwRowsClean, [
    "Keyword",
    "SearchVolume",
    "KeywordDifficulty",
    "Competition",
    "SearchIntent",
    "CPC",
    "TargetPage",
    "Priority",
    "DataSource",
  ])
);

// ---------- keyword-gap ----------
const gaps = [
  {
    Keyword: "woocommerce developer",
    OpportunityType: "Demand without clicks",
    Evidence: "GSC 669 impr / 0 clicks / pos 79.9",
    CurrentTargeting: "Partial via WooCommerce service + blog UK post",
    RecommendedAction: "Own on service page; blog stays informational/local guide",
    SuggestedPage: `${SITE}/services/woocommerce-development.html`,
    Priority: "CRITICAL",
  },
  {
    Keyword: "custom wordpress development services",
    OpportunityType: "Demand without clicks",
    Evidence: "GSC 99 impr / 0 clicks / pos 79.9",
    CurrentTargeting: "custom-development.html",
    RecommendedAction: "Align H1/title exactly; add proof + packages",
    SuggestedPage: `${SITE}/services/custom-development.html`,
    Priority: "HIGH",
  },
  {
    Keyword: "website maintenance services",
    OpportunityType: "Saved KW high volume low KD",
    Evidence: "Saved vol 320 KD 0 CPC $12.27",
    CurrentTargeting: "maintenance-support.html underused in GSC page list",
    RecommendedAction: "Expand maintenance page + target UK packages query",
    SuggestedPage: `${SITE}/services/maintenance-support.html`,
    Priority: "HIGH",
  },
  {
    Keyword: "wordpress website development service",
    OpportunityType: "Saved KW not ranking in top GSC queries",
    Evidence: "Saved vol 140 KD 23 CPC $30.17",
    CurrentTargeting: "wordpress-development.html",
    RecommendedAction: "Build service FAQ + pricing bands; internal links from cost guides",
    SuggestedPage: `${SITE}/services/wordpress-development.html`,
    Priority: "HIGH",
  },
  {
    Keyword: "hire wordpress developer",
    OpportunityType: "Missing dedicated transactional landing angle",
    Evidence: "Saved vol 110 KD 21",
    CurrentTargeting: "Diluted across home + WP service",
    RecommendedAction: "Primary: WP service page; secondary: contact CTA module",
    SuggestedPage: `${SITE}/services/wordpress-development.html`,
    Priority: "HIGH",
  },
  {
    Keyword: "divi developer uk",
    OpportunityType: "GSC visibility weak / page not indexed",
    Evidence: "GSC divi developer uk 4 impr; Divi page crawled-not-indexed",
    CurrentTargeting: "/divi-development/",
    RecommendedAction: "Unique Divi proof + speed case; get indexed",
    SuggestedPage: `${SITE}/divi-development/`,
    Priority: "HIGH",
  },
  {
    Keyword: "elementor developer uk",
    OpportunityType: "GSC + not indexed service page",
    Evidence: "GSC 9 impr pos 88.6; Elementor page crawled-not-indexed",
    CurrentTargeting: "elementor-development.html",
    RecommendedAction: "Differentiate vs WP/Divi; request index after content unique-ification",
    SuggestedPage: `${SITE}/services/elementor-development.html`,
    Priority: "HIGH",
  },
  {
    Keyword: "woocommerce checkout optimization",
    OpportunityType: "Informational rankings opportunity",
    Evidence: "GSC 16 impr pos 49.9 on related queries",
    CurrentTargeting: "improve-woocommerce-checkout blog",
    RecommendedAction: "Expand guide; link to Woo service CTA",
    SuggestedPage: `${SITE}/blog/improve-woocommerce-checkout/`,
    Priority: "MEDIUM",
  },
  {
    Keyword: "wordpress developer london",
    OpportunityType: "Local gap (no city landing page)",
    Evidence: "Saved 'wordpress website development london' vol 40; GSC hire woo london noise",
    CurrentTargeting: "None dedicated",
    RecommendedAction: "Only create /wordpress-developer-london/ if you can serve/prove London delivery—else keep UK-wide",
    SuggestedPage: "NEW PAGE (conditional)",
    Priority: "LOW",
  },
  {
    Keyword: "Competitor SERP entities",
    OpportunityType: "External data required",
    Evidence: "OpenSEO credits=7; domain/backlink/competitor APIs skipped",
    CurrentTargeting: "N/A",
    RecommendedAction: "Run competitor keyword gap when credits available (Ahrefs/Semrush/DataForSEO)",
    SuggestedPage: "N/A",
    Priority: "MEDIUM",
  },
];
fs.writeFileSync(
  path.join(OUT, "keyword-gap-analysis.csv"),
  toCSV(gaps, [
    "Keyword",
    "OpportunityType",
    "Evidence",
    "CurrentTargeting",
    "RecommendedAction",
    "SuggestedPage",
    "Priority",
  ])
);

// ---------- keyword-mapping ----------
const mapping = [
  {
    PrimaryKeyword: "wordpress development company uk",
    SecondaryKeywords: "wordpress website development company; wordpress website development agency",
    TargetPage: `${SITE}/`,
    PageType: "Homepage",
    Intent: "Commercial",
    Notes: "Home already ranks for brand + some company queries (GSC clicks on www/apex transition)",
  },
  {
    PrimaryKeyword: "woocommerce developer",
    SecondaryKeywords: "woocommerce developer uk; woocommerce development services; hire woocommerce developer",
    TargetPage: `${SITE}/services/woocommerce-development.html`,
    PageType: "Service",
    Intent: "Transactional",
    Notes: "Do NOT target same primary on blog guides",
  },
  {
    PrimaryKeyword: "wordpress developer uk",
    SecondaryKeywords: "hire wordpress developer; wordpress website development service",
    TargetPage: `${SITE}/services/wordpress-development.html`,
    PageType: "Service",
    Intent: "Transactional",
    Notes: "Saved KW vol 170 KD 29",
  },
  {
    PrimaryKeyword: "elementor developer",
    SecondaryKeywords: "elementor developer uk; elementor wordpress developer",
    TargetPage: `${SITE}/services/elementor-development.html`,
    PageType: "Service",
    Intent: "Transactional",
    Notes: "Must become indexed first",
  },
  {
    PrimaryKeyword: "divi developer uk",
    SecondaryKeywords: "divi development agency uk; divi expert uk",
    TargetPage: `${SITE}/divi-development/`,
    PageType: "Service",
    Intent: "Transactional",
    Notes: "Must become indexed first",
  },
  {
    PrimaryKeyword: "custom wordpress development services",
    SecondaryKeywords: "custom wordpress development; bespoke wordpress development",
    TargetPage: `${SITE}/services/custom-development.html`,
    PageType: "Service",
    Intent: "Transactional",
    Notes: "Strong GSC impression cluster",
  },
  {
    PrimaryKeyword: "custom wordpress plugin development",
    SecondaryKeywords: "custom plugin development wordpress; wordpress custom plugin development",
    TargetPage: `${SITE}/services/custom-wordpress-plugin-development.html`,
    PageType: "Service",
    Intent: "Transactional",
    Notes: "GSC plugin queries present",
  },
  {
    PrimaryKeyword: "website maintenance services",
    SecondaryKeywords: "wordpress website maintenance packages",
    TargetPage: `${SITE}/services/maintenance-support.html`,
    PageType: "Service",
    Intent: "Transactional",
    Notes: "Highest saved volume opportunity (320)",
  },
  {
    PrimaryKeyword: "woocommerce vs shopify uk",
    SecondaryKeywords: "shopify vs woocommerce; woocommerce vs shopify",
    TargetPage: `${SITE}/blog/woocommerce-vs-shopify-uk/`,
    PageType: "Blog",
    Intent: "Commercial Investigation",
    Notes: "Canonical comparison article; 2027 variant should redirect or differentiate",
  },
  {
    PrimaryKeyword: "how to speed up wordpress website",
    SecondaryKeywords: "speed up wordpress; wordpress performance",
    TargetPage: `${SITE}/blog/how-to-speed-up-wordpress-website/`,
    PageType: "Blog",
    Intent: "Informational",
    Notes: "94 impr; link to speed-performance service",
  },
  {
    PrimaryKeyword: "wordpress website cost uk",
    SecondaryKeywords: "wordpress website price; wordpress development cost uk",
    TargetPage: `${SITE}/blog/wordpress-website-cost-uk-2027/`,
    PageType: "Blog",
    Intent: "Commercial Investigation",
    Notes: "Consolidate older cost URL into this",
  },
  {
    PrimaryKeyword: "woocommerce store checklist",
    SecondaryKeywords: "woocommerce website development guide; features for uk shop",
    TargetPage: `${SITE}/blog/woocommerce-website-development-guide/`,
    PageType: "Blog",
    Intent: "Informational",
    Notes: "Not 'woocommerce developer' — avoid cannibalization",
  },
];
fs.writeFileSync(
  path.join(OUT, "keyword-mapping.csv"),
  toCSV(mapping, [
    "PrimaryKeyword",
    "SecondaryKeywords",
    "TargetPage",
    "PageType",
    "Intent",
    "Notes",
  ])
);

// ---------- issues-and-priorities.csv ----------
const issues = [
  {
    IssueName: "Host consolidation incomplete in Google",
    AffectedURL: "Multiple (GSC still reports www URLs for impressions)",
    ExactProblem: "GSC page report still shows www.premiumdevelopers.co URLs receiving most impressions; case-studies apex URL marked duplicate with www chosen",
    WhyItMatters: "Splits equity/signals during apex migration; confuses canonical selection",
    RecommendedSolution: "Keep www→apex 308; ensure all canonicals/sitemaps/internal links apex-only; use GSC URL Inspection + Change of Address if applicable; monitor until www impressions collapse",
    ImplementationSteps: "1) Grep codebase for www canonical leftovers 2) Resubmit apex sitemap 3) Inspect top www URLs weekly 4) Do not flip host again",
    Priority: "CRITICAL",
    EstimatedDifficulty: "Medium",
  },
  {
    IssueName: "Money pages crawled but not indexed",
    AffectedURL: `${SITE}/services/elementor-development.html; ${SITE}/divi-development/; ${SITE}/contact; ${SITE}/blog/woocommerce-website-development-guide/`,
    ExactProblem: "URL Inspection: Crawled - currently not indexed",
    WhyItMatters: "Pages cannot rank until indexed; Elementor/Divi are core services",
    RecommendedSolution: "Increase uniqueness vs sibling service pages; add internal links from home/services/blog; improve content depth; request indexing after changes",
    ImplementationSteps: "1) Diff Elementor vs WP vs Divi pages for unique copy 2) Add 3–5 contextual internal links each 3) Add FAQ + proof 4) Inspect + request index",
    Priority: "CRITICAL",
    EstimatedDifficulty: "Medium",
  },
  {
    IssueName: "WooCommerce demand with zero CTR",
    AffectedURL: `${SITE}/services/woocommerce-development.html`,
    ExactProblem: "Merged ~1,052 impressions, 0 clicks, avg position ~77.5; query 'woocommerce developer' alone 669 impr",
    WhyItMatters: "Largest organic demand cluster on the site is wasted",
    RecommendedSolution: "On-page rewrite for commercial intent, SERP CTR titles, proof, FAQs, stronger differentiation vs guides",
    ImplementationSteps: "1) Apply recommended title/meta 2) H1 matches primary KW 3) Add pricing bands/process/case proof 4) Demote competing blog targeting",
    Priority: "CRITICAL",
    EstimatedDifficulty: "Medium",
  },
  {
    IssueName: "WooCommerce keyword cannibalization",
    AffectedURL: "Woo service + /blog/woocommerce-developer-uk/ + /blog/woocommerce-website-development-guide/",
    ExactProblem: "Multiple URLs absorbing overlapping commercial Woo impressions",
    WhyItMatters: "Dilutes ranking strength for primary transactional queries",
    RecommendedSolution: "Map developer/development to service; guide/checklist/cost to blogs; cross-link with clear intent",
    ImplementationSteps: "1) Retarget blog titles away from 'hire developer' 2) Service owns transactional terms 3) Internal links reinforce map",
    Priority: "HIGH",
    EstimatedDifficulty: "Low",
  },
  {
    IssueName: "Near-duplicate blog pairs",
    AffectedURL: "wordpress-website-cost-uk vs 2027; maintenance-checklist vs 2027; woocommerce-vs-shopify-uk vs 2027",
    ExactProblem: "Parallel articles covering same intent with year variants",
    WhyItMatters: "Cannibalization and thin differentiation risk",
    RecommendedSolution: "Keep one canonical per intent; 301 the weaker URL or merge content",
    ImplementationSteps: "1) Pick winner by GSC impressions/quality 2) 301 loser 3) Update sitemap/internal links",
    Priority: "HIGH",
    EstimatedDifficulty: "Low",
  },
  {
    IssueName: "Broken sitemap URL referenced nowhere critical but 404 exists historically",
    AffectedURL: `${SITE}/sitemap-0.xml`,
    ExactProblem: "Returns 404 (robots correctly points to sitemap.xml / sitemap-blog.xml / video-sitemap.xml)",
    WhyItMatters: "Low if unused; confusion if old tools still fetch it",
    RecommendedSolution: "Leave 404 or 301 to /sitemap.xml if old references exist in GSC",
    ImplementationSteps: "Check GSC sitemaps UI for failed submissions; remove obsolete",
    Priority: "LOW",
    EstimatedDifficulty: "Easy",
  },
  {
    IssueName: "Work portfolio HTML still on disk",
    AffectedURL: "/work/*.html (several 308 to case-studies)",
    ExactProblem: "Legacy work URLs redirect; some thin; ajj/routhexit remain indexable work URLs",
    WhyItMatters: "Potential duplicate portfolio signals vs case-studies",
    RecommendedSolution: "Keep redirects; ensure only case-studies + intentional work pages in sitemap",
    ImplementationSteps: "Verify sitemap excludes redirected work paths; strengthen case-study content",
    Priority: "MEDIUM",
    EstimatedDifficulty: "Easy",
  },
  {
    IssueName: "Orphan/template blog article.html",
    AffectedURL: `${SITE}/blog/article.html`,
    ExactProblem: "Template-like page; not a real article",
    WhyItMatters: "Low-quality URL if discovered/indexed",
    RecommendedSolution: "noindex or 301 to /blog/; remove from crawl paths",
    ImplementationSteps: "Add robots noindex or Vercel redirect; confirm not in sitemap",
    Priority: "MEDIUM",
    EstimatedDifficulty: "Easy",
  },
  {
    IssueName: "UK/US impression share with near-zero CTR",
    AffectedURL: "Sitewide (GSC country)",
    ExactProblem: "GBR 1166 impr / 11 clicks; USA 818 impr / 0 clicks; PAK brand-heavy clicks",
    WhyItMatters: "Target markets see listings but do not click — title/snippet/intent mismatch + deep positions",
    RecommendedSolution: "CTR-focused titles for money pages; improve rankings via content uniqueness + links",
    ImplementationSteps: "Prioritize Woo/Custom/Elementor/Divi; track CTR weekly in GSC",
    Priority: "HIGH",
    EstimatedDifficulty: "Hard",
  },
  {
    IssueName: "Core Web Vitals field data not verified in this audit",
    AffectedURL: "Sitewide",
    ExactProblem: "No CrUX/PSI field dataset pulled in this run",
    WhyItMatters: "Cannot claim LCP/INP/CLS pass/fail without measurement",
    RecommendedSolution: "Run PageSpeed Insights + GSC CWV report before performance claims",
    ImplementationSteps: "PSI mobile/desktop for home + Woo + WP service; record LCP/INP/CLS",
    Priority: "MEDIUM",
    EstimatedDifficulty: "Easy",
  },
  {
    IssueName: "Backlink / competitor gap data unavailable",
    AffectedURL: "Domain",
    ExactProblem: "OpenSEO project has ~7 credits; backlink overview costs ~50 credits — skipped",
    WhyItMatters: "Cannot quantify referring domains or competitor link gaps",
    RecommendedSolution: "When credits available, run backlinks + competitor keyword gap",
    ImplementationSteps: "get_backlinks_overview + find_serp_competitors for top 5 money KWs",
    Priority: "MEDIUM",
    EstimatedDifficulty: "Easy (data) / Hard (execution)",
  },
  {
    IssueName: "GA4 key events showing 0 in organic overview window",
    AffectedURL: "Sitewide analytics",
    ExactProblem: "GA organic overview 2026-10-29→11-25: 72 sessions, 0 keyEvents",
    WhyItMatters: "Cannot attribute SEO→leads yet; may be tagging/consent/config",
    RecommendedSolution: "Verify GTM key events (generate_lead, form_submit, consultation_click) in GA4 DebugView",
    ImplementationSteps: "Test contact form + consultation CTA; confirm events in GA4",
    Priority: "HIGH",
    EstimatedDifficulty: "Medium",
  },
];
fs.writeFileSync(
  path.join(OUT, "issues-and-priorities.csv"),
  toCSV(issues, [
    "IssueName",
    "AffectedURL",
    "ExactProblem",
    "WhyItMatters",
    "RecommendedSolution",
    "ImplementationSteps",
    "Priority",
    "EstimatedDifficulty",
  ])
);

const criticalIssues = issues.filter((i) => i.Priority === "CRITICAL").length;
const highIssues = issues.filter((i) => i.Priority === "HIGH").length;
const mediumIssues = issues.filter((i) => i.Priority === "MEDIUM").length;
const lowIssues = issues.filter((i) => i.Priority === "LOW").length;

const summary = {
  overallWebsiteSeoScore: overall,
  pagesAnalyzed: enriched.length,
  excellent: byStatus("EXCELLENT"),
  good: byStatus("GOOD"),
  needsImprovement: byStatus("NEEDS IMPROVEMENT"),
  poor: byStatus("POOR"),
  critical: byStatus("CRITICAL"),
  criticalIssues,
  highIssues,
  mediumIssues,
  lowIssues,
  gscWindow: "2026-10-27 to 2026-11-23",
  gaWindow: "2026-10-29 to 2026-11-25 (72 organic sessions, 0 key events)",
  openseoCreditsRemainingNote: "7 credits — paid keyword/domain/backlink APIs not run",
};

fs.writeFileSync(path.join(OUT, "_enriched-summary.json"), JSON.stringify({ summary, lowest: enriched.slice(0, 15) }, null, 2));
fs.writeFileSync(path.join(OUT, "_enriched-pages.json"), JSON.stringify(enriched, null, 2));

console.log(JSON.stringify(summary, null, 2));
console.log("\nLOWEST PAGES:");
enriched.slice(0, 12).forEach((r) => {
  console.log(`${r.SEOScore} ${r.Status} ${r.PageURL} impr=${r.GSC_Impressions}`);
});
