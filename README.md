# hamza-gouda1.github.io

Static engineering portfolio for **Hamza Gouda** — Systems, Linux Desktop & Applied AI Engineer (Cairo · Bilingual EN/AR · Available for Remote Contracts).

## Architecture

- Zero build step, zero external CDNs, zero trackers, and zero `innerHTML` on dynamic DOM nodes.
- **2-state theme toggle** (`System default` / `Opposite override`) with `<meta name="color-scheme" content="light dark">`, inline FOUC guard, `light-dark()` + `@media (prefers-color-scheme: dark)` + `:has()` fallback tokens.
- **Native `<dialog closedby="any">`** modal architecture inspector with `<form method="dialog">` close control and pointer-bounding-box backdrop dismissal fallback.
- **Flagship systems** (`#bordeaux-gnome`, `#espial`, `#hippocrene`, `#asusius`, `#rtl8852ce-bt-coex`, `#gaze-turbo`), 5 sanitized applied AI & client case studies, and 3 consulting engagement tracks backed by `data/portfolio.js`.

## Local Preview & Validation

```sh
python3 -m http.server 8080
node --check app.js data/portfolio.js
python3 scripts/validate.py
```

## License

[MIT](LICENSE)
