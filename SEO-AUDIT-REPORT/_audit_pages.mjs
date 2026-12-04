#!/usr/bin/env node
import fs from "fs";
import path from "path";

const ROOT = "e:\\premium developer";
const OUT = path.join(ROOT, "SEO-AUDIT-REPORT");
const EXCLUDE = new Set([
  "node_modules",
  "SEO-AUDIT-REPORT",
  ".git",
  "seo-reports",
  "content",
  "admin",
]);

function walk(dir, files = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (EXCLUDE.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, files);
    else if (ent.name.endsWith(".html")) files.push(full);
  }
  return files;
}

function stripTags(s) {
  return s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function meta(html, name) {
  const re1 = new RegExp(
    `<meta\\s+[^>]*name=["']${name}["'][^>]*content=["']([^"']*)["']`,
    "i"
  );
  const re2 = new RegExp(
    `<meta\\s+[^>]*content=["']([^"']*)["'][^>]*name=["']${name}["']`,
    "i"
  );
  const m = html.match(re1) || html.match(re2);
  return m ? m[1].replace(/\s+/g, " ").trim() : "";
}

function prop(html, property) {
  const re1 = new RegExp(
    `<meta\\s+[^>]*property=["']${property}["'][^>]*content=["']([^"']*)["']`,
    "i"
  );
  const re2 = new RegExp(
    `<meta\\s+[^>]*content=["']([^"']*)["'][^>]*property=["']${property}["']`,
    "i"
  );
  const m = html.match(re1) || html.match(re2);
  return m ? m[1].replace(/\s+/g, " ").trim() : "";
}

function publicUrl(rel) {
  if (rel === "index.html") return "https://premiumdevelopers.co/";
  if (rel === "about.html") return "https://premiumdevelopers.co/about";
  if (rel === "contact.html") return "https://premiumdevelopers.co/contact";
  if (rel === "special-offer.html")
    return "https://premiumdevelopers.co/special-offer/";
  if (rel.endsWith("/index.html"))
    return "https://premiumdevelopers.co/" + rel.slice(0, -"index.html".length);
  if (rel.startsWith("case-studies/") && rel.endsWith(".html")) {
    const slug = path.basename(rel, ".html");
    return `https://premiumdevelopers.co/case-studies/${slug}/`;
  }
  return "https://premiumdevelopers.co/" + rel;
}

function schemaTypes(html) {
  const types = new Set();
  for (const m of html.matchAll(/"@type"\s*:\s*"([^"]+)"/g)) types.add(m[1]);
  return [...types].sort();
}

function approxWords(html) {
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  return (text.match(/\b[A-Za-z]{3,}\b/g) || []).length;
}

function scorePage(rel, data) {
  const issues = [];
  let score = 100;
  const { title, desc, h1s, h2Count, canonical, robots, viewport, hasSchema, imgTotal, imgBadAlt, internalLinks, words } = data;

  if (!title) {
    issues.push("Missing title");
    score -= 20;
  } else if (title.length < 30) {
    issues.push(`Title short (${title.length})`);
    score -= 8;
  } else if (title.length > 65) {
    issues.push(`Title long (${title.length})`);
    score -= 5;
  }

  if (!desc) {
    issues.push("Missing meta description");
    score -= 15;
  } else if (desc.length < 70) {
    issues.push(`Meta description short (${desc.length})`);
    score -= 6;
  } else if (desc.length > 165) {
    issues.push(`Meta description long (${desc.length})`);
    score -= 4;
  }

  if (!h1s.length) {
    issues.push("Missing H1");
    score -= 15;
  } else if (h1s.length > 1) {
    issues.push(`Multiple H1s (${h1s.length})`);
    score -= 8;
  }

  if (h2Count === 0 && words > 200) {
    issues.push("No H2 headings");
    score -= 5;
  }

  if (!canonical) {
    issues.push("Missing canonical");
    score -= 10;
  } else if (canonical.includes("https://www.premiumdevelopers")) {
    issues.push("Canonical still points to www");
    score -= 12;
  }

  if (/noindex/i.test(robots)) {
    issues.push(`robots:${robots}`);
    score -= 25;
  }

  if (!viewport) {
    issues.push("Missing viewport");
    score -= 10;
  }

  if (!hasSchema) {
    issues.push("No JSON-LD schema");
    score -= 6;
  }

  if (imgTotal && imgBadAlt) {
    issues.push(`Images missing/empty alt: ${imgBadAlt}/${imgTotal}`);
    score -= Math.min(10, 2 * imgBadAlt);
  }

  if (words < 150 && !/privacy|terms|sitemap|article\.html/.test(rel)) {
    issues.push(`Thin content (~${words} words)`);
    score -= 15;
  } else if (words < 300 && rel.startsWith("services/")) {
    issues.push(`Service page light content (~${words} words)`);
    score -= 8;
  }

  if (!prop(data.html, "og:title") && !data.ogTitle) {
    // handled via data.ogTitle below
  }
  if (!data.ogTitle) {
    issues.push("Missing og:title");
    score -= 2;
  }

  if (internalLinks < 3 && !/privacy|terms/.test(rel)) {
    issues.push("Weak internal linking");
    score -= 5;
  }

  if (rel === "blog/article.html") {
    issues.push("Likely template/orphan blog article.html");
    score -= 20;
  }
  if (rel === "services/divi-development.html") {
    issues.push("Duplicate Divi URL (redirects to /divi-development/)");
    score -= 10;
  }
  if (rel.startsWith("work/")) {
    issues.push("Work page may overlap case-studies URLs");
    score -= 4;
  }

  score = Math.max(0, Math.min(100, score));
  let status = "CRITICAL";
  if (score >= 90) status = "EXCELLENT";
  else if (score >= 75) status = "GOOD";
  else if (score >= 50) status = "NEEDS IMPROVEMENT";
  else if (score >= 30) status = "POOR";
  return { score, status, issues };
}

const files = walk(ROOT);
const rows = [];

for (const full of files) {
  const rel = path.relative(ROOT, full).split(path.sep).join("/");
  const html = fs.readFileSync(full, "utf8");
  const titleM = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleM ? stripTags(titleM[1]) : "";
  const desc = meta(html, "description");
  const robots = meta(html, "robots");
  const viewport = meta(html, "viewport");
  const canM =
    html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i) ||
    html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
  const canonical = canM ? canM[1].trim() : "";
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
    stripTags(m[1])
  ).filter(Boolean);
  const h2Count = (html.match(/<h2[\s>]/gi) || []).length;
  const h3Count = (html.match(/<h3[\s>]/gi) || []).length;
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)];
  let imgBadAlt = 0;
  for (const img of imgs) {
    const tag = img[0];
    const altM = tag.match(/\balt=["']([^"']*)["']/i);
    if (!altM || !altM[1].trim()) imgBadAlt += 1;
  }
  const hasSchema = /application\/ld\+json/i.test(html);
  const types = schemaTypes(html);
  const words = approxWords(html);
  const internalLinks = (
    html.match(/href=["'](\/|https?:\/\/(www\.)?premiumdevelopers\.co)[^"']*["']/gi) ||
    []
  ).length;
  const ogTitle = prop(html, "og:title");
  const { score, status, issues } = scorePage(rel, {
    title,
    desc,
    h1s,
    h2Count,
    canonical,
    robots,
    viewport,
    hasSchema,
    imgTotal: imgs.length,
    imgBadAlt,
    internalLinks,
    words,
    ogTitle,
    html,
  });

  rows.push({
    File: rel,
    PageURL: publicUrl(rel),
    SEOScore: score,
    Status: status,
    Title: title,
    TitleLen: title.length,
    MetaDescription: desc,
    DescLen: desc.length,
    H1: h1s.join(" | "),
    H1Count: h1s.length,
    H2Count: h2Count,
    H3Count: h3Count,
    Canonical: canonical,
    Robots: robots,
    HasSchema: hasSchema,
    SchemaTypes: types.join(";"),
    WordApprox: words,
    ImgCount: imgs.length,
    ImgAltIssues: imgBadAlt,
    InternalLinks: internalLinks,
    HasViewport: Boolean(viewport),
    MainIssues: issues.join("; "),
  });
}

