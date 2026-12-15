export const PROFILE = {
  name: "Hamza Gouda",
  handle: "hamza-gouda1",
  role: "Systems, Linux Desktop & Applied AI Engineer",
  location: "Cairo, Egypt",
  languages: "Bilingual EN / AR",
  availability: "Available for Remote Contracts & Sprint Builds",
  email: "hraafat357@gmail.com",
  cvUrl: "assets/Hamza_Gouda_CV.pdf",
  github: "https://github.com/hamza-gouda1",
  linkedin: "https://www.linkedin.com/in/hamzagouda/",
  siteUrl: "https://hamza-gouda1.github.io/"
};

export const FILTER_CATEGORIES = [
  { id: "all", label: "All Work" },
  { id: "ai-mcp", label: "Applied AI & MCP" },
  { id: "rust-systems", label: "Rust & Kernel" },
  { id: "linux-desktop", label: "GTK4 & GNOME" },
  { id: "commercial", label: "Commercial Web" }
];

export const FLAGSHIP_PROJECTS = [
  {
    slug: "birdseye",
    title: "BirdSeye",
    version: "Private R&D",
    eyebrow: "Applied AI · LLM Evaluation & Fine-Tuning",
    captionStat: "~110k LOC Python · 2,600+ tests · Qwen3-4B SFT/KTO LoRA · 225-essay benchmark",
    summary:
      "Multi-rubric LLM essay evaluation pipeline pairing strict rubric/prompt/model hash provenance with Qwen3-4B SFT and KTO LoRA fine-tuning locked behind a pre-registered 225-essay benchmark.",
    categories: ["ai-mcp"],
    stack: ["Python (~110k LOC)", "PyTorch / LoRA", "SFT + KTO", "2,600+ Tests", "Provenance Hashing"],
    media: {
      webp: "assets/art-birdseye.webp",
      fallback: "assets/art-birdseye.jpg",
      width: 1200,
      height: 750,
      alt: "Overhead editorial photograph of oiled walnut desk, cotton essay sheets, fountain pen, and etched brass bullseye calibration lens"
    },
    metrics: [
      { label: "Codebase Scale", value: "~110k LOC" },
      { label: "Automated Tests", value: "2,600+ pass" },
      { label: "Model Alignment", value: "Qwen3-4B SFT/KTO" },
      { label: "Eval Protocol", value: "225-essay gate" },
      { label: "Reproducibility", value: "Hash provenance" },
      { label: "Visibility", value: "Private research" }
    ],
    highlights: [
      "Deterministic rubric, prompt, and model hash provenance guarantees repeatable evaluation across checkpoints.",
      "Combines supervised fine-tuning (SFT) and Kahneman-Tversky Optimization (KTO) LoRA stages on Qwen3-4B.",
      "Gated behind a pre-registered 225-essay grading benchmark and 2,600+ automated unit and integration tests."
    ],
    architecture:
      "Separates immutable rubric/prompt versioning from asynchronous grading workers and offline statistical agreement checks so score shifts are traced directly to weight or prompt deltas.",
    links: [
      { label: "Request Walkthrough", url: "mailto:hraafat357@gmail.com?subject=BirdSeye%20Architecture%20Walkthrough" }
    ]
  },
  {
    slug: "lex-suprema",
    title: "Lex Suprema",
    version: "Venture R&D",
    eyebrow: "Applied AI · Arabic Legal GraphRAG",
    captionStat: "Egyptian Legislation · Neo4j Knowledge Graph · Hybrid Retrieval · Citation Validator",
    summary:
      "Bilingual Arabic legal research architecture over Egyptian statutes and rulings combining Neo4j statutory graphs, hybrid vector/BM25 retrieval, reranking, and a deterministic article-citation gate.",
    categories: ["ai-mcp"],
    stack: ["Neo4j GraphRAG", "Hybrid Vector + BM25", "Reranking", "Citation Validator", "Arabic NLP"],
    media: {
      webp: "assets/art-lex-suprema.webp",
      fallback: "assets/art-lex-suprema.jpg",
      width: 1200,
      height: 750,
      alt: "Warm studio composition of balanced brass scales and bound statutory volumes"
    },
    metrics: [
      { label: "Graph Engine", value: "Neo4j statutes" },
      { label: "Retrieval", value: "Hybrid Vector+BM25" },
      { label: "Safety Gate", value: "0 ungrounded cites" },
      { label: "Corpus Focus", value: "Egyptian law (AR)" },
      { label: "Ranking", value: "Cross-encoder rerank" },
      { label: "Status", value: "Active prototype" }
    ],
    highlights: [
      "Models statutory amendments, article cross-references, and judicial hierarchy directly inside Neo4j.",
      "Pairs hybrid dense/lexical Arabic retrieval with deterministic verification that rejects ungrounded article citations before response emission."
    ],
    architecture:
      "Treats retrieval and verification as a hard contract boundary: every generated legal claim must resolve to an exact indexed statutory article node in the graph before rendering.",
    links: [
      { label: "Request Pilot / Demo", url: "mailto:hraafat357@gmail.com?subject=Lex%20Suprema%20Demo%20Request" }
    ]
  },
  {
    slug: "asusius",
    title: "Asusius",
    version: "v1.5.1",
    eyebrow: "Pure-Rust Hardware Cockpit · GTK4 + polkit + MCP",
    captionStat: "~6.2 MiB daemon · 0.00% idle CPU · ~38.4–44.5 MiB GUI PSS · 2,549 cargo test cases · 105/105 Mutter QA",
    summary:
      "Full ASUS TUF/ROG Linux hardware suite in 100% pure Rust: ultra-lean daemon (~6.2 MiB RSS, 0.00% idle CPU), 21-page Bordeaux Precision Instrument Panel GTK4/Libadwaita UI (~38.4–44.5 MiB PSS replacing 314 MiB Python), 311 KiB forbid(unsafe_code) polkit helper, custom presets, AC/battery refresh switching, interactive rule simulator, and approval-gated MCP server.",
    categories: ["rust-systems", "linux-desktop", "ai-mcp"],
    stack: ["Rust Workspace", "GTK 4 / Libadwaita", "polkit Helper", "GNOME Quick Settings", "MCP Server", "SLSA CI"],
    media: {
      webp: "assets/asusius-ui.webp",
      fallback: "assets/asusius-ui.jpg",
      width: 1200,
      height: 750,
      alt: "Asusius v1.5.1 Bordeaux Precision Instrument Panel GTK4 dashboard showing live CPU, Memory, RTX 5050, fan speeds, and telemetry sparklines"
    },
    metrics: [
      { label: "Daemon Footprint", value: "~6.2 MiB · 0.00% CPU" },
      { label: "Pure-Rust GUI", value: "~38.4–44.5 MiB PSS" },
      { label: "Automated Tests", value: "2,549 cargo cases · 429 GJS" },
      { label: "Wayland UI QA", value: "105/105 Mutter pass" },
      { label: "GPU Isolation", value: "0 NVIDIA FDs" },
      { label: "MCP Ratings", value: "Serverdex #2 · Grade A" }
    ],
    highlights: [
      "21-page Bordeaux Precision Instrument Panel GTK4/Libadwaita UI (~38.4–44.5 MiB PSS, 0.00 MiB SwapPss) verified across 105/105 headless Mutter geometry, collision, and 390 px @ 1.25x layout checks.",
      "Background daemon runs at ~6.2 MiB RSS and 0.00% idle CPU with D3cold-safe telemetry, Wake-Culprit Detector, ownership-tagged preset restore, and Happy Eyeballs APT preflight.",
      "Includes custom power preset editor, AC/battery automatic refresh rate switching, battery profile efficiency & wear trend analytics, interactive rule simulator, and a 311 KiB forbid(unsafe_code) polkit helper.",
      "Live on PyPI, Official MCP Registry, Serverdex (#2/445 IoT & Devices, Grade A), mcprush (Grade A), Glama, and mcpservers.org."
    ],
    architecture:
      "Strict six-crate Rust separation (`asusius-core`, `asusius-sys`, `asusius-helper`, `asusiusd`, `asusius-cli`, `asusius-gui`) with zero unsafe code in GUI and privileged crates, atomic ConfigPatch writes, and shared IPC state.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/asusius" },
      { label: "Releases (v1.5.1)", url: "https://github.com/hamza-gouda1/asusius/releases" },
      { label: "Changelog", url: "https://github.com/hamza-gouda1/asusius/blob/main/CHANGELOG.md" },
      { label: "Serverdex (#2/445 · Grade A)", url: "https://serverdex.io/server/io-github-hamza-gouda1-asusius" },
      { label: "mcprush (Grade A)", url: "https://mcprush.com/hamza-gouda1/asusius-mcp" },
      { label: "PyPI", url: "https://pypi.org/project/asusius/" },
      { label: "Glama", url: "https://glama.ai/mcp/servers/hamza-gouda1/asusius" },
      { label: "mcpservers.org", url: "https://mcpservers.org/servers/hamza-gouda1/asusius" }
    ]
  },
  {
    slug: "rtl8852ce-bt-coex",
    title: "RTL8852CE BT Coexistence",
    version: "v2.0.0",
    eyebrow: "Linux Kernel · rtw89 Firmware Boundary",
    captionStat: "35/35 FW rejections isolated · 98–100% A2DP under 25 Mbit/s load · 7 kernel patches",
    summary:
      "Instrumented the Linux rtw89 driver across 37,149 packets to isolate why Realtek RTL8852CE firmware rejected 35/35 stock SET_CX_POLICY commands, lifting Bluetooth A2DP from 0–27% to 98–100% under 25 Mbit/s Wi-Fi load.",
    categories: ["rust-systems"],
    stack: ["Linux Kernel C", "rtw89 / H2C", "checkpatch --strict", "BlueZ / A2DP", "DKMS", "mainline v7.3+"],
    media: {
      webp: "assets/art-rtl8852ce.webp",
      fallback: "assets/art-rtl8852ce.jpg",
      width: 1200,
      height: 750,
      alt: "Precision watchmaking balance wheel macro representing synchronized Wi-Fi and Bluetooth timing"
    },
    metrics: [
      { label: "FW Failures Found", value: "35 / 35 H2C" },
      { label: "2.4 GHz A2DP", value: "0% -> 100%" },
      { label: "5 GHz A2DP", value: "27% -> 98%" },
      { label: "Trace Capture", value: "37,149 packets" },
      { label: "Kernel Patches", value: "7 checkpatch clean" },
      { label: "Verification", value: "mainline v7.3+" }
    ],
    highlights: [
      "Isolated exact SET_CX_POLICY firmware parameter rejections inside rtw89 instead of guessing userspace workarounds.",
      "Authored 7 checkpatch --strict clean patches plus a standalone linux-wireless RFC verified against mainline v7.3+."
    ],
    architecture:
      "Aligns driver-dispatched H2C coexistence bitfields with vendor firmware validation expectations while guarding Bluetooth AFH/AAC scheduling against Wi-Fi burst starvation.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/rtl8852ce-bt-coex" },
      { label: "Root-Cause Analysis", url: "https://github.com/hamza-gouda1/rtl8852ce-bt-coex/blob/main/docs/ROOT-CAUSE.md" },
      { label: "Release v2.0.0", url: "https://github.com/hamza-gouda1/rtl8852ce-bt-coex/releases/tag/v2.0.0" }
    ]
  },
  {
    slug: "gaze-turbo",
    title: "gaze-turbo",
    version: "v0.6.1-turbo.1",
    eyebrow: "Rust Biometric Latency · 5 Merged Upstream PRs",
    captionStat: "5 PRs merged in GunduLabs/gaze · 325 ms single-frame PAM · −68.6% VSZ · 23/23 doctor",
    summary:
      "Turned Linux V4L2/ONNX IR face-unlock profiling into 5 merged upstream PRs in GunduLabs/gaze (#1099–#1102, #1119), cutting unlock latency from 537.3 ms stock to 325.0 ms single-frame and shrinking daemon VSZ by 68.6%.",
    categories: ["rust-systems", "ai-mcp"],
    stack: ["Rust", "V4L2 mmap GREY", "ONNX Runtime", "Linux PAM", "systemd / D-Bus", "23/23 doctor"],
    media: {
      webp: "assets/art-gaze.webp",
      fallback: "assets/art-gaze.jpg",
      width: 1200,
      height: 750,
      alt: "Low-key chiaroscuro portrait swept by an 850 nm ruby-crimson horizontal infrared scan band revealing monochrome eye clarity"
    },
    metrics: [
      { label: "Upstream PRs", value: "5 merged" },
      { label: "Default PAM", value: "415.5 ms" },
      { label: "Single-Frame PAM", value: "325.0 ms" },
      { label: "Daemon VSZ", value: "−68.6% (263 MiB)" },
      { label: "Warm CLI p50", value: "323.0 ms" },
      { label: "Self-Checks", value: "23/23 pass" }
    ],
    highlights: [
      "Moved ONNX Runtime sessions to lazy shared pools (#1099), reused scratch tensors cleanly (#1100), parallelized D-Bus/PipeWire probes (#1101), added direct V4L2 GREY mmap (#1102), and wake pre-warm (#1119).",
      "Synced atop upstream v0.6.1 with zero security regressions and full 23/23 gaze doctor verification."
    ],
    architecture:
      "Eliminates cold-start ONNX session construction, redundant BGR-to-RGB format conversions on native monochrome IR streams, and serialized D-Bus probing along the interactive PAM critical path.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/gaze-turbo" },
      { label: "Upstream GunduLabs/gaze", url: "https://github.com/GunduLabs/gaze" },
      { label: "Measured Benchmarks", url: "https://github.com/hamza-gouda1/gaze-turbo#measured-benchmarks" }
    ]
  },
  {
    slug: "espial",
    title: "Espial",
    version: "v0.3.1",
    eyebrow: "AI Quota Telemetry & Hardened MCP · Rust",
    captionStat: "2.11 MiB stripped · 0 unsafe · 53 crates · crates.io + Glama + mcpservers.org",
    summary:
      "Live multi-account AI subscription quota monitor across Codex, Claude, Antigravity, and Z.ai shipped as a 2.11 MiB zero-unsafe Rust binary with a hardened read-only stdio MCP server and zero-polling GNOME extension.",
    categories: ["rust-systems", "ai-mcp", "linux-desktop"],
    stack: ["Rust", "MCP (stdio)", "GTK 4", "GNOME Shell 45–49", "0 unsafe", "crates.io"],
    media: {
      webp: "assets/espial-ui.webp",
      fallback: "assets/espial-ui.jpg",
      width: 1200,
      height: 750,
      alt: "Venetian ochre watchtower circular travertine oculus with a brushed champagne-brass spyglass telescope angled downward scanning a golden-hour sea"
    },
    metrics: [
      { label: "Stripped Binary", value: "2.11 MiB" },
      { label: "Memory Safety", value: "0 unsafe" },
      { label: "Locked Graph", value: "53 crates" },
      { label: "GNOME Shell", value: "45–49 (0-poll)" },
      { label: "MCP Surface", value: "Read-only stdio" },
      { label: "Supply Chain", value: "crates.io + SLSA" }
    ],
    highlights: [
      "Published on crates.io, Glama, and mcpservers.org with strict input sanitization, bounded output, and rate-limited read-only stdio MCP tools.",
      "Zero-polling GNOME Shell extension listens cleanly to D-Bus/file signals with espial doctor diagnostics."
    ],
    architecture:
      "Three-layer Rust crate boundary isolates credential/quota parsing, burn-rate forecasting, and a read-only stdio MCP interface without network daemon bloat.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/espial" },
      { label: "crates.io", url: "https://crates.io/crates/espial" },
      { label: "Glama", url: "https://glama.ai/mcp/servers/hamza-gouda1/espial" },
      { label: "mcpservers.org", url: "https://mcpservers.org/servers/hamza-gouda1/espial" },
      { label: "Release v0.3.1", url: "https://github.com/hamza-gouda1/espial/releases/tag/v0.3.1" }
    ]
  },
  {
    slug: "bordeaux-gnome",
    title: "Bordeaux GNOME & Studio",
    version: "v0.4.4",
    eyebrow: "GNOME 46–49 Design System · Rust + GLSL",
    captionStat: "Featured in awesome-ricing · 0 fps idle GLSL · 777 KiB Rust Studio · 378/378 WCAG",
    summary:
      "Full GNOME 46–49 system design language pairing direct-stage zero-FBO GLSL shaders (0 fps idle, 38/38 frame-trace checks) with a 777 KiB pure-Rust GTK4 Studio and 378/378 automated WCAG 2.1 contrast verification.",
    categories: ["linux-desktop", "rust-systems"],
    stack: ["Rust", "GTK 4 / Libadwaita", "GJS", "GLSL / Cogl", "GNOME 46–49", "Nix / Arch / Deb"],
    media: {
      webp: "assets/bordeaux-desktop.webp",
      fallback: "assets/bordeaux-desktop.jpg",
      width: 1200,
      height: 750,
      alt: "Bordeaux GNOME desktop shell displaying deep wine wallpaper, top bar pills, Files, Terminal, and Calculator"
    },
    metrics: [
      { label: "Idle Shader Cost", value: "0 fps idle" },
      { label: "Studio Binary", value: "777 KiB" },
      { label: "CLI Binary", value: "846 KiB" },
      { label: "WCAG Audit", value: "378/378 pairs" },
      { label: "Motion QA", value: "38/38 trace" },
      { label: "Showcase", value: "awesome-ricing" }
    ],
    highlights: [
      "Direct-stage zero-FBO Clutter/Cogl shaders eliminate offscreen allocation churn and settle to 0 fps when idle.",
      "GNOME 49 compatibility verified (clean removal of deprecated Meta.Window.get_maximized fallbacks) and featured in fosslife/awesome-ricing (#97)."
    ],
    architecture:
      "Compiles declarative OKLCH palette tokens into verified GNOME Shell, GTK3/4, GRUB, Plymouth, and GDM targets using reversible atomic writes and offline WCAG checks.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/bordeaux-gnome" },
      { label: "Release v0.4.4", url: "https://github.com/hamza-gouda1/bordeaux-gnome/releases/tag/v0.4.4" },
      { label: "awesome-ricing (Merged)", url: "https://github.com/fosslife/awesome-ricing/pull/97" }
    ]
  },
  {
    slug: "hippocrene",
    title: "Hippocrene",
    version: "v0.1.7",
    eyebrow: "Liquid Top-Bar Media Player · GLSL + PipeWire",
    captionStat: "0.19% idle CPU at 165 Hz · 3.12 MiB Rust PipeWire · Arabic RTL Pango · LRCLIB",
    summary:
      "Direct-stage GLSL top-bar media player for GNOME Shell settling cleanly to 0 fps paused (0.19% CPU / 1.87 ms/s i915 at 165 Hz) with Arabic RTL Pango synced LRCLIB lyrics and a 3.12 MiB Rust PipeWire helper.",
    categories: ["linux-desktop", "rust-systems"],
    stack: ["GJS", "GLSL / Cogl", "Rust PipeWire", "Pango RTL", "LRCLIB", "Spotify PKCE"],
    media: {
      webp: "assets/hippocrene-ui.webp",
      fallback: "assets/hippocrene-ui.jpg",
      width: 1200,
      height: 750,
      alt: "Hippocrene media player displaying Arabic RTL synced lyrics and Spotify queue controls on a translucent liquid glass card"
    },
    metrics: [
      { label: "Idle Footprint", value: "0.19% CPU · 0 fps" },
      { label: "PipeWire Helper", value: "3.12 MiB PSS" },
      { label: "Trace Checks", value: "81/81 pass" },
      { label: "Typography", value: "Arabic RTL Pango" },
      { label: "SSRFs Blocked", value: "OKLCH + SSRF safe" },
      { label: "Teardown", value: "0-leak lock cycle" }
    ],
    highlights: [
      "Measured on 165 Hz Wayland i915: 0.19% idle CPU and 1.87 ms/s GPU time paused, plus 0.02% fullscreen suppression.",
      "Full Arabic RTL Pango direction detection for metadata and live LRCLIB lyrics paired with Spotify PKCE queue control."
    ],
    architecture:
      "Drives damped springs analytically without feedback buffers and cleanly unhooks all timers, signals, and PipeWire child processes across lock/disable boundaries.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/hippocrene" },
      { label: "Release v0.1.7", url: "https://github.com/hamza-gouda1/hippocrene/releases/tag/v0.1.7" },
      { label: "Performance Notes", url: "https://github.com/hamza-gouda1/hippocrene/blob/main/docs/PERFORMANCE.md" }
    ]
  }
];

