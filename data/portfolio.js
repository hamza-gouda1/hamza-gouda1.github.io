export const PROFILE = {
  name: "Hamza Gouda",
  handle: "hamza-gouda1",
  role: "Systems, Rust & AI Infrastructure Engineer",
  location: "Cairo, Egypt",
  languages: "Bilingual EN / AR",
  availability: "Available for Remote Contracts",
  email: "hraafat357@gmail.com",
  cvUrl: "assets/Hamza_Gouda_CV.pdf",
  github: "https://github.com/hamza-gouda1",
  linkedin: "https://www.linkedin.com/in/hamzagouda/",
  upwork: "https://www.upwork.com/freelancers/~012b3a81e8673146b8",
  siteUrl: "https://hamza-gouda1.github.io/"
};

export const FILTER_CATEGORIES = [
  { id: "all", label: "All Work (9)" },
  { id: "systems", label: "Systems & Embedded (7)" },
  { id: "desktop", label: "GNOME Desktop (4)" },
  { id: "commercial", label: "Commercial Web (2)" }
];

export const FLAGSHIP_PROJECTS = [
  {
    slug: "asusius",
    title: "Asusius",
    version: "v1.7.0",
    isPrivate: false,
    eyebrow: "Pure-Rust Hardware Control · Direct /sys + USB HID + GTK4 + MCP",
    captionStat: "5.55 MiB live daemon · Direct /sys + USB HID Aura · 2,689 Rust · 1,025 GJS tests",
    fieldNoteUrl: "writing/asusius-rust-d3cold/",
    fieldNoteTitle: "Rewriting Asusius in Pure Rust Without Waking D3cold",
    fieldNoteReadTime: "5 min read",
    tryLabel: "Install Latest Release (GitHub v1.7.0 .deb)",
    tryCmd: "curl -fLO https://github.com/hamza-gouda1/asusius/releases/download/v1.7.0/asusius_1.7.0_amd64.deb && sudo apt install ./asusius_1.7.0_amd64.deb",
    tryNote: "SLSA v1 attested .deb from GitHub Releases. Preview safely without ASUS hardware via ASUSIUS_FAKE_WORLD=1 asusius-gui.",
    pipeline: [
      { label: "GTK4 / Adwaita", detail: "21-page pure-Rust reactive UI isolated from hardware writes and QA harness code (--features qa)." },
      { label: "Unix Socket IPC", detail: "Typed ConfigPatch messages travel over a local Unix domain socket with strict schema validation." },
      { label: "asusiusd (5.55 MiB)", detail: "Live background daemon holding 0 /dev/nvidia* FDs so hybrid RTX GPUs stay parked in D3cold." },
      { label: "Direct /sys + USB HID", detail: "Reads/writes kernel sysfs, asus-armoury, and USB HID Aura packets directly (asusd strictly optional)." },
      { label: "321 KiB polkit", detail: "Minimal forbid(unsafe_code) privilege helper scoped exclusively to validated root sysfs mutations." }
    ],
    deltas: [
      {
        label: "Daemon Memory (Python → Pure Rust)",
        before: "314 MiB",
        after: "5.55 MiB",
        beforePct: 100,
        afterPct: 4,
        beforeNum: 314,
        afterNum: 5.55,
        decimals: 2,
        unit: " MiB",
        note: "−98.2% RSS · 0 dGPU FDs",
        beforeExplain: "The earlier Python + PyGObject UI kept 314 MiB resident in RAM and risked poking NVIDIA nodes while idle.",
        afterExplain: "Pure-Rust asusiusd idles at 5.55 MiB VmRSS (3.19 MiB PSS) with 0 /dev/nvidia* file descriptors, leaving the dGPU asleep in D3cold."
      },
      {
        label: "Live / Disk Scan Peak (v1.5.3 → v1.5.4)",
        before: "967.1 MiB",
        after: "93.4 MiB",
        beforePct: 100,
        afterPct: 10,
        beforeNum: 967.1,
        afterNum: 93.4,
        decimals: 1,
        unit: " MiB",
        note: "−90.3% peak RSS",
        beforeExplain: "Parallel jwalk + rayon workers cloned directory paths across arenas, spiking to 967.1 MiB VmHWM on 2.56M inodes.",
        afterExplain: "A single-thread iterative DFS scanner with a contiguous name arena and flat CSR pool cut peak RAM by 90.3%."
      }
    ],
    summary:
      "ASUS TUF/ROG Linux hardware suite in pure Rust: Standalone Phase 2 direct /sys + USB HID Aura + expanded asus-armoury + least-privilege udev rules (asusd optional), live daemon at 5.55 MiB VmRSS (3.19 MiB PSS, zero idle /dev/nvidia* FDs in D3cold, v1.6.0 baseline), 24.1–35.8 ms PPD switching (30.5–54.2 ms RGB), cardwire GPU switching with legacy supergfxd fallback, APT/dnf/pacman/zypper updates parity, attested prebuilt .deb releases, 21-page Bordeaux GTK4/Libadwaita UI, 321 KiB forbid(unsafe_code) helper, deterministic EGO bundler, and approval-gated MCP server.",
    categories: ["systems", "desktop"],
    stack: ["Rust Workspace", "Direct /sys + udev", "GTK 4 / Libadwaita", "cardwire D-Bus", "GNOME Quick Settings", "MCP Server", "SLSA CI"],
    media: {
      webp: "assets/asusius-ui.webp",
      fallback: "assets/asusius-ui.jpg",
      width: 1200,
      height: 750,
      alt: "Asusius dashboard on an ASUS TUF Gaming F16 showing CPU temperature, fan speed, GPU status and battery charge."
    },
    metrics: [
      { label: "Live Daemon", value: "5.55 MiB RSS · 3.19 MiB PSS" },
      { label: "Switch Latency", value: "24.1–35.8 ms · RGB 30.5–54.2 ms" },
      { label: "GPU Backend", value: "cardwire + supergfxd fallback" },
      { label: "Automated Suites", value: "2,689 Rust · 1,025 GJS" },
      { label: "Wayland UI QA", value: "105/105 Mutter pass" },
      { label: "Polkit Helper", value: "321 KiB · 0 unsafe" }
    ],
    highlights: [
      "Standalone Phase 2 adds direct USB HID Aura discovery/packets (hid.rs, excluding LampArray PID 0x19B6), expanded asus-armoury metadata/bounds, AC/battery keyboard idle controls, DMI quirks, and least-privilege udev/sysusers rules alongside the 321 KiB forbid(unsafe_code) polkit helper (asusd optional).",
      "Live v1.6.0 FX608JHR daemon baseline measures 5.55 MiB VmRSS (3.19 MiB PSS, 0.73 MiB Pss_Anon, 0 kB SwapPss, 4 threads with POLLPRI watcher) with zero idle /dev/nvidia* descriptors so hybrid dGPUs stay in D3cold.",
      "Non-APT Updates parity (dnf4/dnf5, pacman, zypper with DOCTYPE/ENTITY rejection), PackageKitBackend bounded unreachable-host retry, deb822/IPv6/proxy preflight hardening, cardwire GPU-mode backend with legacy supergfxd fallback, and SLSA v1 attested prebuilt .deb packages.",
      "21-page GTK4/Libadwaita UI (v1.7.0 --measure peak: 73.79 MiB RSS / 37.00 MiB PSS; 5-sweep --soak: 74.55 MiB RSS / +0.37 MiB drift) passes 105/105 isolated headless Mutter layout checks, 2,689 Rust tests, and 1,025 GJS assertions across 7 suites (deterministic EGO bundler)."
    ],
    architecture:
      "Six-crate workspace (asusius-core, asusius-sys, asusius-helper, asusiusd, asusius-cli, asusius-gui) separating hardware sysfs access, atomic ConfigPatch writes, polkit elevation, and GTK4 UI state.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/asusius" },
      { label: "Releases (v1.7.0)", url: "https://github.com/hamza-gouda1/asusius/releases/tag/v1.7.0" },
      { label: "Performance Docs", url: "https://github.com/hamza-gouda1/asusius/blob/main/docs/PERFORMANCE.md" },
      { label: "Serverdex (#2/445 · Grade A)", url: "https://serverdex.io/server/io-github-hamza-gouda1-asusius" },
      { label: "mcprush (Grade A)", url: "https://mcprush.com/hamza-gouda1/asusius-mcp" }
    ]
  },
  {
    slug: "rtl8852ce-bt-coex",
    title: "RTL8852CE BT Coexistence",
    version: "v2.0.0",
    isPrivate: false,
    eyebrow: "Linux Kernel · rtw89 Firmware Boundary",
    captionStat: "35/35 stock FW refusals · 5 GHz 0–7% → 100% · 2.4 GHz hotspot 27% → 98–100% · 7 kernel patches",
    fieldNoteUrl: "writing/rtw89-coex/",
    fieldNoteTitle: "35/35 Firmware Refusals in Realtek rtw89",
    fieldNoteReadTime: "4 min read",
    tryLabel: "Clone Official Kernel Patch Repo",
    tryCmd: "git clone --depth 1 https://github.com/hamza-gouda1/rtl8852ce-bt-coex.git",
    tryNote: "Includes pre-7.3 DKMS patches, bt-afh-guard, and checkpatch-clean [PATCH RFC rtw-next] for v7.3+.",
    pipeline: [
      { label: "A2DP Stream", detail: "PipeWire/BlueZ transmits stereo Bluetooth audio frames alongside 25 Mbit/s UDP Wi-Fi load." },
      { label: "rtw89 Driver", detail: "Linux kernel Wi-Fi driver computes coexistence policy structs and dispatches H2C commands." },
      { label: "v7 11 B H2C TLV", detail: "Patch 0005 aligns the 3-byte TLV header so FW 0.27.125.0/129.4 accepts policies (3/3 ret 0 acks)." },
      { label: "Firmware TDMA", detail: "Card firmware schedules time-division slots cleanly between Wi-Fi bursts and Bluetooth audio." },
      { label: "100% Delivery", detail: "Restores 65.1 kB/s 5 GHz A2DP delivery with zero stalls > 50 ms across 15 s A/B/A windows." }
    ],
    deltas: [
      {
        label: "5 GHz Campus A2DP (25 Mbit/s Wi-Fi)",
        before: "0–7%",
        after: "100%",
        beforePct: 7,
        afterPct: 100,
        beforeNum: 7,
        afterNum: 100,
        decimals: 0,
        unit: "%",
        note: "0 stalls > 50 ms",
        beforeExplain: "Stock rtw89 sent legacy 14 B v3 headers; firmware refused 35/35 SET_CX_POLICY commands with ret 3, collapsing audio to 0–7%.",
        afterExplain: "Aligning the 11 B v7 TLV header got 3/3 firmware acks and restored 100% glitch-free A2DP (0 stalls > 50 ms)."
      },
      {
        label: "2.4 GHz Hotspot A2DP (PS-TDMA Override)",
        before: "27%",
        after: "98–100%",
        beforePct: 27,
        afterPct: 100,
        beforeNum: 27,
        afterNum: 99,
        decimals: 0,
        unit: "%",
        note: "63.9–65.1 kB/s",
        beforeExplain: "Without PS-TDMA scheduling under heavy 2.4 GHz traffic, Bluetooth headphones dropped 73% of audio frames.",
        afterExplain: "Null-frame PS-TDMA scheduling restored 98–100% delivery (63.9–65.1 kB/s) while keeping 3.1–3.3 MB/s Wi-Fi throughput."
      }
    ],
    summary:
      "Traced Realtek RTL8852CE Bluetooth A2DP dropouts under 25 Mbit/s Wi-Fi load on FX608JHR to 35/35 stock SET_CX_POLICY firmware refusals (v3 vs v7 TLV header mismatch). Patched kernel builds lifted 5 GHz campus delivery from 0–7% to 100% and 2.4 GHz hotspot delivery (with PS-TDMA override) from 27% to 98–100%; 2.4 GHz campus AP retest remains pending.",
    categories: ["systems"],
    stack: ["Linux Kernel C", "rtw89 / H2C", "checkpatch --strict", "BlueZ / A2DP", "DKMS", "mainline v7.3+ (inspected)"],
    media: {
      webp: "assets/art-rtl8852ce.webp",
      fallback: "assets/art-rtl8852ce.jpg",
      width: 1200,
      height: 750,
      alt: "Sculptural deep wine and brass glass interference wave representing RTL8852CE Wi-Fi and Bluetooth coexistence."
    },
    metrics: [
      { label: "Stock FW Refusals", value: "35/35 -> 3/3 ok" },
      { label: "5 GHz Campus (0005/06)", value: "0–7% -> 100%" },
      { label: "2.4 GHz Hotspot (TDMA)", value: "27% -> 98–100%" },
      { label: "2.4 GHz Campus AP", value: "8–16% (retest pending)" },
      { label: "Baseline Trace", value: "37,149 ACL (600 s)" },
      { label: "Kernel Patches", value: "7 checkpatch clean" }
    ],
    highlights: [
      "H2C done-acks proved RTL8852CE firmware 0.27.125.0 and 0.27.129.4 rejected 35/35 stock SET_CX_POLICY commands with ret 3 until patch 0005 aligned the 11 B v7 TLV header (3/3 accepted).",
      "Under 25 Mbit/s UDP Wi-Fi load (15 s A/B/A windows against a separate 600 s, 37,149-frame 65.1 kB/s baseline): 5 GHz campus rose from 0–7% to 100%, and 2.4 GHz hotspot rose from 27% to 98–100% with zero stalls.",
      "Uncovered a second reason-7 deauthentication bug on strict 2.4 GHz APs when idle Wi-Fi selected AUTO_TD20B1 without null-frame power save; PAUTO_TD50B1 patch retest on that AP and booted v7.3+ hardware check are pending."
    ],
    architecture:
      "Separates the TLV format fix for pre-7.3 kernels (DKMS v2.0.0) from the 1-line checkpatch-clean [PATCH RFC rtw-next] PS-TDMA change inspected against mainline v7.3-rc1+.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/rtl8852ce-bt-coex" },
      { label: "Root Cause (ROOT-CAUSE.md)", url: "https://github.com/hamza-gouda1/rtl8852ce-bt-coex/blob/main/docs/ROOT-CAUSE.md" },
      { label: "Measurements (MEASUREMENTS.md)", url: "https://github.com/hamza-gouda1/rtl8852ce-bt-coex/blob/main/docs/MEASUREMENTS.md" }
    ]
  },
  {
    slug: "gaze-turbo",
    title: "gaze-turbo",
    version: "v0.7.0 base",
    isPrivate: false,
    eyebrow: "Rust Biometric Latency · 7 Merged Upstream PRs",
    captionStat: "7 PRs merged in GunduLabs/gaze · live v0.7.0 p50 324.0 ms · 74.0 MB cgroup · 269.7 MiB VSZ",
    fieldNoteUrl: "writing/gaze-turbo-v4l2/",
    fieldNoteTitle: "Cutting Linux IR Face Unlock from 537 ms to 324 ms",
    fieldNoteReadTime: "5 min read",
    tryLabel: "Install Overlay from GitHub (v0.7.0 base)",
    tryCmd: "git clone --depth 1 https://github.com/hamza-gouda1/gaze-turbo.git && cd gaze-turbo && sudo ./scripts/install-local.sh",
    tryNote: "Installs systemd drop-in, uvcvideo wake udev rule, and includes 1-command rollback-stock.sh.",
    pipeline: [
      { label: "3277:0096 IR Cam", detail: "Active-strobe monochrome IR camera runs 640×360 GREY @ 15.0 fps (~296 ms physical UVC boot floor)." },
      { label: "V4L2 mmap GREY", detail: "Reads monochrome IR frames straight from kernel mmap buffers without BGR-to-RGB pixel copies." },
      { label: "Strobe Gate", detail: "Confirms active emitter modulation (strobe_delta=70) and skips steady-dim frames with zero allocation." },
      { label: "Shared ONNX Pool", detail: "Lazily loads only needed models onto a shared 4-thread ORT pool with reused scratch tensors." },
      { label: "324 ms Unlock", detail: "Returns PAM auth in 324.0 ms median (10/10 pass) inside a 74.0 MB cgroup and 269.7 MiB VSZ." }
    ],
    deltas: [
      {
        label: "Unlock p50 Latency (v0.6.1 Stock → v0.7.0 1-frame)",
        before: "537.3 ms",
        after: "324.0 ms",
        beforePct: 100,
        afterPct: 60,
        beforeNum: 537.3,
        afterNum: 324.0,
        decimals: 1,
        unit: " ms",
        note: "10/10 pass · ~296 ms cam floor",
        beforeExplain: "Cold ONNX session creation, redundant BGR conversions, and serialized D-Bus checks stalled sudo/login prompts for > 0.5 s.",
        afterExplain: "Direct V4L2 GREY mmap, warm shared ONNX pools, and active-IR strobe cut median unlock to 324.0 ms (near the ~296 ms camera floor)."
      },
      {
        label: "Daemon Virtual Memory (VSZ)",
        before: "839.4 MiB",
        after: "269.7 MiB",
        beforePct: 100,
        afterPct: 32,
        beforeNum: 839.4,
        afterNum: 269.7,
        decimals: 1,
        unit: " MiB",
        note: "74.0 MB cgroup · 0 B swap",
        beforeExplain: "Eagerly loading unused RGB/MiniFASNet sessions and unbounded glibc arenas inflated daemon virtual memory to 839.4 MiB.",
        afterExplain: "Lazy session loading plus MALLOC_ARENA_MAX=2 cut daemon VSZ by 68% with 74.0 MB cgroup memory and 0 B swap."
      }
    ],
    summary:
      "Turned Linux V4L2 and ONNX IR face-unlock profiling into 7 merged upstream PRs in GunduLabs/gaze (#1099–#1102, #1119, #1317, #1318). Rebased cleanly onto v0.7.0 (1,118 Rust tests, 0 advisories, +11 KiB delta). Live FX608JHR v0.7.0 single-frame benchmark (N=10): 10/10 pass, p50 324.0 ms (323–1618 ms), 74.0 MB cgroup (74.1 MB peak), 269.7 MiB VSZ, 0 B swap. Historical v0.6.1 default PAM (N=3): 537.3 ms → 415.5 ms at 263.3 MiB VSZ.",
    categories: ["systems"],
    stack: ["Rust", "V4L2 mmap GREY/NV12", "ONNX Runtime", "Linux PAM", "systemd / D-Bus", "1,118 Rust tests"],
    media: {
      webp: "assets/art-gaze.webp",
      fallback: "assets/art-gaze.jpg",
      width: 1200,
      height: 750,
      alt: "Low-key chiaroscuro portrait swept by a crimson infrared scan band representing gaze-turbo."
    },
    metrics: [
      { label: "Upstream PRs", value: "7 merged" },
      { label: "v0.7.0 Tests", value: "1,118 passed · 0 advisories" },
      { label: "Live v0.7.0 CLI", value: "p50 324.0 ms · 10/10 pass" },
      { label: "Live v0.7.0 Cgroup", value: "74.0 MB (74.1 MB peak)" },
      { label: "Live v0.7.0 VSZ", value: "269.7 MiB · 0 B swap" },
      { label: "v0.6.1 Default PAM", value: "415.5 ms (vs 537.3)" }
    ],
    highlights: [
      "Upstreamed 7 isolated PRs into GunduLabs/gaze: lazy shared ONNX pools (#1099), zero-copy IR scratch tensors (#1100), parallel D-Bus/PipeWire probes (#1101), direct V4L2 GREY mmap (#1102), wake pre-warm (#1119), Rust 1.101 clippy (#1317), and zero-alloc dim IR skipping (#1318).",
      "Live FX608JHR v0.7.0 single-frame strobe run (sha256:4e5c396b6ea6): 10/10 pass, p50 324.0 ms (min 323 ms, max 1618 ms, mean 487.7 ms), 74.0 MB cgroup (peak 74.1 MB), 269.7 MiB VSZ, 102.5 MiB RSS, 0 B swap, strobe_delta=70, sim=0.8151.",
      "Historical v0.6.1 matched default Turbo PAM run dropped from 537.3 ms (839.4 MiB VSZ) to 415.5 ms (263.3 MiB VSZ); opt-in single-frame trades multi-frame liveness checks for lowest latency."
    ],
    architecture:
      "Removes cold ONNX session creation, redundant BGR-to-RGB pixel copies on monochrome IR streams, and serialized D-Bus probing from the interactive PAM critical path.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/gaze-turbo" },
      { label: "Upstream GunduLabs/gaze", url: "https://github.com/GunduLabs/gaze" },
      { label: "Verified Benchmarks", url: "https://github.com/hamza-gouda1/gaze-turbo#live-on-hardware-v070-benchmark-fx608jhr-2026-12-26" }
    ]
  },
  {
    slug: "espial",
    title: "Espial",
    version: "v0.4.0",
    isPrivate: false,
    eyebrow: "Quota Telemetry & Read-Only MCP · Rust",
    captionStat: "2.21 MiB stripped · 0 unsafe · 8 providers + custom HTTPS · 97 Rust tests",
    fieldNoteUrl: null,
    tryLabel: "Install Official Crate (crates.io)",
    tryCmd: "cargo install espial",
    tryNote: "Stripped 2.21 MiB binary (0 unsafe). Or download the v0.4.0 tarball + GNOME Shell extension from GitHub Releases.",
    pipeline: [
      { label: "8 Providers / Keyring", detail: "Table-driven HTTPS adapters read Codex, Claude, Antigravity, Z.ai, OpenRouter, DeepSeek, Kimi, and custom endpoints." },
      { label: "espial Core (53 crates)", detail: "Zero-unsafe Rust core with strict finite-number checks, 1 MiB response cap, and secret redaction." },
      { label: "Snapshot Store", detail: "Persists normalized quota and monetary balance snapshots locally for trend and alert evaluation." },
      { label: "Read-Only MCP", detail: "Exposes rate-limited read-only stdio MCP tools verified on Glama and mcpservers.org." },
      { label: "GNOME Shell", detail: "Zero-polling desktop indicator reacts to D-Bus/snapshot updates instead of timer loops." }
    ],
    deltas: [],
    summary:
      "Multi-account AI subscription & balance monitor in Rust (2.21 MiB stripped binary, 0 unsafe blocks, 53 locked crates) spanning Codex, Antigravity, Claude, Z.ai, OpenRouter, DeepSeek, Kimi, and a declarative custom HTTPS provider, plus a systemd daemon, zero-polling GNOME Shell extension, and read-only stdio MCP server.",
    categories: ["systems", "desktop"],
    stack: ["Rust", "8 Providers + Custom HTTPS", "MCP (stdio)", "GNOME Shell 45–49", "0 unsafe", "crates.io"],
    media: {
      webp: "assets/espial-ui.webp",
      fallback: "assets/espial-ui.jpg",
      width: 1200,
      height: 750,
      alt: "Venetian ochre watchtower oculus with a brass spyglass overlooking the sea representing Espial."
    },
    metrics: [
      { label: "Stripped Binary", value: "2.21 MiB" },
      { label: "Memory Safety", value: "0 unsafe" },
      { label: "Providers", value: "7 built-in + custom" },
      { label: "Locked Graph", value: "53 crates (+0 delta)" },
      { label: "GNOME Shell", value: "Zero timer poll" },
      { label: "Automated Tests", value: "97 Rust (26 mock HTTP)" }
    ],
    highlights: [
      "Table-driven provider registry covering Codex, Antigravity, Claude, Z.ai, OpenRouter, DeepSeek, Kimi (global & .cn), and a declarative custom HTTPS endpoint (zero redirects, 1 MiB cap, keyring auth).",
      "Published on crates.io, Glama, and mcpservers.org with secret redaction, strict finite-number validation, and rate-limited read-only stdio MCP tools."
    ],
    architecture:
      "Separates quota/balance collection (src/providers/), monetary Snapshot tracking, and read-only stdio MCP serialization across compact Rust modules with only serde, serde_json, and ureq.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/espial" },
      { label: "crates.io", url: "https://crates.io/crates/espial" },
      { label: "Glama", url: "https://glama.ai/mcp/servers/hamza-gouda1/espial" },
      { label: "mcpservers.org", url: "https://mcpservers.org/servers/hamza-gouda1/espial" },
      { label: "Release v0.4.0", url: "https://github.com/hamza-gouda1/espial/releases/tag/v0.4.0" }
    ]
  },
  {
    slug: "bordeaux-gnome",
    title: "Bordeaux GNOME & Studio",
    version: "v0.4.8",
    isPrivate: false,
    eyebrow: "GNOME 46–49 Design System · Rust + GLSL",
    captionStat: "Featured in awesome-ricing (#97) · 0 fps idle GLSL · 844 KiB Rust Studio · 399/399 WCAG pairs",
    fieldNoteUrl: null,
    tryLabel: "Install Latest from GitHub",
    tryCmd: "git clone --depth 1 https://github.com/hamza-gouda1/bordeaux-gnome.git && cd bordeaux-gnome && ./install.sh",
    tryNote: "Supports --dry-run, --build-studio, --flatpak, and reversible ./uninstall.sh.",
    pipeline: [
      { label: "OKLCH Tokens", detail: "Single declarative palette file drives dark (Bordeaux/Oxblood) and light (Merlot Day) themes." },
      { label: "Python Generator", detail: "Compiles tokens and runs 399/399 automated WCAG 2.1 contrast assertions across every surface pair." },
      { label: "GNOME / GTK3·4 / GDM", detail: "Applies atomic reversible styling across Shell, GTK3/4, GRUB, Plymouth, and GDM targets." },
      { label: "GLSL Direct Stage", detail: "Zero-FBO Clutter/Cogl shaders eliminate offscreen buffer churn and settle to 0 fps when idle." },
      { label: "844 KiB Studio", detail: "Compact native Rust GTK4 companion configures variants and live options without a background daemon." }
    ],
    deltas: [],
    summary:
      "GNOME 46–49 design system featured in fosslife/awesome-ricing (#97), pairing direct-stage zero-FBO GLSL shaders (0 fps idle, 114/114 frame-trace checks, autohide dock FBO & DateMenu QA) with an 844 KiB Rust GTK4 Studio, 399/399 WCAG 2.1 contrast verification, and 31/31 repo checks.",
    categories: ["desktop", "systems"],
    stack: ["Rust", "GTK 4 / Libadwaita", "GJS", "GLSL / Cogl", "GNOME 46–49", "Nix / Arch / Deb"],
    media: {
      webp: "assets/bordeaux-desktop.webp",
      fallback: "assets/bordeaux-desktop.jpg",
      width: 1200,
      height: 750,
      alt: "Bordeaux GNOME desktop with a dark wine theme, a left dock and overlapping Files, Terminal and Calculator windows."
    },
    metrics: [
      { label: "Idle Shader Cost", value: "0 fps idle" },
      { label: "Studio Binary", value: "844 KiB" },
      { label: "CLI Binary", value: "846 KiB" },
      { label: "WCAG Audit", value: "399/399 pairs" },
      { label: "Motion QA", value: "114/114 trace" },
      { label: "Repo Checks", value: "31/31 pass" }
    ],
    highlights: [
      "Direct-stage zero-FBO Clutter/Cogl shaders eliminate offscreen framebuffer allocation churn, settle to 0 fps when idle, and pass autohide dock offscreen-FBO regression QA across all three variants.",
      "Verified on GNOME 46–49 with 399/399 dark/light WCAG 2.1 contrast pair checks (Merlot Day fzf 5.34:1) and 114/114 frame-trace checks across all three variants."
    ],
    architecture:
      "Compiles declarative OKLCH palette tokens into GNOME Shell, GTK3/4, GRUB, Plymouth, and GDM targets via reversible atomic writes with zero background daemon.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/bordeaux-gnome" },
      { label: "Release v0.4.8", url: "https://github.com/hamza-gouda1/bordeaux-gnome/releases/tag/v0.4.8" },
      { label: "awesome-ricing (#97)", url: "https://github.com/fosslife/awesome-ricing/pull/97" }
    ]
  },
  {
    slug: "hippocrene",
    title: "Hippocrene",
    version: "v0.1.8",
    isPrivate: false,
    eyebrow: "GNOME 46 Top-Bar Player · GLSL + PipeWire",
    captionStat: "0 fps paused · 0.19% i915 render at 165 Hz · 3.11 MiB Rust PipeWire helper · Arabic RTL Pango",
    fieldNoteUrl: null,
    tryLabel: "Install Latest from GitHub (User-Only)",
    tryCmd: "git clone --depth 1 https://github.com/hamza-gouda1/hippocrene.git && cd hippocrene && ./install.sh",
    tryNote: "Installs cleanly to ~/.local/share/gnome-shell/extensions (never run with sudo); builds the 3.11 MiB Rust PipeWire helper.",
    pipeline: [
      { label: "MPRIS / Spotify PKCE", detail: "Syncs playback state from system MPRIS players and Spotify PKCE queue controls over D-Bus/HTTPS." },
      { label: "3.11 MiB PipeWire FFT", detail: "Dedicated stripped Rust audio helper streams frequency levels with immediate pipe cleanup on stop." },
      { label: "LRCLIB + Pango RTL", detail: "Fetches time-synced lyrics and shapes Arabic RTL + English LTR lines natively with Pango." },
      { label: "Direct-Stage GLSL", detail: "Drives damped springs analytically without feedback buffers for smooth 165 Hz top-bar visuals." },
      { label: "0 fps Paused", detail: "Drops shader state to 0 fps paused (0.19% Intel i915 render occupancy, 1.30% whole-Shell CPU)." }
    ],
    deltas: [],
    summary:
      "Direct-stage GLSL top-bar media player tested on GNOME Shell 46 at 165 Hz: settles to 0 fps paused (0.19% i915 GPU render occupancy / 1.87 ms/s; 1.30% whole-Shell CPU) with Arabic RTL Pango synced LRCLIB lyrics, bounded pipe cleanup (22/22 suites), and a 3.11 MiB stripped Rust PipeWire helper.",
    categories: ["desktop", "systems"],
    stack: ["GJS (GNOME 46)", "GLSL / Cogl", "Rust PipeWire (3.11 MiB)", "Pango RTL", "LRCLIB", "Spotify PKCE"],
    media: {
      webp: "assets/hippocrene-ui.webp",
      fallback: "assets/hippocrene-ui.jpg",
      width: 1200,
      height: 750,
      alt: "Hippocrene GNOME top-bar media player cards showing Arabic RTL synced lyrics and Spotify queue on a warm Bordeaux backdrop."
    },
    metrics: [
      { label: "Paused Idle", value: "0 fps · 0.19% i915" },
      { label: "Whole-Shell CPU", value: "1.30% (165 Hz window)" },
      { label: "PipeWire Binary", value: "3.11 MiB stripped" },
      { label: "Playing Helper", value: "3.11–3.16 MB PSS" },
      { label: "Test Suites", value: "22/22 · 81/81 trace" },
      { label: "Target Tested", value: "GNOME Shell 46" }
    ],
    highlights: [
      "Measured paused on GNOME 46 at 165 Hz: 0 fps shader state, 0.19% (1.87 ms/s) Intel i915 render occupancy, and 1.30% whole-Shell CPU.",
      "Native Pango RTL/LTR shaping for Arabic and English LRCLIB synced lyrics paired with Spotify PKCE queue controls.",
      "Immediate stdout pipe cleanup on stop/restart (25-cycle flooding tests, 22/22 suites), 81/81 animation trace checks, and clean lock/disable teardown for the 3.11 MiB Rust PipeWire helper."
    ],
    architecture:
      "Drives damped springs analytically without feedback buffers and cleanly unhooks timers, signals, and PipeWire child processes across lock and disable boundaries.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/hippocrene" },
      { label: "Release v0.1.8", url: "https://github.com/hamza-gouda1/hippocrene/releases/tag/v0.1.8" },
      { label: "Performance Notes", url: "https://github.com/hamza-gouda1/hippocrene/blob/main/docs/PERFORMANCE.md" }
    ]
  },
  {
    slug: "fabrika",
    title: "Fabrika — B2B Wholesale Catalog",
    version: "v2.0 · Paid Client",
    isPrivate: true,
    eyebrow: "Commercial Web · Arabic RTL B2B Wholesale",
    captionStat: "Node 22 · Express 5 · SQLite schema v4 · 91 integration + 2 E2E tests",
    fieldNoteUrl: null,
    pipeline: [
      { label: "Arabic RTL UI", detail: "Bi-directional wholesale ordering catalog and admin CRUD dashboard tailored for Arabic buyers." },
      { label: "Express 5 + CSRF", detail: "Signed HttpOnly cookie authentication paired with CSRF protection and magic-byte upload validation." },
      { label: "SQLite v4 WAL", detail: "Single-process write-ahead-logged SQLite schema keeps hosting lean and writes crash-safe." },
      { label: "06:00 Backups", detail: "Automated daily 06:00 WAL snapshots preserve order and catalog history without manual intervention." },
      { label: "3× WhatsApp", detail: "Routes finalized wholesale carts directly across three dedicated sales WhatsApp channels." }
    ],
    deltas: [],
    summary:
      "Arabic RTL wholesale ordering catalog and admin CRUD portal built with Node 22, Express 5, and SQLite (schema v4): magic-byte image uploads, 3-channel WhatsApp routing, signed HttpOnly cookie + CSRF auth, daily 06:00 WAL backups, 91 HTTP/SQLite integration tests, and 2 Playwright Chromium E2E tests.",
    categories: ["commercial"],
    stack: ["Node 22", "Express 5", "SQLite (schema v4)", "Arabic RTL", "CSRF + HttpOnly Auth", "Playwright E2E"],
    metrics: [
      { label: "Stack", value: "Node 22 · Express 5" },
      { label: "Database", value: "SQLite v4 · WAL" },
      { label: "Backups", value: "Daily 06:00 WAL" },
      { label: "Order Routing", value: "3 WhatsApp channels" },
      { label: "Integration", value: "91 HTTP/SQLite tests" },
      { label: "Browser E2E", value: "2 Playwright suites" }
    ],
    highlights: [
      "Full Arabic RTL catalog and admin CRUD portal with magic-byte upload verification and signed HttpOnly cookie + CSRF authentication.",
      "Automated daily 06:00 SQLite WAL backups paired with 91 HTTP/SQLite integration tests and 2 Playwright Chromium E2E tests."
    ],
    architecture:
      "Single-process Node 22 + Express 5 server backed by WAL-mode SQLite schema v4, keeping operational cost minimal with predictable local backups (client repo private).",
    links: [
      { label: "Scope a Similar B2B Build", url: "mailto:hraafat357@gmail.com?subject=B2B%20Catalog%20or%20Dashboard%20Sprint" }
    ]
  },
  {
    slug: "stage-hub",
    title: "Stage Hub — School Operations SaaS",
    version: "Shipped Client · Vercel",
    isPrivate: true,
    eyebrow: "Commercial Web · Multi-Department Workflow SaaS",
    captionStat: "Next.js 16 · Prisma · PostgreSQL · 25 staff · 300 tests",
    fieldNoteUrl: null,
    pipeline: [
      { label: "Next.js 16 + React 19", detail: "App Router interface serving 25 teachers and leadership staff across 6 academic departments." },
      { label: "Prisma ORM", detail: "Type-safe queries enforce relational integrity across deadlines, stages, and reminder logs." },
      { label: "PostgreSQL", detail: "Production database storing checkpoint schedules, department ownership, and status transitions." },
      { label: "Draft Engine", detail: "Generates tailored deadline reminders matched to stage leadership tone and pending items." },
      { label: "Gmail Outbox", detail: "Hands off drafted follow-ups into Gmail outbox workflows, backed by 300 automated tests." }
    ],
    deltas: [],
    summary:
      "Operations dashboard serving 25 teachers across 6 departments with deadline-driven workflows, drafted reminder messaging tailored to stage leadership, Gmail outbox integration, and 300 automated tests on Next.js 16, React 19, Prisma, and PostgreSQL.",
    categories: ["commercial"],
    stack: ["Next.js 16", "React 19", "Prisma", "PostgreSQL", "Gmail Outbox", "300 Tests"],
    metrics: [
      { label: "Active Users", value: "25 staff · 6 depts" },
      { label: "Frontend", value: "Next.js 16 · React 19" },
      { label: "Data Layer", value: "Prisma · PostgreSQL" },
      { label: "Messaging", value: "Gmail outbox drafts" },
      { label: "Automated Tests", value: "300 passing" },
      { label: "Deployment", value: "Vercel production" }
    ],
    highlights: [
      "Replaces scattered chat spreadsheets with structured checkpoint tracking across 6 academic departments and 25 active staff accounts.",
      "Generates drafted reminder workflows synced through Gmail outbox and backed by 300 automated tests (client repo private)."
    ],
    architecture:
      "Type-safe Next.js 16 App Router application with Prisma ORM over PostgreSQL and automated regression coverage across workflow transitions.",
    links: [
      { label: "Discuss an Operations Dashboard", url: "mailto:hraafat357@gmail.com?subject=Operations%20Dashboard%20Build" }
    ]
  },
  {
    slug: "k2501-carlauncher",
    title: "K2501 Embedded Cockpit & Offline Map Engine",
    version: "v2.9.0 · Physical Bench Pending",
    isPrivate: true,
    eyebrow: "Embedded Android 10 · Zero-Dep Java + Offline Map Compiler",
    captionStat: "69 Java files / 17,484 LOC · 307 MB mmap .k2map · HMAC-SHA256 RFCOMM relay · 29.3 MiB emu PSS",
    fieldNoteUrl: null,
    pipeline: [
      { label: "Offline Map Compiler", detail: "Pure-Java .osm.pbf compiler (native/map-pack) builds a single 307 MB memory-mapped .k2map binary covering all of Egypt." },
      { label: "On-Device Search & Route", detail: "Renders vector tiles, indexes bilingual Arabic/English place names, and computes one-way-aware road routes with zero map SDKs." },
      { label: "OEM BT Reverse Eng.", detail: "Disassembled the vendor Bluetooth daemon to exact file offsets (0x51186/0x53ab8) documenting AVRCP 1.3 and cover-art limits." },
      { label: "HMAC-SHA256 SPP Relay", detail: "Companion phone app streams 2-stage progressive JPEGs over RFCOMM SPP with monotonic 13-digit ms anti-replay protection." },
      { label: "GO/NO-GO Audit Gate", detail: "Backed by 18 Java host suites, 69 Python tests, 125 captures, and a formal NO-GO gate pending parked physical bench verification." }
    ],
    deltas: [],
    summary:
      "Zero-third-party-library native Android 10 infotainment launcher (69 Java files / 17,484 LOC) engineered for a 2 GB RAM / 1024×600 automotive head unit. Combines a custom pure-Java .osm.pbf to 307 MB memory-mapped .k2map all-Egypt offline map/Arabic-search/routing engine, vendor Bluetooth daemon reverse engineering (offsets 0x51186/0x53ab8), an HMAC-SHA256 progressive RFCOMM cover relay, and a 22-finding GO/NO-GO engineering audit.",
    categories: ["systems"],
    stack: ["Android 10 Java (0 deps)", "Offline .osm.pbf / mmap", "RFCOMM SPP + HMAC", "WAL SQLite Telemetry", "Mock-ADB Rollback", "69 Py + 18 Java Tests"],
    metrics: [
      { label: "Codebase", value: "69 files · 17,484 LOC" },
      { label: "Offline Map Pack", value: "307 MB mmap .k2map" },
      { label: "Emulator Median PSS", value: "29.3 MiB (Android 10)" },
      { label: "Local Cover Cache", value: "Up to 5,000 covers" },
      { label: "Automated Suites", value: "18 Java · 69 Python" },
      { label: "Audit Status", value: "NO-GO (bench pending)" }
    ],
    highlights: [
      "Built a pure-Java OpenStreetMap .osm.pbf compiler (native/map-pack) producing a single 307 MB memory-mapped .k2map binary with bilingual Arabic/English search and one-way-aware road-graph routing (zero map SDKs).",
      "Reverse-engineered the vendor Bluetooth daemon to exact file offsets (0x51186 AVRCP 1.3 init, 0x53ab8 attribute-8 cover skip) and shipped a progressive 2-stage RFCOMM SPP artwork relay authenticated with HMAC-SHA256 and monotonic ms anti-replay.",
      "Backed by 15 launcher + 3 companion Java host suites, 69 Python unit/rollback tests, SHA-256-pinned Android SDK CI, and a 22-finding audit with 125 before/after captures.",
      "Honest hardware boundary: Android 10 emulator median PSS is 29.3 MiB, but formal status remains NO-GO for daily HOME promotion pending parked physical head-unit testing of non-root socket access and v2.9.0 offline map performance."
    ],
    architecture:
      "Separates the offline .osm.pbf compiler, memory-mapped tile/place/road readers, WAL-mode SQLite GPS trip telemetry, and HMAC-authenticated companion phone relay with zero external runtime libraries (private repo; walkthrough on request).",
    links: [
      { label: "Request Architecture Walkthrough", url: "mailto:hraafat357@gmail.com?subject=K2501%20Embedded%20Architecture%20Walkthrough" }
    ]
  },
  {
    slug: "birdseye",
    title: "BirdSeye",
    version: "Private Research",
    isPrivate: true,
    eyebrow: "Private Research · Essay Evaluation & LoRA",
    captionStat: "Python workspace · Qwen3-4B SFT/KTO LoRA · 225-essay benchmark · Rubric hash provenance",
    fieldNoteUrl: null,
    pipeline: [
      { label: "Versioned Rubrics", detail: "Immutable rubric schemas define multi-trait essay scoring criteria across runs." },
      { label: "Hash Provenance", detail: "Logs rubric, prompt, and model checkpoint hashes on every run to prevent silent config drift." },
      { label: "Qwen3-4B SFT/KTO", detail: "Pairs supervised fine-tuning with KTO alignment LoRA adapters in Python/PyTorch." },
      { label: "225-Essay Eval", detail: "Compares checkpoints against a pre-registered 225-essay evaluation protocol." },
      { label: "Agreement Audit", detail: "Measures offline scorer agreement and variance before promoting any scoring configuration." }
    ],
    deltas: [],
    summary:
      "Multi-rubric essay scoring research workspace pairing versioned rubric/prompt hash provenance with Qwen3-4B SFT and KTO LoRA fine-tuning evaluated on a pre-registered 225-essay benchmark.",
    categories: ["research"],
    stack: ["Python", "PyTorch / LoRA", "Qwen3-4B SFT/KTO", "225-Essay Benchmark", "Provenance Hashing"],
    media: {
      webp: "assets/art-birdseye.webp",
      fallback: "assets/art-birdseye.jpg",
      width: 1200,
      height: 750,
      alt: "Warm walnut desk with handwritten essay sheets, fountain pen, and brass bullseye magnifier representing BirdSeye."
    },
    metrics: [
      { label: "Repository", value: "Private research" },
      { label: "Model Tuning", value: "Qwen3-4B SFT/KTO" },
      { label: "Eval Protocol", value: "225-essay benchmark" },
      { label: "Reproducibility", value: "Hash provenance" },
      { label: "Calibration", value: "Scorer agreement" },
      { label: "Walkthrough", value: "Available on request" }
    ],
    highlights: [
      "Records rubric, prompt, and checkpoint hashes per scoring run to compare fine-tuning variants without hidden config drift.",
      "Combines supervised fine-tuning (SFT) and KTO alignment stages evaluated against a fixed 225-essay protocol."
    ],
    architecture:
      "Separates immutable rubric/prompt versioning from asynchronous scoring workers and offline agreement checks (source private; walkthrough available on request).",
    links: [
      { label: "Request Walkthrough", url: "mailto:hraafat357@gmail.com?subject=BirdSeye%20Architecture%20Walkthrough" }
    ]
  },
  {
    slug: "lex-suprema",
    title: "Lex Suprema",
    version: "Private Research",
    isPrivate: true,
    eyebrow: "Private Research · Arabic Legal Retrieval",
    captionStat: "Egyptian Legislation · Neo4j Graph · Hybrid Vector/BM25 · Indexed Citation Check",
    fieldNoteUrl: null,
    pipeline: [
      { label: "Arabic Statutes", detail: "Ingests structured Egyptian statutory text with amendment lineage and article boundaries." },
      { label: "Neo4j Graph", detail: "Encodes statutory hierarchy, cross-references, and historical amendment edges." },
      { label: "Vector + BM25", detail: "Combines dense semantic embeddings with exact Arabic BM25 lexical matching." },
      { label: "Cross-Encoder", detail: "Reranks hybrid candidates to promote exact controlling provisions to the top context." },
      { label: "Article-ID Gate", detail: "Deterministically checks that every cited article ID resolves inside the indexed Neo4j corpus." }
    ],
    deltas: [],
    summary:
      "Private Arabic legal retrieval workspace over Egyptian statutes combining a Neo4j legislation graph, hybrid vector/BM25 search, cross-encoder reranking, and deterministic checks against indexed article IDs.",
    categories: ["research"],
    stack: ["Neo4j GraphRAG", "Hybrid Vector + BM25", "Cross-Encoder Rerank", "Article ID Check", "Arabic NLP"],
    media: {
      webp: "assets/art-lex-suprema.webp",
      fallback: "assets/art-lex-suprema.jpg",
      width: 1200,
      height: 750,
      alt: "Warm mahogany study with brass balance scales and bound statutory volumes representing Lex Suprema."
    },
    metrics: [
      { label: "Repository", value: "Private research" },
      { label: "Graph Engine", value: "Neo4j statutes" },
      { label: "Retrieval", value: "Hybrid Vector+BM25" },
      { label: "Citation Gate", value: "Resolves article IDs" },
      { label: "Corpus Focus", value: "Egyptian law (AR)" },
      { label: "Walkthrough", value: "Available on request" }
    ],
    highlights: [
      "Models statutory amendments and article cross-references inside Neo4j paired with dense and BM25 lexical search.",
      "Checks whether cited article IDs resolve in the indexed statutory corpus before returning an answer (source private; demo on request)."
    ],
    architecture:
      "Separates graph/lexical retrieval from a verification step checking each returned statutory identifier against indexed Neo4j article nodes.",
    links: [
      { label: "Request Demo", url: "mailto:hraafat357@gmail.com?subject=Lex%20Suprema%20Demo%20Request" }
    ]
  }
];