rows.sort((a, b) => a.SEOScore - b.SEOScore || a.PageURL.localeCompare(b.PageURL));

const fields = Object.keys(rows[0] || {});
const csvLines = [
  fields.join(","),
  ...rows.map((r) =>
    fields
      .map((f) => {
        const v = String(r[f] ?? "");
        return `"${v.replace(/"/g, '""')}"`;
      })
      .join(",")
  ),
];
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "_page-audit-raw.csv"), csvLines.join("\n"), "utf8");

const byStatus = {};
for (const r of rows) byStatus[r.Status] = (byStatus[r.Status] || 0) + 1;
const summary = {
  pages: rows.length,
  by_status: byStatus,
  www_canonical: rows.filter((r) => r.Canonical.includes("www.premiumdevelopers")).length,
  missing_schema: rows.filter((r) => !r.HasSchema).length,
  missing_desc: rows.filter((r) => !r.MetaDescription).length,
  avg_score: Math.round(rows.reduce((s, r) => s + r.SEOScore, 0) / (rows.length || 1)),
  lowest: rows.slice(0, 20).map((r) => ({
    score: r.SEOScore,
    status: r.Status,
    url: r.PageURL,
    issues: r.MainIssues,
  })),
  highest: [...rows]
    .sort((a, b) => b.SEOScore - a.SEOScore)
    .slice(0, 15)
    .map((r) => ({ score: r.SEOScore, status: r.Status, url: r.PageURL, title: r.Title })),
};
fs.writeFileSync(path.join(OUT, "_page-audit-summary.json"), JSON.stringify(summary, null, 2));
console.log(JSON.stringify(summary, null, 2));