export const COMMERCIAL_WORK = [
  {
    slug: "fabrika",
    title: "Fabrika — B2B Arabic RTL Wholesale Platform",
    version: "v2.0 · Paid Client",
    summary:
      "Arabic RTL wholesale ordering catalog and admin back-office built with Node 22, Express 5, and SQLite v4 CRUD: magic-byte image uploads, 3-channel WhatsApp routing, signed HttpOnly cookie + CSRF auth, daily 0600 WAL backups, 91 behavioral integration tests, and 2 Playwright Chromium E2E tests.",
    stack: "Node 22 · Express 5 · SQLite · Playwright E2E · 93 Tests",
    ctaLabel: "Scope a similar B2B build",
    ctaUrl: "mailto:hraafat357@gmail.com?subject=B2B%20Catalog%20or%20Dashboard%20Sprint"
  },
  {
    slug: "stage-hub",
    title: "Stage Hub — School Operations SaaS",
    version: "Shipped Client · Vercel",
    summary:
      "Operations dashboard serving 25 teachers across 6 departments with deadline-driven approval workflows, AI-drafted reminders tailored to leadership voice, Gmail outbox integration, and 300 automated tests on Next.js 16, React 19, Prisma, PostgreSQL, and OpenAI.",
    stack: "Next.js 16 · React 19 · Prisma · PostgreSQL · 300 Tests",
    ctaLabel: "Discuss an operations dashboard",
    ctaUrl: "mailto:hraafat357@gmail.com?subject=Operations%20Dashboard%20Build"
  }
];

