#!/usr/bin/env python3
"""Read-only on-page SEO audit for premiumdevelopers.co local HTML."""
from __future__ import annotations

import csv
import json
import re
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(r"e:\premium developer")
OUT = ROOT / "SEO-AUDIT-REPORT"
EXCLUDE_PARTS = {"node_modules", "SEO-AUDIT-REPORT", ".git", "seo-reports", "content", "admin"}


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.title_parts: list[str] = []
        self.in_title = False
        self.in_script = False
        self.in_style = False
        self.capture_heading: str | None = None
        self.heading_buf: list[str] = []
        self.h1: list[str] = []
        self.h2_count = 0
        self.h3_count = 0
        self.meta: dict[str, str] = {}
        self.og: dict[str, str] = {}
        self.canonical = ""
        self.robots = ""
        self.viewport = ""
        self.json_ld: list[str] = []
        self.img_total = 0
        self.img_bad_alt = 0
        self.internal_links = 0
        self.text_parts: list[str] = []
        self._skip_text = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        a = {k.lower(): (v or "") for k, v in attrs}
        if tag == "title":
            self.in_title = True
        elif tag == "script":
            self.in_script = True
            if a.get("type", "").lower() == "application/ld+json":
                self.capture_heading = "jsonld"
                self.heading_buf = []
        elif tag == "style":
            self.in_style = True
        elif tag == "meta":
            name = (a.get("name") or "").lower()
            prop = (a.get("property") or "").lower()
            content = a.get("content", "")
            if name == "description":
                self.meta["description"] = content
            elif name == "robots":
                self.robots = content
            elif name == "viewport":
                self.viewport = content
            if prop.startswith("og:"):
                self.og[prop] = content
        elif tag == "link" and a.get("rel", "").lower() == "canonical":
            self.canonical = a.get("href", "")
        elif tag == "h1":
            self.capture_heading = "h1"
            self.heading_buf = []
        elif tag == "h2":
            self.h2_count += 1
        elif tag == "h3":
            self.h3_count += 1
        elif tag == "img":
            self.img_total += 1
            if "alt" not in a or not a.get("alt", "").strip():
                self.img_bad_alt += 1
        elif tag == "a":
            href = a.get("href", "")
            if href.startswith("/") or "premiumdevelopers.co" in href:
                self.internal_links += 1
        if tag in {"script", "style", "noscript"}:
            self._skip_text = True

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self.in_title = False
        elif tag == "script":
            self.in_script = False
            if self.capture_heading == "jsonld":
                self.json_ld.append("".join(self.heading_buf))
                self.capture_heading = None
                self.heading_buf = []
            self._skip_text = False
        elif tag == "style":
            self.in_style = False
            self._skip_text = False
        elif tag == "h1" and self.capture_heading == "h1":
            text = re.sub(r"\s+", " ", "".join(self.heading_buf)).strip()
            if text:
                self.h1.append(text)
            self.capture_heading = None
            self.heading_buf = []
        elif tag == "noscript":
            self._skip_text = False

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title_parts.append(data)
        if self.capture_heading:
            self.heading_buf.append(data)
        if not self._skip_text and not self.in_script and not self.in_style:
            self.text_parts.append(data)


def public_url(rel: str) -> str:
    if rel == "index.html":
        return "https://premiumdevelopers.co/"
    if rel == "about.html":
        return "https://premiumdevelopers.co/about"
    if rel == "contact.html":
        return "https://premiumdevelopers.co/contact"
    if rel == "special-offer.html":
        return "https://premiumdevelopers.co/special-offer/"
    if rel.endswith("/index.html"):
        return "https://premiumdevelopers.co/" + rel[: -len("index.html")]
    if rel.startswith("case-studies/") and rel.endswith(".html"):
        slug = Path(rel).stem
        return f"https://premiumdevelopers.co/case-studies/{slug}/"
    return "https://premiumdevelopers.co/" + rel


def schema_types(blocks: list[str]) -> list[str]:
    types: list[str] = []
    for block in blocks:
        for m in re.finditer(r'"@type"\s*:\s*"([^"]+)"', block):
            types.append(m.group(1))
        for m in re.finditer(r'"@type"\s*:\s*\[(.*?)\]', block, re.S):
            for t in re.findall(r'"([^"]+)"', m.group(1)):
                types.append(t)
    return sorted(set(types))