export const WRITING_ARTICLES = [
  {
    slug: "rtw89-coex",
    title: "35/35 Firmware Refusals: Debugging Realtek RTL8852CE BT/Wi-Fi Coexistence in rtw89",
    meta: "Case Study · Linux rtw89 · 4 min",
    url: "writing/rtw89-coex/",
    keywords: "writing postmortem case study deep dive writeup rtw89 rtl8852ce wifi bluetooth coexistence linux kernel 35/35"
  },
  {
    slug: "asusius-rust-d3cold",
    title: "Rewriting Asusius in Pure Rust Without Waking D3cold (v1.5.1 → v1.7.0)",
    meta: "Case Study · Asusius · 5 min",
    url: "writing/asusius-rust-d3cold/",
    keywords: "writing postmortem case study deep dive writeup asusius rust d3cold nvidia gpu smaps_rollup gtk4 mutter v1.7.0"
  },
  {
    slug: "gaze-turbo-v4l2",
    title: "Cutting Linux IR Face Unlock from 537 ms to 324 ms (and Upstreaming 7 PRs)",
    meta: "Case Study · gaze-turbo · 5 min",
    url: "writing/gaze-turbo-v4l2/",
    keywords: "writing postmortem case study deep dive writeup gaze turbo v4l2 onnx pam latency rust 7 prs"
  }
];

