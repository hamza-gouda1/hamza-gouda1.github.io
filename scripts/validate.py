#!/usr/bin/env python3
"""Validate static HTML structure, local assets, accessibility invariants, and JS safety."""

from html.parser import HTMLParser
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent.parent


class PortfolioHTMLParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.tags: list[tuple[str, dict[str, str]]] = []
        self.ids: set[str] = set()
        self.headings_main: list[int] = []
        self.headings_dialog: list[int] = []
        self.in_main = False
        self.in_dialog = False
        self.landmarks: set[str] = set()
        self.inline_handlers: list[str] = []
        self.images: list[dict[str, str]] = []
        self.external_resources: list[str] = []
        self.local_refs: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k: (v if v is not None else "") for k, v in attrs}
        self.tags.append((tag, attr_map))

        if "id" in attr_map and attr_map["id"]:
            self.ids.add(attr_map["id"])

        for k in attr_map:
            if k.lower().startswith("on"):
                self.inline_handlers.append(f"<{tag} {k}=...>")

        if tag == "main":
            self.in_main = True
            self.landmarks.add("main")
        elif tag in ("header", "footer", "nav"):
            self.landmarks.add(tag)
        elif tag == "dialog":
            self.in_dialog = True

        if tag in ("h1", "h2", "h3", "h4", "h5", "h6"):
            level = int(tag[1])
            if self.in_dialog:
                self.headings_dialog.append(level)
            elif self.in_main:
                self.headings_main.append(level)

        if tag == "img":
            self.images.append(attr_map)
            src = attr_map.get("src", "")
            if src and not src.startswith(("http://", "https://", "data:")):
                self.local_refs.append(src)

        if tag == "source":
            srcset = attr_map.get("srcset", "")
            for item in srcset.split(","):
                path = item.strip().split()[0] if item.strip() else ""
                if path and not path.startswith(("http://", "https://", "data:")):
                    self.local_refs.append(path)

        if tag == "link":
            rel = attr_map.get("rel", "")
            href = attr_map.get("href", "")
            if rel in ("stylesheet", "icon"):
                if href.startswith(("http://", "https://")):
                    self.external_resources.append(href)
                elif href:
                    self.local_refs.append(href)

        if tag == "script":
            src = attr_map.get("src", "")
            if src.startswith(("http://", "https://")):
                self.external_resources.append(src)
            elif src:
                self.local_refs.append(src)

    def handle_endtag(self, tag: str) -> None:
        if tag == "main":
            self.in_main = False
        elif tag == "dialog":
            self.in_dialog = False


def fail(msg: str, errors: list[str]) -> None:
    errors.append(msg)