def score_page(rel: str, p: PageParser) -> tuple[int, str, list[str]]:
    issues: list[str] = []
    score = 100
    title = re.sub(r"\s+", " ", "".join(p.title_parts)).strip()
    desc = p.meta.get("description", "").strip()
    words = len(re.findall(r"\b[A-Za-z]{3,}\b", " ".join(p.text_parts)))

    if not title:
        issues.append("Missing title")
        score -= 20
    else:
        if len(title) < 30:
            issues.append(f"Title short ({len(title)})")
            score -= 8
        elif len(title) > 65:
            issues.append(f"Title long ({len(title)})")
            score -= 5

    if not desc:
        issues.append("Missing meta description")
        score -= 15
    else:
        if len(desc) < 70:
            issues.append(f"Meta description short ({len(desc)})")
            score -= 6
        elif len(desc) > 165:
            issues.append(f"Meta description long ({len(desc)})")
            score -= 4

    if not p.h1:
        issues.append("Missing H1")
        score -= 15
    elif len(p.h1) > 1:
        issues.append(f"Multiple H1s ({len(p.h1)})")
        score -= 8

    if p.h2_count == 0 and words > 200:
        issues.append("No H2 headings")
        score -= 5

    if not p.canonical:
        issues.append("Missing canonical")
        score -= 10
    elif "https://www.premiumdevelopers" in p.canonical:
        issues.append("Canonical still points to www")
        score -= 12

    if re.search(r"noindex", p.robots, re.I):
        issues.append(f"robots:{p.robots}")
        score -= 25

    if not p.viewport:
        issues.append("Missing viewport")
        score -= 10

    if not p.json_ld:
        issues.append("No JSON-LD schema")
        score -= 6

    if p.img_total and p.img_bad_alt:
        issues.append(f"Images missing/empty alt: {p.img_bad_alt}/{p.img_total}")
        score -= min(10, 2 * p.img_bad_alt)

    if words < 150 and not re.search(r"privacy|terms|sitemap|article\.html", rel):
        issues.append(f"Thin content (~{words} words)")
        score -= 15
    elif words < 300 and rel.startswith("services/"):
        issues.append(f"Service page light content (~{words} words)")
        score -= 8

    if "og:title" not in p.og:
        issues.append("Missing og:title")
        score -= 2

    if p.internal_links < 3 and not re.search(r"privacy|terms", rel):
        issues.append("Weak internal linking")
        score -= 5

    if rel == "blog/article.html":
        issues.append("Likely template/orphan blog article.html")
        score -= 20
    if rel == "services/divi-development.html":
        issues.append("Duplicate Divi URL (redirects to /divi-development/)")
        score -= 10
    if rel.startswith("work/") and "case-studies" not in rel:
        issues.append("Work page may overlap case-studies URLs")
        score -= 4

    # GSC-informed penalties applied later in enrichment
    score = max(0, min(100, score))
    if score >= 90:
        status = "EXCELLENT"
    elif score >= 75:
        status = "GOOD"
    elif score >= 50:
        status = "NEEDS IMPROVEMENT"
    elif score >= 30:
        status = "POOR"
    else:
        status = "CRITICAL"
    return score, status, issues


def main() -> None:
    files = []
    for path in ROOT.rglob("*.html"):
        if any(part in EXCLUDE_PARTS for part in path.parts):
            continue
        files.append(path)

    rows = []
    for path in sorted(files):
        rel = path.relative_to(ROOT).as_posix()
        raw = path.read_text(encoding="utf-8", errors="ignore")
        parser = PageParser()
        try:
            parser.feed(raw)
        except Exception as exc:  # noqa: BLE001
            rows.append(
                {
                    "File": rel,
                    "PageURL": public_url(rel),
                    "SEOScore": 0,
                    "Status": "CRITICAL",
                    "Title": "",
                    "TitleLen": 0,
                    "MetaDescription": "",
                    "DescLen": 0,
                    "H1": "",
                    "H1Count": 0,
                    "H2Count": 0,
                    "H3Count": 0,
                    "Canonical": "",
                    "Robots": "",
                    "HasSchema": False,
                    "SchemaTypes": "",
                    "WordApprox": 0,
                    "ImgCount": 0,
                    "ImgAltIssues": 0,
                    "InternalLinks": 0,
                    "HasViewport": False,
                    "MainIssues": f"Parse error: {exc}",
                }
            )
            continue

        title = re.sub(r"\s+", " ", "".join(parser.title_parts)).strip()
        desc = parser.meta.get("description", "").strip()
        words = len(re.findall(r"\b[A-Za-z]{3,}\b", " ".join(parser.text_parts)))
        score, status, issues = score_page(rel, parser)
        types = schema_types(parser.json_ld)
        rows.append(
            {
                "File": rel,
                "PageURL": public_url(rel),
                "SEOScore": score,
                "Status": status,
                "Title": title,
                "TitleLen": len(title),
                "MetaDescription": desc,
                "DescLen": len(desc),
                "H1": " | ".join(parser.h1),
                "H1Count": len(parser.h1),
                "H2Count": parser.h2_count,
                "H3Count": parser.h3_count,
                "Canonical": parser.canonical,
                "Robots": parser.robots,
                "HasSchema": bool(parser.json_ld),
                "SchemaTypes": ";".join(types),
                "WordApprox": words,
                "ImgCount": parser.img_total,
                "ImgAltIssues": parser.img_bad_alt,
                "InternalLinks": parser.internal_links,
                "HasViewport": bool(parser.viewport),
                "MainIssues": "; ".join(issues),
            }
        )

    OUT.mkdir(parents=True, exist_ok=True)
    raw_csv = OUT / "_page-audit-raw.csv"
    fields = list(rows[0].keys()) if rows else []
    with raw_csv.open("w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fields)
        w.writeheader()
        for r in sorted(rows, key=lambda x: (x["SEOScore"], x["PageURL"])):
            w.writerow(r)

    summary = {
        "pages": len(rows),
        "by_status": {},
        "www_canonical": sum(1 for r in rows if "www.premiumdevelopers" in r["Canonical"]),
        "missing_schema": sum(1 for r in rows if not r["HasSchema"]),
        "missing_desc": sum(1 for r in rows if not r["MetaDescription"]),
        "lowest": [
            {"score": r["SEOScore"], "status": r["Status"], "url": r["PageURL"], "issues": r["MainIssues"]}
            for r in sorted(rows, key=lambda x: x["SEOScore"])[:20]
        ],
        "highest": [
            {"score": r["SEOScore"], "status": r["Status"], "url": r["PageURL"]}
            for r in sorted(rows, key=lambda x: -x["SEOScore"])[:15]
        ],
    }
    for r in rows:
        summary["by_status"][r["Status"]] = summary["by_status"].get(r["Status"], 0) + 1

    (OUT / "_page-audit-summary.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
