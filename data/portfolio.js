export const PROFILE = {
  name: "Hamza Gouda",
  handle: "hamza-gouda1",
  role: "Systems, Linux Desktop & Applied AI Engineer",
  location: "Cairo",
  languages: "Bilingual EN/AR",
  availability: "Available for Remote Contracts",
  email: "hraafat357@gmail.com",
  github: "https://github.com/hamza-gouda1",
  linkedin: "https://www.linkedin.com/in/hamzagouda/",
  siteUrl: "https://hamza-gouda1.github.io/"
};

export const FILTER_CATEGORIES = [
  { id: "all", label: "All Systems" },
  { id: "linux-desktop", label: "Linux Desktop" },
  { id: "rust", label: "Rust" },
  { id: "kernel-hardware", label: "Kernel & Hardware" },
  { id: "ai-mcp", label: "AI & MCP" },
  { id: "glsl", label: "GLSL Shaders" }
];

export const FLAGSHIP_SYSTEMS = [
  {
    slug: "bordeaux-gnome",
    title: "Bordeaux GNOME & Atelier Studio",
    version: "v0.4.3",
    eyebrow: "GNOME 46–49 Design System · Rust + GLSL",
    summary:
      "End-to-end GNOME 46–49 design system from top bar to GRUB, Plymouth, and GDM with zero-FBO GLSL liquid shaders (0 fps idle) and native Rust Studio tooling.",
    categories: ["linux-desktop", "rust", "glsl"],
    stack: ["Rust", "GTK 4", "Libadwaita", "GJS", "GLSL / Cogl", "Python", "Nix / Packaging"],
    media: {
      webp: "assets/bordeaux-desktop.webp",
      fallback: "assets/bordeaux-desktop.jpg",
      width: 1200,
      height: 750,
      alt: "Bordeaux GNOME desktop shell showing burgundy satin wallpaper, top bar pills, Files, Terminal, and Calculator in Wine-Obsidian"
    },
    metrics: [
      { label: "Idle Frame Cost", value: "0 fps idle" },
      { label: "Studio Binary", value: "777 KiB" },
      { label: "CLI Binary", value: "846 KiB" },
      { label: "WCAG 2.1 Audit", value: "378/378 pairs" },
      { label: "Verification", value: "31/31 checks · 38/38 trace" },
      { label: "Packaging", value: "Nix / Arch / Deb / RPM / Flatpak" }
    ],
    highlights: [
      "Direct-stage zero-FBO GLSL liquid notches, metaball pours, and radial SDF icon aura at 0 fps idle.",
      "Native Rust GTK4/Libadwaita Studio control center (777 KiB) paired with an 846 KiB CLI.",
      "378/378 WCAG 2.1 contrast pairs, 38/38 headless GNOME Shell 46 liquid-motion frame-trace QA checks (0 slow frames, 0 premature close resets), and 31/31 automated repo checks (563 GJS, 35 Python, 12 Rust).",
      "Multi-distro packaging across Nix, Arch, Deb, RPM, and Flatpak plus GRUB, Plymouth, and GDM theming with verified rollback."
    ],
    architecture:
      "Separates declarative Bordeaux color tokens and WCAG pair verification from direct-stage Clutter/Cogl shader uniforms, ensuring zero offscreen FBO allocations during steady-state desktop sessions while keeping bootloader and display-manager mutations transactionally reversible.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/bordeaux-gnome" },
      { label: "Release v0.4.3", url: "https://github.com/hamza-gouda1/bordeaux-gnome/releases/tag/v0.4.3" }
    ]
  },
  {
    slug: "espial",
    title: "Espial",
    version: "v0.3.1",
    eyebrow: "AI Quota Telemetry & Hardened MCP · Rust",
    summary:
      "Live multi-account AI subscription quota monitor across Codex, Antigravity, Claude, and Z.ai with a 2.11 MiB Rust daemon, read-only stdio MCP server, and zero-polling GNOME extension.",
    categories: ["rust", "ai-mcp", "linux-desktop"],
    stack: ["Rust", "MCP (stdio)", "GTK 4", "Libadwaita", "GNOME Shell 45–49", "systemd"],
    media: {
      webp: "assets/espial-ui.webp",
      fallback: "assets/espial-ui.jpg",
      width: 1200,
      height: 771,
      alt: "Espial dark desktop monitor showing Codex, Antigravity, and Claude quota bars, reset countdowns, and recommended account switching"
    },
    metrics: [
      { label: "Stripped Binary", value: "2.11 MiB" },
      { label: "Memory Safety", value: "0 unsafe" },
      { label: "Dependency Graph", value: "53 crates" },
      { label: "GNOME Shell", value: "45–49 (0-poll)" },
      { label: "Diagnostics", value: "espial doctor" },
      { label: "Supply Chain", value: "SLSA + EGO" }
    ],
    highlights: [
      "2.11 MiB stripped Rust CLI and daemon across 53 crates with strictly 0 unsafe blocks.",
      "Hardened read-only stdio MCP server with input sanitization, bounded output, and rate limits.",
      "Zero-polling GNOME Shell 45–49 indicator plus espial doctor self-diagnostics.",
      "SLSA provenance attestations and GNOME Extensions (EGO) release archives."
    ],
    architecture:
      "Three-layer Rust workspace isolates credential/session adapters, burn-rate forecasting, and a read-only stdio MCP surface. The GNOME Shell indicator subscribes via D-Bus/file signals with zero background timer polling.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/espial" },
      { label: "crates.io (espial)", url: "https://crates.io/crates/espial" },
      { label: "Glama MCP", url: "https://glama.ai/mcp/servers/hamza-gouda1/espial" },
      { label: "Release v0.3.1", url: "https://github.com/hamza-gouda1/espial/releases/tag/v0.3.1" },
      { label: "Agent API Docs", url: "https://github.com/hamza-gouda1/espial/blob/main/docs/AGENT_API.md" }
    ]
  },
  {
    slug: "hippocrene",
    title: "Hippocrene",
    version: "v0.1.6",
    eyebrow: "Liquid GNOME Top-Bar Media Player · GLSL + Rust",
    summary:
      "Liquid top-bar media player for GNOME Shell 46 pairing direct-stage GLSL shaders and analytic damped springs (0 fps idle) with Arabic RTL Pango shaping and LRCLIB synced lyrics.",
    categories: ["linux-desktop", "glsl", "rust"],
    stack: ["GJS", "GLSL / Cogl", "Rust", "PipeWire / MPRIS", "Pango RTL", "PKCE OAuth"],
    media: {
      webp: "assets/hippocrene-ui.webp",
      fallback: "assets/hippocrene-ui.jpg",
      width: 860,
      height: 450,
      alt: "Hippocrene liquid top-bar media pill and expanded glass player card with waveform scrubber and playback controls"
    },
    metrics: [
      { label: "Idle Frame Cost", value: "0 fps idle" },
      { label: "Trace Suite", value: "81/81 checks" },
      { label: "Teardown", value: "0-leak disable" },
      { label: "Text Shaping", value: "Arabic RTL Pango" },
      { label: "Audio Helper", value: "Rust PipeWire" },
      { label: "Integrations", value: "LRCLIB + Spotify PKCE" }
    ],
    highlights: [
      "Direct-stage GLSL liquid surface coupled with analytic damped springs that settle to 0 fps at rest.",
      "81/81 animation trace checks and verified zero-leak disable() teardown across lock/unlock cycles.",
      "Full Arabic RTL Pango shaping for track metadata and LRCLIB time-synced lyrics.",
      "Optional Rust PipeWire acoustic level helper and PKCE Spotify Like/Up Next queue controls."
    ],
    architecture:
      "Drives spring-damper envelopes analytically without frame-to-frame feedback buffers, disconnecting all Clutter signals, timeouts, and GLSL resources cleanly on GNOME Shell extension disable.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/hippocrene" },
      { label: "Release v0.1.6", url: "https://github.com/hamza-gouda1/hippocrene/releases/tag/v0.1.6" },
      { label: "Performance Notes", url: "https://github.com/hamza-gouda1/hippocrene/blob/main/docs/PERFORMANCE.md" }
    ]
  },
  {
    slug: "asusius",
    title: "Asusius",
    version: "v0.3.4",
    eyebrow: "ASUS TUF & ROG Hardware Control · GTK4 + MCP",
    summary:
      "Complete ASUS TUF & ROG Linux control suite with GTK4/Libadwaita dashboard, CLI diagnostics, GNOME Quick Settings, MCP server, D3cold-safe telemetry, and 1,121 automated tests.",
    categories: ["linux-desktop", "ai-mcp", "kernel-hardware"],
    stack: ["Python", "GTK 4", "Libadwaita", "polkit", "GNOME Quick Settings", "MCP"],
    media: {
      webp: "assets/asusius-ui.webp",
      fallback: "assets/asusius-ui.jpg",
      width: 1180,
      height: 800,
      alt: "Asusius GTK4 dashboard displaying live CPU, memory, NVIDIA RTX 5050, and Intel UHD telemetry graphs with balanced power and 90 percent charge limit pills"
    },
    metrics: [
      { label: "Test Suite", value: "1,121 tests" },
      { label: "Power Safety", value: "D3cold-safe" },
      { label: "Privilege Boundary", value: "polkit bounds" },
      { label: "Diagnostics", value: "asusius doctor" },
      { label: "Surfaces", value: "GUI · CLI · QS · MCP" },
      { label: "Release Integrity", value: "SLSA-attested" }
    ],
    highlights: [
      "Unified hardware control across GTK4/Libadwaita GUI, CLI with asusius doctor, GNOME Quick Settings, and MCP server.",
      "D3cold-safe discrete GPU telemetry that avoids waking suspended NVIDIA/PCIe devices during idle polling.",
      "Strict polkit action bounds enforcement for fan curves, thermal profiles, and battery charge limits.",
      "Backed by 1,121 automated tests and SLSA-attested source releases."
    ],
    architecture:
      "Routes sysfs and asus-wmi mutations through a bounded polkit helper while querying GPU/PCI power states safely without triggering unwanted D3cold wakeups on hybrid Optimus laptops.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/asusius" },
      { label: "PyPI (asusius)", url: "https://pypi.org/project/asusius/" },
      { label: "Glama MCP", url: "https://glama.ai/mcp/servers/hamza-gouda1/asusius" },
      { label: "Release v0.3.4", url: "https://github.com/hamza-gouda1/asusius/releases/tag/v0.3.4" },
      { label: "Quickstart", url: "https://github.com/hamza-gouda1/asusius/blob/main/docs/QUICKSTART.md" }
    ]
  },
  {
    slug: "rtl8852ce-bt-coex",
    title: "rtl8852ce-bt-coex",
    version: "v2.0.0",
    eyebrow: "Linux Kernel rtw89 BT/Wi-Fi Coexistence · C + DKMS",
    summary:
      "Root-caused Realtek RTL8852CE Bluetooth/Wi-Fi coexistence stalls (35/35 SET_CX_POLICY firmware refusals) and shipped checkpatch-clean kernel patches lifting A2DP delivery to 98–100%.",
    categories: ["kernel-hardware"],
    stack: ["Linux Kernel", "rtw89 (C)", "DKMS", "git send-email / RFC", "Shell"],
    media: {
      webp: null,
      fallback: "assets/rtl8852ce-chart.svg",
      width: 800,
      height: 500,
      alt: "Chart comparing stock rtw89 0 to 27 percent A2DP delivery and 35 firmware refusals against patched v2.0.0 achieving 98 to 100 percent delivery with zero stalls"
    },
    metrics: [
      { label: "Root Cause", value: "35/35 refusals" },
      { label: "A2DP Under Load", value: "98–100% (0 stalls)" },
      { label: "Patch Series", value: "0001–0007 + RFC" },
      { label: "Lint Gate", value: "checkpatch --strict" },
      { label: "Packaging", value: "DKMS v2.0.0" },
      { label: "Mainline Audit", value: "v7.3+ encoding check" }
    ],
    highlights: [
      "Isolated WL firmware rejecting 35/35 stock SET_CX_POLICY H2C commands on RTL8852CE.",
      "7 checkpatch --strict-clean kernel patches (0001–0007) plus standalone linux-wireless RFC.",
      "98–100% A2DP packet delivery with 0 audio stalls on 2.4 GHz 40 MHz & 5 GHz under 25 Mbit/s Wi-Fi load.",
      "Ships DKMS v2.0.0, mainline v7.3+ firmware encoding verification, and coex-diag.sh."
    ],
    architecture:
      "Reconstructs firmware-accepted BTC policy slots and TDMA coexistence parameters inside rtw89, paired with automated packet/BT-HCI capture diagnostics via coex-diag.sh.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/rtl8852ce-bt-coex" },
      { label: "Release v2.0.0", url: "https://github.com/hamza-gouda1/rtl8852ce-bt-coex/releases/tag/v2.0.0" },
      { label: "Root-Cause Analysis", url: "https://github.com/hamza-gouda1/rtl8852ce-bt-coex/blob/main/docs/ROOT-CAUSE.md" }
    ]
  },
  {
    slug: "gaze-turbo",
    title: "gaze-turbo",
    version: "v0.6.1-turbo.1",
    eyebrow: "Low-Latency Rust V4L2/ONNX IR Face Unlock",
    summary:
      "Performance fork of GunduLabs/gaze (v0.6.1) with 5 PRs merged upstream, cutting live FX608JHR PAM unlock p50 to 325.0 ms single-frame / 415.5 ms default and daemon VSZ to 263.3 MiB.",
    categories: ["rust", "kernel-hardware", "ai-mcp"],
    stack: ["Rust", "V4L2 mmap", "ONNX Runtime", "D-Bus", "PAM", "SIMD / Zero-Copy"],
    media: {
      webp: null,
      fallback: "assets/gaze-turbo-chart.svg",
      width: 800,
      height: 500,
      alt: "Benchmark chart showing gaze-turbo v0.6.1-turbo.1 lowering FX608JHR unlock p50 latency from 537.3 ms stock to 415.5 ms default and 325.0 ms single-frame, and daemon VSZ from 839.4 MiB to 263.3 MiB"
    },
    metrics: [
      { label: "Upstream Impact", value: "5 PRs merged" },
      { label: "Single-Frame p50", value: "325.0 ms" },
      { label: "Default PAM p50", value: "415.5 ms (vs 537.3)" },
      { label: "Daemon VSZ", value: "263.3 MiB (vs 839.4)" },
      { label: "Diagnostics", value: "23/23 gaze doctor" },
      { label: "Upstream Base", value: "gaze v0.6.1" }
    ],
    highlights: [
      "5 PRs merged upstream into GunduLabs/gaze: #1099–#1102 shipped in v0.6.0 and #1119 merged on main.",
      "Live post-v0.6.1 FX608JHR benchmarks: 325.0 ms single-frame and 415.5 ms default PAM p50 vs 537.3 ms stock.",
      "Reduced daemon virtual memory footprint from 839.4 MiB stock down to 263.3 MiB (-68.6%).",
      "Direct V4L2 mmap GREY IR capture, shared ONNX session thread pool, and 23/23 gaze doctor checks."
    ],
    architecture:
      "Eliminates redundant PipeWire camera probing and YUV-to-RGB conversions via direct V4L2 monochrome mmap buffers, reusable scratch tensors, shared ONNX pools, and parallel D-Bus authentication checks.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/gaze-turbo" },
      { label: "Upstream GunduLabs/gaze", url: "https://github.com/GunduLabs/gaze" },
      { label: "Measured Benchmarks", url: "https://github.com/hamza-gouda1/gaze-turbo#measured-benchmarks" }
    ]
  }
];

