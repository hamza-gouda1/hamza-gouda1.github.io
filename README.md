# hamza-gouda1.github.io

Static engineering portfolio for **Hamza Gouda** — Systems, Rust & AI Infrastructure Engineer (Cairo · Bilingual EN/AR · Available for Remote Contracts).

## Architecture

- Zero build step, zero external CDNs, zero trackers, and zero `innerHTML` / `outerHTML` / `insertAdjacentHTML` on dynamic DOM nodes.
- **Instant Morning / Night theme toggle** using `data-theme` + `<meta name="color-scheme" content="light dark">`, inline FOUC guard, `light-dark()` tokens, and a gliding celestial switch in `ui-core.js`.
- **5-link navigation rail** (`Work`, `Research`, `Case Studies`, `Upstream`, `Contact`) with a gliding scroll-spy indicator, responsive mobile menu (`<= 800px`), and `Ctrl+K` / `⌘K` command palette.
- **Native `<dialog closedby="any">`** slide-over dossier inspector with `<form method="dialog">` close control, interactive mechanism traces, and pointer-bounding-box backdrop dismissal fallback.
- **Portfolio sections**: 9 `#work` projects (including `#k2501-carlauncher`), 2 `#research` tracks (`#birdseye`, `#lex-suprema`) + methodology strip, 3 long-form engineering Case Studies (`/writing/*/`), 22 verified upstream PR breakdowns (`/prs/`), and 4 bounded engagement tracks backed by `data/portfolio.js` and `data/prs.js`.

## Local Preview & Validation

```sh
python3 -m http.server 8080
node --check ui-core.js app.js data/portfolio.js data/prs.js prs/pr-page.js writing/article.js
python3 scripts/validate.py
```

## License

[MIT](LICENSE)