def main() -> int:
    errors: list[str] = []

    index_path = ROOT / "index.html"
    styles_path = ROOT / "styles.css"
    app_path = ROOT / "app.js"
    data_path = ROOT / "data" / "portfolio.js"

    for required in (index_path, styles_path, app_path, data_path, ROOT / "robots.txt", ROOT / "sitemap.xml", ROOT / ".nojekyll"):
        if not required.is_file():
            fail(f"Missing required file: {required.relative_to(ROOT)}", errors)

    if errors:
        for e in errors:
            print(f"ERROR: {e}", file=sys.stderr)
        return 1

    html_text = index_path.read_text(encoding="utf-8")
    css_text = styles_path.read_text(encoding="utf-8")
    app_text = app_path.read_text(encoding="utf-8")
    data_text = data_path.read_text(encoding="utf-8")

    parser = PortfolioHTMLParser()
    parser.feed(html_text)

    # 1. Color scheme meta + zero-FOUC inline script
    color_metas = [a for t, a in parser.tags if t == "meta" and a.get("name") == "color-scheme"]
    if not color_metas or color_metas[0].get("content") != "light dark":
        fail('Missing <meta name="color-scheme" content="light dark">', errors)
    if 'localStorage.getItem("color-scheme")' not in html_text:
        fail("Missing inline FOUC prevention script for color-scheme", errors)

    # 2. Landmarks and skip link
    for lm in ("header", "nav", "main", "footer"):
        if lm not in parser.landmarks:
            fail(f"Missing semantic landmark: <{lm}>", errors)

    skip_links = [a for t, a in parser.tags if t == "a" and a.get("href") == "#content"]
    if not any("skip-link" in a.get("class", "") for a in skip_links):
        fail("Missing skip link to #content", errors)

    # 3. Heading hierarchy
    if parser.headings_main.count(1) != 1:
        fail(f"Expected exactly 1 <h1> in <main>, found {parser.headings_main.count(1)}", errors)
    for prev, curr in zip(parser.headings_main, parser.headings_main[1:]):
        if curr > prev + 1:
            fail(f"Skipped heading level in <main>: h{prev} -> h{curr}", errors)
    if parser.headings_dialog != [1]:
        fail(f"Expected single <h1> in <dialog>, found {parser.headings_dialog}", errors)

    # 4. Native <dialog> checks
    dialogs = [a for t, a in parser.tags if t == "dialog"]
    if len(dialogs) != 1:
        fail(f"Expected 1 <dialog>, found {len(dialogs)}", errors)
    else:
        dlg = dialogs[0]
        if dlg.get("id") != "detail-dialog":
            fail("Dialog must have id='detail-dialog'", errors)
        if dlg.get("closedby") != "any":
            fail("Dialog must have closedby='any'", errors)
        if "role" in dlg or "aria-modal" in dlg:
            fail("Native <dialog> must not set role='dialog' or aria-modal", errors)
        if dlg.get("aria-labelledby") != "dialog-title":
            fail("Dialog must reference aria-labelledby='dialog-title'", errors)

    # 5. Flagship & commercial anchor IDs
    expected_slugs = [
        "birdseye",
        "lex-suprema",
        "bordeaux-gnome",
        "espial",
        "hippocrene",
        "asusius",
        "rtl8852ce-bt-coex",
        "gaze-turbo",
        "fabrika",
        "stage-hub",
        "k2501-carlauncher",
    ]
    for slug in expected_slugs:
        if slug not in parser.ids:
            fail(f"Missing flagship anchor ID #{slug}", errors)
    if not (ROOT / "assets" / "Hamza_Gouda_CV.pdf").is_file():
        fail("Missing assets/Hamza_Gouda_CV.pdf", errors)

    # 6. Images & LCP attributes
    lcp_found = False
    for img in parser.images:
        src = img.get("src", "")
        if "alt" not in img:
            fail(f"Image missing alt attribute: {src}", errors)
        if not img.get("width") or not img.get("height"):
            fail(f"Image missing explicit width/height: {src}", errors)
        if src == "assets/asusius-ui.jpg" and img.get("fetchpriority") == "high" and img.get("loading") == "eager":
            lcp_found = True
    if not lcp_found:
        fail("Hero LCP image (assets/asusius-ui.jpg) must set fetchpriority='high' and loading='eager'", errors)

    # 7. Inline handlers, innerHTML, external CDNs
    if parser.inline_handlers:
        fail(f"Disallowed inline event handlers found: {parser.inline_handlers}", errors)
    if parser.external_resources:
        fail(f"Disallowed external script/stylesheet/icon resources: {parser.external_resources}", errors)
    if re.search(r"\.\s*(innerHTML|outerHTML|insertAdjacentHTML)\b", app_text) or re.search(r"\.\s*(innerHTML|outerHTML|insertAdjacentHTML)\b", data_text):
        fail("Disallowed HTML string injection API detected in JS modules", errors)
    if re.search(r"https?://", css_text):
        fail("Disallowed external URL found in styles.css", errors)

    # 8. Verify all local asset paths exist (HTML, CSS url(), portfolio.js)
    css_urls = re.findall(r'url\(["\']?([^"\')]+)["\']?\)', css_text)
    data_assets = re.findall(r'assets/[A-Za-z0-9._/-]+', data_text)
    all_refs = set(parser.local_refs + css_urls + data_assets)
    for rel in sorted(all_refs):
        target = ROOT / rel
        if not target.is_file() or target.stat().st_size == 0:
            fail(f"Missing or empty referenced asset: {rel}", errors)

    # 9. Verify in-page anchor targets exist
    for _, attrs in parser.tags:
        href = attrs.get("href", "")
        if href.startswith("#") and len(href) > 1:
            target_id = href[1:]
            if target_id not in parser.ids:
                fail(f"Broken in-page anchor link #{target_id}", errors)

    if errors:
        for e in errors:
            print(f"ERROR: {e}", file=sys.stderr)
        return 1

    print(
        f"OK: validated {len(all_refs)} local assets, {len(parser.images)} images, "
        f"{len(expected_slugs)} flagship anchors, heading hierarchy, native <dialog>, and zero-CDN/innerHTML policy."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