export const CASE_STUDIES = [
  {
    slug: "lex-suprema",
    title: "Lex Suprema",
    domain: "Applied AI · Arabic Legal GraphRAG",
    summary:
      "Arabic legal research engine over Egyptian legislation combining a Neo4j knowledge graph, hybrid vector + keyword retrieval, reranking, and a deterministic article-citation validator.",
    stack: ["Python", "Neo4j", "Hybrid Vector + BM25", "Reranking", "Deterministic Validator"],
    outcome: "Zero unverified article citations admitted to final responses",
    problem:
      "Standard RAG pipelines over Arabic statutory corpora frequently hallucinate article numbers or conflate amended clauses across legislative decrees.",
    solution:
      "Modeled Egyptian codes and cross-references as a typed Neo4j graph paired with hybrid retrieval and reranking, then enforced a post-generation deterministic citation validator that checks every article reference against canonical node IDs and rejects fabricated citations.",
    highlights: [
      "Graph-structured statute, chapter, and article traversal in Neo4j.",
      "Arabic-aware hybrid dense + lexical retrieval with cross-encoder reranking.",
      "Deterministic article-citation gate blocks hallucinated legal references prior to output."
    ]
  },
  {
    slug: "birdseye",
    title: "BirdSeye",
    domain: "Applied ML · Automated Essay Scoring",
    summary:
      "LoRA fine-tuned Qwen3-4B automated essay scoring pipeline evaluated on a pre-registered 225-essay benchmark with a full-provenance human review interface.",
    stack: ["PyTorch", "LoRA / PEFT", "Qwen3-4B", "Benchmarking", "Provenance UI"],
    outcome: "Pre-registered 225-essay evaluation with human-auditable rationale",
    problem:
      "Black-box LLM grading drifts across rubric criteria and lacks traceability for educators auditing borderline or disputed scores.",
    solution:
      "Fine-tuned Qwen3-4B via LoRA on structured rubric criteria, locked evaluation on a pre-registered 225-essay holdout benchmark, and built a full-provenance human review UI linking every sub-score to exact essay spans.",
    highlights: [
      "Parameter-efficient LoRA fine-tuning on Qwen3-4B for deterministic rubric alignment.",
      "Pre-registered 225-essay benchmark protocol preventing post-hoc metric cherry-picking.",
      "Human-in-the-loop provenance interface highlighting span-level evidence per criterion."
    ]
  },
  {
    slug: "k2501-car-launcher",
    title: "K2501 Car Launcher",
    domain: "Embedded Android · Automotive Head-Unit",
    summary:
      "Custom userspace Java Android launcher engineered specifically for Allwinner K2501 automotive head-unit hardware constraints and touch ergonomics.",
    stack: ["Java", "Android SDK", "Userspace Launcher", "Allwinner K2501"],
    outcome: "Snappy cold-boot dashboard tailored for 1024×600/1280×720 vehicle displays",
    problem:
      "Stock aftermarket Allwinner K2501 head-unit firmware ships cluttered launchers with slow app-drawer cold starts and small targets unsafe while driving.",
    solution:
      "Built a lightweight native Java Android launcher with low memory overhead, large glove/touch targets, clean media/navigation split widgets, and deterministic intent routing.",
    highlights: [
      "Pure Java Android implementation tuned for constrained K2501 SoC RAM budgets.",
      "High-contrast typography and oversized touch targets built for cabin legibility.",
      "Clean lifecycle handling across ignition sleep/wake cycles."
    ]
  },
  {
    slug: "stage-hub",
    title: "Stage Hub",
    domain: "Full-Stack Operations · Next.js + OpenAI",
    summary:
      "Staff operations and deadline platform coordinating 25 teachers across 6 departments with structured workflow tracking and AI-drafted reminders.",
    stack: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "OpenAI API"],
    outcome: "Unified departmental deadline visibility across 25 staff and 6 departments",
    problem:
      "Cross-departmental academic deadlines fragmented across chat threads caused missed handoffs and manual reminder overhead for coordinators.",
    solution:
      "Architected a role-aware Next.js 16 + Prisma + PostgreSQL dashboard tracking milestones across 6 departments with automated escalation states and context-aware OpenAI-drafted reminder templates.",
    highlights: [
      "Relational schema in PostgreSQL/Prisma modeling 6 departments and 25 teacher schedules.",
      "Deterministic deadline state machine paired with human-reviewed AI reminder drafts.",
      "Audit-friendly status transitions with zero silent notification drops."
    ]
  },
  {
    slug: "fabrika",
    title: "Fabrika",
    domain: "B2B Commerce · Arabic RTL Platform",
    summary:
      "Arabic RTL B2B wholesale car-care catalog and lead capture system built on Node 22, Express 5, and SQLite with signed cookie/CSRF admin product & contact CRUD, privacy/retention workflows, 0600 WAL backups, and 91 behavioral tests plus Playwright Chromium E2E.",
    stack: ["Node 22", "Express 5", "SQLite", "Playwright E2E", "Arabic RTL"],
    outcome: "91 behavioral HTTP/SQLite tests + Playwright Chromium E2E in CI with zero-downtime SQLite backups",
    problem:
      "B2B wholesale distributors needed a fast Arabic-first catalog, self-service product/WhatsApp admin management, and a reliable lead pipeline without heavy cloud infrastructure.",
    solution:
      "Engineered a lean Node 22 + Express 5 + SQLite SSR server with persistent additive v4 migrations, signed HttpOnly cookie + CSRF admin CRUD, proxy-safe IP extraction, 0600 online WAL backups, and Playwright Chromium E2E verification.",
    highlights: [
      "91 behavioral HTTP/SQLite integration tests plus real headless Chromium Playwright E2E across desktop and mobile RTL.",
      "Zero-external-DB operational simplicity via WAL-mode SQLite, additive migrations, and 0600 online backup rotation.",
      "Hardened Arabic RTL admin UI for persistent product CRUD, magic-byte image uploads, and 3-channel WhatsApp/phone routing."
    ]
  }
];