export const COMMERCIAL_WORK = [];

export const UPSTREAM_CONTRIBUTIONS = [
  { repo: "GunduLabs/gaze", url: "https://github.com/GunduLabs/gaze/pulls?q=is%3Apr+author%3Ahamza-gouda1+is%3Amerged", scope: "#1099–#1102, #1119, #1317, #1318: V4L2 GREY mmap, lazy ONNX pool, wake pre-warm, dim IR skip, Rust 1.101 clippy", status: "7 Merged" },
  { repo: "dreamshiftdev/dreamshift#8238", url: "https://github.com/dreamshiftdev/dreamshift/pull/8238", scope: "Fetch unfolded events before blocking fork undo under folded turns (@janik-sauerbier)", status: "Merged" },
  { repo: "gtk-rs/gtk4-rs#2413", url: "https://github.com/gtk-rs/gtk4-rs/pull/2413", scope: "Preserve GObject refcount in Wayland gdk::Surface::destroy (@sdroege)", status: "Merged" },
  { repo: "gtk-rs/gtk-rs-core#2135", url: "https://github.com/gtk-rs/gtk-rs-core/pull/2135", scope: "Validate D-Bus registration and subscription preconditions in gio (@sdroege)", status: "Merged" },
  { repo: "ubuntu/dash-to-dock#2817", url: "https://github.com/ubuntu/dash-to-dock/pull/2817", scope: "Align RTL workspace scroll direction with GNOME Shell (@3v1n0)", status: "Merged" },
  { repo: "valkey-io/valkey#6117–#6119", url: "https://github.com/valkey-io/valkey/pulls?q=is%3Apr+author%3Ahamza-gouda1+is%3Aopen", scope: "3 C database PRs: AOF/RDB trailing-byte EOF check, slot-import ACL/MULTI guard, forkless hash-expiry safety", status: "3 Open PRs" },
  { repo: "tursodatabase/turso#14110", url: "https://github.com/tursodatabase/turso/pull/14110", scope: "Skip NotExists for RowSet DELETE on virtual tables (Autofixer LGTM)", status: "Open PR · CI Green" },
  { repo: "tursodatabase/turso#14316", url: "https://github.com/tursodatabase/turso/pull/14316", scope: "Populate pg_tables.hasindexes from pg_class.relhasindex (257/257 CI green)", status: "Open PR · CI Green" },
  { repo: "huggingface/candle#4300", url: "https://github.com/huggingface/candle/pull/4300", scope: "x86 TileQ5K repacked matmul (4.9–5.0× AVX-VNNI, 3.5–6.8× AVX2)", status: "Open PR · LGTM" },
  { repo: "uutils/coreutils#17553", url: "https://github.com/uutils/coreutils/pull/17553", scope: "fix/rm: ignore concurrent ENOENT under rm -rf (103/103 CI green)", status: "Open PR" },
  { repo: "wasmerio/edgejs#201", url: "https://github.com/wasmerio/edgejs/pull/201", scope: "Default numeric fs flags without access mode to O_RDONLY (V8 Linux/macOS/WASIX CI green)", status: "Open PR" },
  { repo: "seanmonstar/reqwest#3164", url: "https://github.com/seanmonstar/reqwest/pull/3164", scope: "HTTP/3 0-RTT early data via quinn::Connecting::into_0rtt", status: "Open PR" },
  { repo: "ubuntu/dash-to-dock#2818", url: "https://github.com/ubuntu/dash-to-dock/pull/2818", scope: "Overview windows-view workspace scroll switching (2/2 CI green)", status: "Open PR" },
  { repo: "fosslife/awesome-ricing#97", url: "https://github.com/fosslife/awesome-ricing/pull/97", scope: "Directory listing for Bordeaux GNOME colorscheme & Studio", status: "Listing" }
];

