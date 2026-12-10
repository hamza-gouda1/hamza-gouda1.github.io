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
    plate: "01",
    title: "Bordeaux GNOME & Atelier Studio",
    version: "v0.4.4",
    eyebrow: "GNOME 46–49 Design System · Rust + GLSL",
    captionStat: "0 fps idle GLSL · 777 KiB Rust Studio · 378/378 WCAG 2.1",
    summary:
      "End-to-end GNOME 46–49 design system from top bar to GRUB, Plymouth, and GDM with zero-FBO GLSL liquid shaders (0 fps idle), GNOME 49 clean APIs, and native Rust Studio tooling.",
    categories: ["linux-desktop", "rust", "glsl"],
    stack: ["Rust", "GTK 4", "Libadwaita", "GJS", "GLSL / Cogl", "Nix / Packaging"],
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
      { label: "Motion QA", value: "38/38 trace" },
      { label: "Packaging", value: "Nix / Arch / Deb / RPM / Flatpak" }
    ],
    highlights: [
      "Direct-stage zero-FBO GLSL liquid notches, metaball pours, and radial SDF icon aura at 0 fps idle.",
      "GNOME 49 compatibility verified (removed deprecated Meta.Window.get_maximized / MaximizeFlags paths).",
      "Native Rust GTK4/Libadwaita Studio control center (777 KiB) paired with an 846 KiB CLI.",
      "378/378 WCAG 2.1 pairs, 38/38 headless GNOME Shell 46 frame-trace QA checks, and 31/31 automated repo checks.",
      "Featured in fosslife/awesome-ricing (PR #97 merged) alongside 2 dash-to-dock fixes merged in XDock."
    ],
    architecture:
      "Separates declarative Bordeaux color tokens and WCAG pair verification from direct-stage Clutter/Cogl shader uniforms, ensuring zero offscreen FBO allocations during steady-state desktop sessions while keeping bootloader and display-manager mutations transactionally reversible.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/bordeaux-gnome" },
      { label: "Release v0.4.4", url: "https://github.com/hamza-gouda1/bordeaux-gnome/releases/tag/v0.4.4" },
      { label: "awesome-ricing (Merged)", url: "https://github.com/fosslife/awesome-ricing/pull/97" }
    ]
  },
  {
    slug: "hippocrene",
    plate: "02",
    title: "Hippocrene",
    version: "v0.1.7",
    eyebrow: "Liquid GNOME Top-Bar Media Player · GLSL + Rust",
    captionStat: "0.19% idle CPU · 3.11 MiB Rust PipeWire · Arabic RTL + LRCLIB",
    summary:
      "Liquid top-bar media player for GNOME Shell 46 pairing direct-stage GLSL shaders and analytic damped springs (0 fps idle · 0.19% CPU) with Arabic RTL Pango shaping, LRCLIB synced lyrics, and PKCE Spotify queue controls.",
    categories: ["linux-desktop", "glsl", "rust"],
    stack: ["GJS", "GLSL / Cogl", "Rust", "PipeWire / MPRIS", "Pango RTL", "PKCE OAuth"],
    media: {
      webp: "assets/hippocrene-ui.webp",
      fallback: "assets/hippocrene-ui.jpg",
      width: 1200,
      height: 750,
      alt: "Hippocrene v0.1.7 diptych showing live Arabic RTL Pango synced lyrics alongside Spotify Up Next queue controls over liquid burgundy glass art"
    },
    metrics: [
      { label: "Idle Footprint", value: "0.19% CPU · 0 fps" },
      { label: "PipeWire Binary", value: "3.11 MiB" },
      { label: "Trace Suite", value: "81/81 checks" },
      { label: "Text Shaping", value: "Arabic RTL Pango" },
      { label: "Teardown", value: "0-leak disable()" },
      { label: "Integrations", value: "LRCLIB + Spotify PKCE" }
    ],
    highlights: [
      "Live desktop audit verified 0.19% idle CPU and analytic damped-spring settlement to 0 fps at rest.",
      "81/81 animation trace checks, zero Clutter deprecation warnings, and zero-leak disable() teardown across lock cycles.",
      "Full Arabic RTL Pango text shaping for metadata and LRCLIB time-synced lyrics.",
      "Stripped 3.11 MiB Rust PipeWire acoustic helper plus PKCE Spotify Like and Up Next queue controls."
    ],
    architecture:
      "Drives spring-damper envelopes analytically without frame-to-frame feedback buffers, disconnecting all Clutter signals, timeouts, and GLSL uniforms cleanly on GNOME Shell extension disable.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/hippocrene" },
      { label: "Release v0.1.7", url: "https://github.com/hamza-gouda1/hippocrene/releases/tag/v0.1.7" },
      { label: "Performance Notes", url: "https://github.com/hamza-gouda1/hippocrene/blob/main/docs/PERFORMANCE.md" }
    ]
  },
  {
    slug: "espial",
    plate: "03",
    title: "Espial",
    version: "v0.3.1",
    eyebrow: "AI Quota Telemetry & Hardened MCP · Rust",
    captionStat: "2.11 MiB stripped · 0 unsafe · 53 crates · crates.io + Glama",
    summary:
      "Live multi-account AI subscription quota monitor across Codex, Antigravity, Claude, and Z.ai with a 2.11 MiB Rust daemon, hardened read-only stdio MCP server, and zero-polling GNOME extension.",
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
      "Published on crates.io, Glama, and mcpservers.org with SLSA provenance and EGO archives."
    ],
    architecture:
      "Three-layer Rust workspace isolates local state parsing, burn-rate forecasting, and a read-only stdio MCP surface. The GNOME Shell indicator subscribes via D-Bus/file signals with zero background timer polling.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/espial" },
      { label: "crates.io (espial)", url: "https://crates.io/crates/espial" },
      { label: "Glama MCP", url: "https://glama.ai/mcp/servers/hamza-gouda1/espial" },
      { label: "mcpservers.org", url: "https://mcpservers.org/servers/hamza-gouda1/espial" },
      { label: "Release v0.3.1", url: "https://github.com/hamza-gouda1/espial/releases/tag/v0.3.1" },
      { label: "Agent API Docs", url: "https://github.com/hamza-gouda1/espial/blob/main/docs/AGENT_API.md" }
    ]
  },
  {
    slug: "asusius",
    plate: "04",
    title: "Asusius",
    version: "v0.4.0",
    eyebrow: "ASUS TUF & ROG Hardware Control · Rust Core + GTK4 + MCP",
    captionStat: "2,088 tests · Rust daemon & helper · D3cold-safe · MCP Registry",
    summary:
      "ASUS TUF & ROG Linux control suite combining a pure-Rust daemon, CLI, and forbid(unsafe_code) polkit helper (v0.4.0) with a GTK4/Libadwaita dashboard, GNOME Quick Settings, Official MCP Registry server, and 2,088 tests.",
    categories: ["rust", "linux-desktop", "ai-mcp", "kernel-hardware"],
    stack: ["Rust Workspace", "GTK 4 / Libadwaita", "polkit Helper", "D-Bus / sysfs", "GNOME Quick Settings", "MCP Registry"],
    media: {
      webp: "assets/asusius-ui.webp",
      fallback: "assets/asusius-ui.jpg",
      width: 1180,
      height: 800,
      alt: "Asusius GTK4 dashboard displaying live CPU, memory, NVIDIA RTX 5050, and Intel UHD telemetry graphs with balanced power and 90 percent charge limit pills"
    },
    metrics: [
      { label: "Test Suite", value: "2,088 tests" },
      { label: "Rust Helper", value: "339 KiB · 0 unsafe" },
      { label: "Power Safety", value: "D3cold-safe" },
      { label: "Distribution", value: "PyPI + MCP Registry" },
      { label: "Surfaces", value: "GUI · CLI · QS · MCP" },
      { label: "Release Integrity", value: "SLSA-attested" }
    ],
    highlights: [
      "Rust workspace core (`asusius-cli`, `asusiusd` 2.34 MiB, `asusius-helper` 339 KiB `forbid(unsafe_code)`) with SO_PEERCRED `0600` IPC.",
      "D3cold-safe discrete GPU telemetry + Wake-Culprit Detector + Transaction Scenario rollback.",
      "Registered on Official MCP Registry (`io.github.hamza-gouda1/asusius`), PyPI, Glama, mcpservers.org, Serverdex (#2/445 IoT & Devices · Grade A), and mcprush (Grade A).",
      "Backed by 2,088 automated Rust, Python, and GJS tests plus SLSA-attested release archives."
    ],
    architecture:
      "Isolates privileged sysfs and asus-wmi writes inside a hardened `asusius-helper` binary while streaming D3cold-safe telemetry over a peer-credentialed Unix socket to CLI, Quick Settings, GTK4 UI, and MCP surfaces.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/asusius" },
      { label: "PyPI (asusius)", url: "https://pypi.org/project/asusius/" },
      { label: "Glama MCP", url: "https://glama.ai/mcp/servers/hamza-gouda1/asusius" },
      { label: "mcpservers.org", url: "https://mcpservers.org/servers/hamza-gouda1/asusius" },
      { label: "Serverdex (#2/445 · Grade A)", url: "https://serverdex.io/server/io-github-hamza-gouda1-asusius" },
      { label: "mcprush (Grade A)", url: "https://mcprush.com/hamza-gouda1/asusius-mcp" },
      { label: "Release v0.4.0", url: "https://github.com/hamza-gouda1/asusius/releases/tag/v0.4.0" },
      { label: "Quickstart", url: "https://github.com/hamza-gouda1/asusius/blob/main/docs/QUICKSTART.md" }
    ]
  },
  {
    slug: "rtl8852ce-bt-coex",
    plate: "05",
    title: "rtl8852ce-bt-coex",
    version: "v2.0.0",
    eyebrow: "Linux Kernel rtw89 BT/Wi-Fi Coexistence · C + DKMS",
    captionStat: "35/35 FW refusals resolved · 98–100% A2DP under 25 Mbit/s load",
    summary:
      "Root-caused Realtek RTL8852CE Bluetooth/Wi-Fi coexistence stalls (35/35 SET_CX_POLICY firmware refusals) and shipped checkpatch-clean kernel patches lifting A2DP delivery from 0–27% to 98–100%.",
    categories: ["kernel-hardware"],
    stack: ["Linux Kernel", "rtw89 (C)", "DKMS", "git send-email / RFC", "Shell"],
    media: {
      webp: "assets/art-rtl8852ce.webp",
      fallback: "assets/art-rtl8852ce.jpg",
      width: 1120,
      height: 630,
      alt: "Translucent burgundy glass and liquid-bronze RF waves passing through an antique gold meridian representing phase-locked RTL8852CE Bluetooth and Wi-Fi coexistence"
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
      "Isolated WL firmware silently rejecting 35/35 stock SET_CX_POLICY H2C commands on RTL8852CE.",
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
    plate: "06",
    title: "gaze-turbo",
    version: "v0.6.1-turbo.1",
    eyebrow: "Low-Latency Rust V4L2/ONNX IR Face Unlock",
    captionStat: "537.3 -> 325.0 ms PAM · 839.4 -> 263.3 MiB VSZ · 5 PRs merged",
    summary:
      "Performance fork of GunduLabs/gaze (v0.6.1) with 5 PRs merged upstream, cutting live FX608JHR PAM unlock p50 to 325.0 ms single-frame / 415.5 ms default and daemon VSZ by 68.6% to 263.3 MiB.",
    categories: ["rust", "kernel-hardware", "ai-mcp"],
    stack: ["Rust", "V4L2 mmap", "ONNX Runtime", "D-Bus", "PAM", "Zero-Copy IR"],
    media: {
      webp: "assets/art-gaze.webp",
      fallback: "assets/art-gaze.jpg",
      width: 1120,
      height: 630,
      alt: "Luminous optical contour sculpture representing zero-copy 850 nm infrared biometric unlock latency in gaze-turbo"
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

export const TELEMETRY_SPECIMENS = [
  {
    id: "gaze",
    tabLabel: "01 · Gaze Turbo IR",
    eyebrow: "Hardware Specimen I · FX608JHR Infrared V4L2",
    title: "Cutting Linux IR Face-Unlock Latency & Daemon Footprint",
    subtitle: "Measured post-v0.6.1 PAM latency & VSZ after 5 upstream merged PRs (#1099–#1102, #1119).",
    calloutLabel: "Daemon VSZ Delta",
    calloutValue: "−68.6%",
    calloutDetail: "839.4 MiB stock → 263.3 MiB live",
    modes: [
      {
        id: "latency",
        label: "Unlock Latency (ms)",
        unit: "ms",
        rows: [
          { label: "Stock v0.6.1 PAM", note: "Baseline upstream daemon", value: 537.3, max: 560, tone: "coral", display: "537.3 ms" },
          { label: "Turbo PAM Default", note: "Multi-frame confirmation", value: 415.5, max: 560, tone: "silver", display: "415.5 ms" },
          { label: "Turbo PAM Single-Frame", note: "−39.5% latency vs stock", value: 325.0, max: 560, tone: "champagne", display: "325.0 ms" },
          { label: "Warm CLI Median (p50)", note: "Direct V4L2 mmap GREY", value: 323.0, max: 560, tone: "silk", display: "323.0 ms" }
        ]
      },
      {
        id: "memory",
        label: "Virtual Memory (MiB)",
        unit: "MiB",
        rows: [
          { label: "Stock v0.6.1 Daemon", note: "Duplicate ONNX + PipeWire graph", value: 839.4, max: 900, tone: "coral", display: "839.4 MiB" },
          { label: "Turbo Shared Pool Daemon", note: "Lazy ONNX + scratch tensor reuse (−68.6%)", value: 263.3, max: 900, tone: "champagne", display: "263.3 MiB" }
        ]
      }
    ],
    footnote: "Verified via 23/23 gaze doctor checks on ASUS FX608JHR."
  },
  {
    id: "coex",
    tabLabel: "02 · Realtek rtw89",
    eyebrow: "Hardware Specimen II · Linux Kernel 802.11ax + BT Coexistence",
    title: "Resolving 35/35 Realtek Firmware Command Refusals",
    subtitle: "Bluetooth A2DP packet delivery measured under sustained 25 Mbit/s Wi-Fi iperf3 traffic.",
    calloutLabel: "FW Rejections Eliminated",
    calloutValue: "35 / 35",
    calloutDetail: "checkpatch --strict clean (0001–0007)",
    modes: [
      {
        id: "24g",
        label: "2.4 GHz (40 MHz)",
        unit: "%",
        rows: [
          { label: "Stock rtw89 Driver", note: "Severe frame starvation & A2DP dropouts (35 H2C refusals)", value: 2, max: 100, tone: "coral", display: "0%" },
          { label: "Patched v2.0.0 + RFC", note: "Zero stalls under 25 Mbit/s Wi-Fi load", value: 100, max: 100, tone: "champagne", display: "100%" }
        ]
      },
      {
        id: "5g",
        label: "5 GHz Wi-Fi",
        unit: "%",
        rows: [
          { label: "Stock rtw89 Driver", note: "Frequent coexistence stalls", value: 27, max: 100, tone: "coral", display: "27%" },
          { label: "Patched v2.0.0 + RFC", note: "Zero stalls · steady A2DP cadence", value: 98, max: 100, tone: "silk", display: "98%" }
        ]
      }
    ],
    footnote: "Standalone linux-wireless RFC verified against mainline v7.3+ firmware encodings + DKMS v2.0.0."
  },
  {
    id: "footprint",
    tabLabel: "03 · Daemon Footprint",
    eyebrow: "Hardware Specimen III · Compiled Binary & Idle Budgets",
    title: "Deterministic Strip, LTO & Zero-Polling Desktop Footprints",
    subtitle: "Compiled native artifact sizes and idle runtime overhead across flagship Rust & GNOME systems.",
    calloutLabel: "Asusius Suite Verified",
    calloutValue: "2,088",
    calloutDetail: "Automated Rust, Python & GJS tests",
    modes: [
      {
        id: "binaries",
        label: "Compiled Sizes (KiB / MiB)",
        unit: "MiB",
        rows: [
          { label: "asusius-helper", note: "#![forbid(unsafe_code)] polkit sysfs guard", value: 0.33, max: 4.5, tone: "champagne", display: "339 KiB" },
          { label: "bordeaux-studio", note: "Native Rust GTK4/Libadwaita Studio", value: 0.76, max: 4.5, tone: "silk", display: "777 KiB" },
          { label: "bordeaux CLI", note: "Deterministic theme & bootloader serializer", value: 0.83, max: 4.5, tone: "silver", display: "846 KiB" },
          { label: "espial", note: "Daemon + CLI + stdio MCP (53 crates, 0 unsafe)", value: 2.11, max: 4.5, tone: "champagne", display: "2.11 MiB" },
          { label: "asusiusd", note: "Hardware daemon + SO_PEERCRED IPC", value: 2.34, max: 4.5, tone: "silver", display: "2.34 MiB" },
          { label: "hippocrene-audio", note: "PipeWire FFT level sidecar (0.19% idle shell)", value: 3.11, max: 4.5, tone: "coral", display: "3.11 MiB" }
        ]
      },
      {
        id: "idle",
        label: "Steady-State Desktop Budgets",
        unit: "score",
        rows: [
          { label: "Bordeaux GLSL Shell", note: "Zero offscreen FBO allocations at rest", value: 100, max: 100, tone: "champagne", display: "0 fps idle" },
          { label: "Hippocrene Player", note: "Analytic springs settled · 0-leak teardown", value: 100, max: 100, tone: "silk", display: "0.19% CPU" },
          { label: "Espial GNOME Indicator", note: "Event-driven D-Bus & file watches only", value: 100, max: 100, tone: "champagne", display: "0 timers" },
          { label: "WCAG 2.1 Token Audit", note: "Verified color contrast matrix across surfaces", value: 100, max: 100, tone: "silk", display: "378 / 378" }
        ]
      }
    ],
    footnote: "Measured on x86_64 Linux with strip + LTO builds and headless GNOME Shell trace suites."
  }
];

export const CASE_STUDIES = [
  {
    slug: "lex-suprema",
    code: "CS-01",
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
    code: "CS-02",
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
    code: "CS-03",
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
    code: "CS-04",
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
    code: "CS-05",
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
    short: "Systems & Kernel",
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
    short: "Applied AI & MCP",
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
    short: "Linux Desktop & GLSL",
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

export const SCOPE_TIERS = [
  {
    id: "audit",
    label: "1–2 Week Audit",
    summary: "Root-cause profiling, bottleneck reproduction, and concrete patch roadmap."
  },
  {
    id: "build",
    label: "Scoped Implementation",
    summary: "Full milestone delivery with tests, CI gates, and packaging."
  },
  {
    id: "advisory",
    label: "Architecture Advisory",
    summary: "Ongoing technical review, verification design, and upstreaming support."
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