export const UPSTREAM_CONTRIBUTIONS = [
  { repo: "GunduLabs/gaze (#1099–#1102, #1119)", scope: "V4L2 GREY mmap, lazy ONNX pool, wake pre-warm", status: "5 Merged" },
  { repo: "gtk-rs/gtk4-rs (#2413)", scope: "Preserve GObject refcount in gdk::Surface::destroy (merged by @sdroege)", status: "Merged" },
  { repo: "fosslife/awesome-ricing (#97)", scope: "Bordeaux GNOME design system inclusion", status: "Merged" },
  { repo: "ubuntu/dash-to-dock (#2817)", scope: "Align RTL workspace scroll with GNOME Shell (merged by @3v1n0)", status: "Merged" },
  { repo: "ubuntu/dash-to-dock (#2818)", scope: "Overview windows-view scroll workspace switch (atomic rework)", status: "Open PR" },
  { repo: "dmzoneill-forks/xdock (#2817–#2818)", scope: "RTL workspace scroll & overview switching", status: "2 Merged" }
];

export const ENGAGEMENTS = [
  {
    title: "Rust & Linux Systems Performance Sprint",
    window: "1 Week · Bounded Phase 1",
    detail: "Profile startup/IPC/V4L2 or daemon memory hotspots in Linux production environments and ship isolated PR fixes with regression benchmarks."
  },
  {
    title: "Hardened MCP Server & GraphRAG / Eval Pipeline",
    window: "1–2 Weeks · Bounded Phase 1",
    detail: "Lock a least-privilege stdio/HTTP MCP tool contract or deterministic citation-validation and LLM evaluation harness with pass/fail gates."
  },
  {
    title: "GTK4 / Libadwaita & GNOME Shell Engineering",
    window: "1 Week · Bounded Phase 1",
    detail: "Separate Wayland/GTK4 reactive UI from polkit privilege helpers and D3cold-safe telemetry with headless Mutter QA and zero idle polling."
  },
  {
    title: "Bilingual EN/AR B2B Catalog or Operations Dashboard",
    window: "5–7 Days · Fixed Milestone",
    detail: "Deliver fast-turnaround Next.js or Node/SQLite products with RTL support, WhatsApp routing, admin CRUD, and Playwright E2E tests."
  }
];