export const ENGAGEMENTS = [
  {
    slug: "perf-sprint",
    title: "Rust & Linux Systems Performance Sprint",
    window: "1 Week · Bounded Phase 1",
    detail: "Profile startup, IPC, V4L2, or daemon memory hotspots in Linux production environments and ship isolated PR fixes with reproducible benchmarks.",
    deliverables: [
      "Flamegraph, syscall, V4L2/PipeWire, and RSS/VSZ baseline report on target hardware or staging workload.",
      "Isolated, reviewable pull requests fixing the highest-leverage bottleneck without altering unrelated paths.",
      "Reproducible before/after benchmark harness verifying latency, memory, and zero regression."
    ],
    proofProjects: [
      { label: "Asusius v1.7.0", projectSlug: "asusius" },
      { label: "gaze-turbo", projectSlug: "gaze-turbo" },
      { label: "RTL8852CE Coex", projectSlug: "rtl8852ce-bt-coex" }
    ],
    mailSubject: "Rust & Linux Performance Sprint"
  },
  {
    slug: "gtk4-wayland",
    title: "Native GTK4 / GNOME Wayland UI",
    window: "1 Week · Bounded Phase 1",
    detail: "Separate Wayland GTK4 reactive UI from polkit privilege helpers and D3cold-safe telemetry with headless Mutter QA and zero idle polling.",
    deliverables: [
      "Privilege-separated GTK4/Libadwaita architecture keeping polkit or root actions behind a tiny audited helper.",
      "Zero-polling D-Bus, udev, or /sys state wiring so laptops stay in deep idle and dGPUs stay asleep.",
      "Automated headless Mutter UI QA checks covering light/dark contrast, layout, and resize regressions."
    ],
    proofProjects: [
      { label: "Asusius v1.7.0", projectSlug: "asusius" },
      { label: "Bordeaux GNOME v0.4.8", projectSlug: "bordeaux-gnome" },
      { label: "Hippocrene v0.1.8", projectSlug: "hippocrene" }
    ],
    mailSubject: "GTK4 / GNOME Wayland UI Sprint"
  },
  {
    slug: "mcp-eval",
    title: "Hardened MCP Server & Eval Harnesses",
    window: "1–2 Weeks · Bounded Phase 1",
    detail: "Design least-privilege stdio/HTTP MCP tool boundaries, structured citation checks, and deterministic regression harnesses.",
    deliverables: [
      "Read-only or policy-gated stdio MCP server boundary with strict input validation, timeouts, and secret redaction.",
      "Hybrid retrieval and indexed citation verification checks that reject unsupported or drifted outputs.",
      "Deterministic offline regression eval harness wired for repeatable before/after model or prompt comparisons."
    ],
    proofProjects: [
      { label: "Espial v0.4.0", projectSlug: "espial" },
      { label: "BirdSeye", projectSlug: "birdseye" },
      { label: "Lex Suprema", projectSlug: "lex-suprema" }
    ],
    mailSubject: "Hardened MCP Server & Eval Harness"
  },
  {
    slug: "bilingual-web",
    title: "Bilingual EN/AR B2B Catalog or SaaS",
    window: "5–7 Days · Fixed Milestone",
    detail: "Deliver fast-turnaround Next.js or Node/SQLite web products with RTL support, WhatsApp routing, admin CRUD, and Playwright E2E tests.",
    deliverables: [
      "Responsive EN/AR (LTR + RTL) Next.js or Node/SQLite staging app ready for real device review.",
      "WhatsApp or email workflow integration, admin CRUD console, and clean production data schema.",
      "Automated Playwright E2E and unit test suite protecting core checkout, workflow, and RTL routes."
    ],
    proofProjects: [
      { label: "Fabrika", projectSlug: "fabrika" },
      { label: "Stage Hub", projectSlug: "stage-hub" }
    ],
    mailSubject: "Bilingual EN/AR Web Build"
  }
];