export const ENGAGEMENT_TRACKS = [
  {
    id: "rust-linux-systems",
    title: "Rust & Linux Systems Performance",
    cadence: "Audits · Low-Latency Daemons · Kernel/DKMS",
    summary:
      "End-to-end profiling and implementation for Rust daemons, V4L2/PipeWire/D-Bus pipelines, Linux wireless/hardware diagnostics, and reproducible doctor & benchmark suites.",
    deliverables: [
      "Memory & latency profiling (VSZ/RSS, p50/p99 cold & wake paths)",
      "Zero-copy hardware pipelines, systemd services & polkit boundaries",
      "Checkpatch-clean kernel patches, DKMS packaging & diagnostic CLIs"
    ]
  },
  {
    id: "ai-mcp-graphrag",
    title: "AI Tooling, MCP & Citation-Verified GraphRAG",
    cadence: "Hardened Agents · Neo4j GraphRAG · LoRA Evals",
    summary:
      "Production AI infrastructure built around deterministic guardrails: read-only/bounded stdio MCP servers, Neo4j hybrid GraphRAG with citation validators, and pre-registered LoRA benchmarks.",
    deliverables: [
      "Hardened MCP servers with input sanitization, rate limits & SLSA builds",
      "Neo4j + hybrid retrieval pipelines with strict citation verification",
      "Reproducible LoRA fine-tuning & human-provenance review workflows"
    ]
  },
  {
    id: "native-linux-desktop",
    title: "Native Linux Desktop, GTK4/GLSL & Hardware Control",
    cadence: "GTK4/Libadwaita · GNOME 45–49 · Packaging",
    summary:
      "Studio-grade native Linux interfaces combining GTK4/Libadwaita, zero-FBO GLSL Shell effects, D3cold-safe hardware telemetry, Arabic RTL typography, and multi-distro packaging.",
    deliverables: [
      "Rust or Python GTK4/Libadwaita apps with WCAG-verified contrast palettes",
      "GNOME Shell 45–49 extensions with 0 fps idle budgets & leak-free teardown",
      "Nix, Arch, Deb, RPM, Flatpak & EGO release automation"
    ]
  }
];

export const ENGINEERING_STACK = [
  {
    group: "Systems & Kernel",
    items: ["Rust", "C (Linux rtw89)", "V4L2 / PipeWire", "D-Bus / systemd", "polkit", "DKMS"]
  },
  {
    group: "Linux Desktop & Graphics",
    items: ["GTK 4 / Libadwaita", "GNOME Shell / GJS", "GLSL / Cogl", "Pango RTL", "PyCairo", "Nix / Flatpak"]
  },
  {
    group: "Applied AI & Full-Stack",
    items: ["MCP (stdio)", "Neo4j GraphRAG", "PyTorch / LoRA", "ONNX Runtime", "TypeScript / Next.js", "PostgreSQL / SQLite"]
  }
];
