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
  { id: "all", label: "All Work (11)" },
  { id: "systems", label: "Systems & Embedded (7)" },
  { id: "desktop", label: "GNOME Desktop (4)" },
  { id: "research", label: "AI & Verification (2)" },
  { id: "commercial", label: "Commercial Web (2)" }
];

export const FLAGSHIP_PROJECTS = [
  {
    slug: "asusius",
    title: "Asusius",
    version: "v1.9.0",
    isPrivate: false,
    eyebrow: "Pure-Rust Hardware · Direct /sys + GTK4 + MCP",
    captionStat: "5.97 MiB live daemon (v1.5.8) · 5/6 crates forbid unsafe · 124.5× CLI · 2,734 Rust · 1,028 GJS tests",
    fieldNoteUrl: "writing/asusius-rust-d3cold/",
    fieldNoteTitle: "Rewriting Asusius in Pure Rust Without Waking D3cold",
    fieldNoteReadTime: "5 min read",
    tryLabel: "Install Latest Release (GitHub v1.9.0 .deb)",
    tryCmd: "curl -fLO https://github.com/hamza-gouda1/asusius/releases/download/v1.9.0/asusius_1.9.0_amd64.deb && sudo apt install ./asusius_1.9.0_amd64.deb",
    tryNote: "SLSA v1 attested .deb from GitHub Releases. Preview safely without ASUS hardware via ASUSIUS_FAKE_WORLD=1 asusius-gui.",
    pipeline: [
      { label: "GTK4 / Adwaita", detail: "21-page pure-Rust reactive UI (Cairo default, MAX_LIVE_PAGES=2 LRU) isolated from QA harness code (--features qa)." },
      { label: "v1 NDJSON IPC", detail: "ipc.sock carries v1 NDJSON IpcOp/IpcEventKind frames guarded by flock, atomic 0700/0600 staging, and kernel SO_PEERCRED UID checks." },
      { label: "asusiusd (5.97 MiB)", detail: "Live daemon (v1.5.8 baseline) holding 0 /dev/nvidia* FDs so hybrid RTX GPUs stay parked in D3cold; 0.033% idle CPU." },
      { label: "Direct /sys + USB HID", detail: "Reads/writes kernel sysfs, asus-armoury, passive evdev 4/5-finger gestures, and USB HID Aura packets directly (asusd optional)." },
      { label: "321 KiB polkit + MCP", detail: "5/6 crates enforce #![forbid(unsafe_code)]. 24-tool hardened MCP server with prompt-injection sanitization and dual 0600 audit logs." }
    ],
    deltas: [
      {
        label: "Matched GUI Private Heap (Pss_Anon)",
        before: "208.2 MiB",
        after: "20.23 MiB",
        beforePct: 100,
        afterPct: 10,
        beforeNum: 208.2,
        afterNum: 20.23,
        decimals: 2,
        unit: " MiB",
        note: "−90.3% Pss_Anon · 0 B swap",
        beforeExplain: "The earlier Python + PyGObject GUI (v0.4.0 Cairo) held 261.1 MiB RSS, 208.2 MiB private heap, and 125.4 MiB swap.",
        afterExplain: "Matched local pure-Rust GTK4 run (v1.7.0) measured 73.79 MiB RSS / 37.00 MiB PSS / 20.23 MiB Pss_Anon with 0 B swap; v1.9.0 local run measured 74.30 MiB RSS / 20.73 MiB Pss_Anon (5-sweep soak +0.27 MiB drift); v1.8.0 Ubuntu 24.04 CI measured 54.47 MiB RSS / 14.68 MiB Pss_Anon; live asusiusd idles at 5.97 MiB RSS (v1.5.8) with 0 /dev/nvidia* FDs."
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
      "Six-crate pure-Rust replacement for ASUS Armoury Crate/asusd (5/6 crates #![forbid(unsafe_code)]): direct /sys + USB HID Aura + cardwire rebootless GPU switching (asusd optional), unit-first Cairo telemetry & :focus:focus-visible hygiene, 5.97 MiB live daemon RSS (v1.5.8, 0 /dev/nvidia* FDs in D3cold), 124.5× faster CLI startup, passive evdev 4/5-finger gestures, a 24-tool hardened MCP server, SLSA-attested .deb releases, and 3,867 verified checks.",
    categories: ["systems", "desktop"],
    stack: ["Rust Workspace (5/6 0 unsafe)", "Direct /sys + USB HID", "GTK 4 / Libadwaita", "cardwire D-Bus", "24-Tool Hardened MCP", "SLSA CI · Deb/RPM/Arch/Nix"],
    media: {
      webp: "assets/asusius-ui.webp",
      fallback: "assets/asusius-ui.jpg",
      width: 1200,
      height: 750,
      alt: "Asusius dashboard on an ASUS TUF Gaming F16 showing CPU temperature, fan speed, GPU status and battery charge."
    },
    metrics: [
      { label: "Live Daemon (v1.5.8)", value: "5.97 MiB RSS · 3.64 MiB PSS" },
      { label: "CLI / MCP Startup", value: "0.62 ms (124.5×) · 1.00 ms (58.4×)" },
      { label: "GUI Private Heap", value: "208.2 → 20.23 MiB (0 B swap)" },
      { label: "Automated Suites", value: "2,734 Rust · 1,028 GJS" },
      { label: "Wayland UI QA", value: "105/105 Mutter (5 viewports)" },
      { label: "Safety & Audit", value: "5/6 crates 0 unsafe · 44/44 tel" }
    ],
    highlights: [
      "5 of 6 crates enforce #![forbid(unsafe_code)] (unsafe confined to 5 narrow FFI/ioctl islands in asusius-sys). Daemon alone dropped from Python 21.41 MiB to Rust 4.46 MiB (temp XDG, −79%) and idles live at 5.97 MiB VmRSS / 3.64 MiB PSS / 0.56 MiB Pss_Anon (v1.5.8, 0.033% idle CPU, 0 /dev/nvidia* FDs).",
      "CLI startup dropped 77.17 → 0.62 ms (124.5×), MCP init 58.38 → 1.00 ms (58.4×), and systemd-oomd kills (290.9 MiB peak) were eliminated (17.6 MiB cgroup peak via serialized updates + trim_heap()).",
      "24-tool MCP server (2025-06-18) enforces prompt-injection sanitization, dual 0600 audit logs, parameter-hash approvals, and Revoke all kill switch. IPC speaks v1 NDJSON over flock + SO_PEERCRED Unix sockets.",
      "Includes passive evdev MT Protocol B 4/5-finger gestures (0.00% idle CPU, 20 bindings), 13 DMI quirk profiles, Deb/RPM/Arch/Nix/Flatpak packaging, 44/44 independent telemetry checks, 2,734 Rust tests, 1,028 GJS assertions, and 105/105 Mutter QA."
    ],
    architecture:
      "Six-crate workspace (asusius-core, asusius-sys, asusius-helper, asusiusd, asusius-cli, asusius-gui) separating hardware sysfs access, atomic config.json ConfigPatch writes, v1 NDJSON SO_PEERCRED IPC, polkit elevation, and GTK4 UI state.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/asusius" },
      { label: "Releases (v1.9.0)", url: "https://github.com/hamza-gouda1/asusius/releases/tag/v1.9.0" },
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
    captionStat: "35/35 stock FW refusals · 5 GHz & 2.4 GHz 40 MHz home AP 100% · hotspot 98–100% · 117 checks",
    fieldNoteUrl: "writing/rtw89-coex/",
    fieldNoteTitle: "35/35 Firmware Refusals in Realtek rtw89",
    fieldNoteReadTime: "4 min read",
    tryLabel: "Clone Official Kernel Patch Repo",
    tryCmd: "git clone --depth 1 https://github.com/hamza-gouda1/rtl8852ce-bt-coex.git",
    tryNote: "Includes 7 DKMS patches (0001–0007), hci-acl-capture.py, bt-afh-guard, and 1 checkpatch-clean [PATCH RFC rtw-next] for v7.3+.",
    pipeline: [
      { label: "A2DP Stream", detail: "PipeWire/BlueZ transmits stereo Bluetooth audio frames alongside 25 Mbit/s UDP Wi-Fi load." },
      { label: "rtw89 Driver", detail: "Linux kernel Wi-Fi driver computes coexistence policy structs and dispatches H2C commands." },
      { label: "v7 11 B H2C TLV", detail: "Patch 0005 aligns the 3-byte TLV header (FW 0.27.129.4: 3/3 ret 0 sweeps; 0.27.125.0: 2/2 5 GHz)." },
      { label: "Firmware TDMA", detail: "Card firmware schedules time-division slots cleanly between Wi-Fi bursts and Bluetooth audio." },
      { label: "100% Delivery", detail: "Restores 65.1 kB/s A2DP on 5 GHz campus & 2.4 GHz 40 MHz home AP (0 stalls > 50 ms)." }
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
        beforeExplain: "Stock rtw89 sent legacy 14 B v3 headers; firmware refused 35/35 SET_CX_POLICY and 37/37 SET_SLOT_TABLE commands with ret 3.",
        afterExplain: "Aligning the 11 B v7 TLV header got firmware acks and restored 100% A2DP (0 stalls > 50 ms) on 5 GHz campus and 2.4 GHz 40 MHz home APs."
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
        note: "TD50B1/W1: 100%, 0 stalls",
        beforeExplain: "Without PS-TDMA scheduling under heavy 2.4 GHz traffic, Bluetooth headphones dropped 73% of audio frames.",
        afterExplain: "PAUTO_TD20B1 hit 98–99% (1–2 stalls) and PAUTO_TD50B1 / TDW1B1 hit 100% (0 stalls, 65.1 kB/s) while keeping 3.1–3.3 MB/s Wi-Fi."
      }
    ],
    summary:
      "Traced Realtek RTL8852CE Bluetooth A2DP dropouts under 25 Mbit/s UDP Wi-Fi load to 35/35 stock SET_CX_POLICY firmware refusals (v3 vs v7 TLV header) and a reason-7 AP deauth bug. Patched builds restored 100% A2DP on 5 GHz campus and 2.4 GHz 40 MHz home APs (0 stalls) and 98–100% on hotspot, shipping 7 DKMS patches, a 1-line checkpatch-clean rtw-next RFC, and 117 automated checks.",
    categories: ["systems"],
    stack: ["Linux Kernel C", "rtw89 / H2C", "checkpatch --strict", "hci-acl-capture.py", "DKMS (7+1 patches)", "117 checks"],
    media: {
      webp: "assets/art-rtl8852ce.webp",
      fallback: "assets/art-rtl8852ce.jpg",
      width: 1120,
      height: 630,
      alt: "Sculptural deep wine and brass glass interference wave representing RTL8852CE Wi-Fi and Bluetooth coexistence."
    },
    metrics: [
      { label: "Stock FW Refusals", value: "35/35 policy · 37/37 slots" },
      { label: "5 GHz Campus (0005/06)", value: "0–7% → 100% (0 stalls)" },
      { label: "2.4 GHz 40 MHz Home", value: "100% · 0 link events" },
      { label: "2.4 GHz Hotspot", value: "27% → 98–100%" },
      { label: "Kernel Patches", value: "7 DKMS + 1 RFC patch" },
      { label: "Test Harness", value: "117 automated checks" }
    ],
    highlights: [
      "H2C done-acks proved firmware rejected 35/35 SET_CX_POLICY and 37/37 SET_SLOT_TABLE commands with ret 3 until patch 0005 aligned the 11 B v7 TLV header (FW 0.27.129.4: 3/3 ret 0 sweeps; 0.27.125.0: 2/2 on 5 GHz).",
      "Under 25 Mbit/s UDP Wi-Fi load (interleaved 15 s A/B/A windows against each run's 65.1 kB/s Wi-Fi-off baseline): 5 GHz campus hit 100% (0 stalls), 2.4 GHz 40 MHz home AP (2026-12-07) hit 100% (0 stalls, 0% ping loss, 3,351 kB/s UDP), and hotspot hit 98–100%. (A separate 600 s, 37,149-frame idle-ish Wi-Fi trace saw 488 stalls / 74.0 s starved.)",
      "Fixed a kernel use-after-free oops on module reload (patch 0004, 28 oopses on Nov 21), exposed a C2H MREG length mismatch (retracting an earlier September artifact), and built a decoder-free hci-acl-capture.py recorder bypassing a BlueZ 5.72 btmon glibc fortify crash.",
      "Ships 7 checkpatch-clean DKMS patches + 1 standalone checkpatch --strict clean [PATCH RFC rtw-next] (0 errors/warnings) addressing the reason-7 AP deauth bug. Strict 2.4 GHz campus AP retest and booted v7.3+ check remain pending."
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
    captionStat: "7 PRs merged · 806.7 → 327.1 ms PAM (−59%) · 1,038 → 269.7 MiB VSZ · +11 KiB delta",
    fieldNoteUrl: "writing/gaze-turbo-v4l2/",
    fieldNoteTitle: "Cutting Linux IR Face Unlock from ~830 ms to 327 ms PAM",
    fieldNoteReadTime: "5 min read",
    tryLabel: "Build & Install Overlay (Requires GunduLabs/gaze v0.7.0+)",
    tryCmd: "git clone --depth 1 https://github.com/hamza-gouda1/gaze-turbo.git && cd gaze-turbo && cargo build --release --locked -p gazed && ./scripts/install-local.sh --skip-build --usb-wake 3277:0096",
    tryNote: "Requires upstream GunduLabs/gaze v0.7.0+ installed first. Build as regular user (never sudo cargo build). Includes rollback-stock.sh.",
    pipeline: [
      { label: "3277:0096 IR Cam", detail: "Active-strobe monochrome IR camera runs 640×360 GREY @ 15.0 fps (~296 ms physical UVC boot floor)." },
      { label: "Stage 1: Upstream PRs", detail: "5 PRs (#1099–#1102, #1119) cut v0.5.3 (~830 ms, 65 threads, 4.56 GiB VSZ) to v0.6.1 (537.3 ms, 9 threads, 839.4 MiB)." },
      { label: "Stage 2: Strobe Overlay", detail: "4-file (+11 KiB) fork adds active-IR strobe liveness, 1.5% clip margin, parallel lid+seat preflight, and MALLOC_ARENA_MAX=2." },
      { label: "TPM / PAM Isolation", detail: "Preserves TPM-sealed AES-256-GCM templates and check-pam-link.sh zero-ORT linkage in libpam_gaze.so." },
      { label: "327.1 ms / 66.5 MB", detail: "Reaches 406.3 ms default 2-frame PAM, 327.1 ms 1-frame PAM, and 323.0 ms warm CLI (v0.7.0 3-way A/B, 2027-01-01)." }
    ],
    deltas: [
      {
        label: "Real PAM p50 Latency (v0.7.0 Stock → 1-Frame Overlay)",
        before: "806.7 ms",
        after: "327.1 ms",
        beforePct: 100,
        afterPct: 40.5,
        beforeNum: 806.7,
        afterNum: 327.1,
        decimals: 1,
        unit: " ms",
        note: "−59% vs p50 · ~296 ms cam floor",
        beforeExplain: "Stock v0.7.0 (sudo N=5, 2027-01-01) hit 806.7 ms p50 (539.3–2166.4 ms; mean 999.7 ms, 1 CLI liveness timeout) under strict 2-pair 0.02 eye-motion liveness.",
        afterExplain: "4-file (+11 KiB) overlay measured 406.3 ms default 2-frame PAM (−50%) and 327.1 ms 1-frame PAM (323.7–335.1 ms, −59%; 323.0 ms warm CLI)."
      },
      {
        label: "Daemon Virtual Memory (v0.7.0 Stock → 2-Frame Overlay)",
        before: "1,037.6 MiB",
        after: "269.7 MiB",
        beforePct: 100,
        afterPct: 26,
        beforeNum: 1037.6,
        afterNum: 269.7,
        decimals: 1,
        unit: " MiB",
        note: "−74% VSZ · −28% cgroup peak (1-frame)",
        beforeExplain: "Stock v0.7.0 used 1,037.6 MiB VSZ and 84.8 / 94.8 MB cgroup peak (historical v0.5.3 used 4.56 GiB VSZ, 149 MB swap, 65 threads).",
        afterExplain: "With MALLOC_ARENA_MAX=2: 2-frame strobe used 269.7 MiB VSZ (87.1 MB peak); 1-frame strobe used 285.7 MiB VSZ (66.5 / 68.0 MB cgroup peak, 0 B swap)."
      }
    ],
    summary:
      "Two-stage Linux IR face-unlock optimization with 7 PRs merged upstream in GunduLabs/gaze (#1099–#1102, #1119, #1317, #1318). Stage 1 cut stock v0.5.3 (~830 ms, 65 threads, 4.56 GiB VSZ, 149 MB swap) to v0.6.1 (537.3 ms PAM, 9 threads, 839.4 MiB). In the live 2027-01-01 FX608JHR v0.7.0 3-way PAM A/B (N=5 sudo, N=10 CLI), Stage 2's 4-file (+11 KiB) overlay cut stock v0.7.0 (806.7 ms PAM, 1,037.6 MiB VSZ, 94.8 MB peak) to 406.3 ms default 2-frame PAM (269.7 MiB VSZ) and 327.1 ms 1-frame PAM (323.0 ms CLI, 66.5–68.0 MB cgroup).",
    categories: ["systems"],
    stack: ["Rust", "V4L2 mmap GREY/NV12", "ONNX Runtime", "Linux PAM", "1,118 Rust + 96 KDE PAM", "0 advisories (445 crates)"],
    media: {
      webp: "assets/art-gaze.webp",
      fallback: "assets/art-gaze.jpg",
      width: 1200,
      height: 750,
      alt: "Low-key chiaroscuro portrait swept by a crimson infrared scan band representing gaze-turbo."
    },
    metrics: [
      { label: "Upstream PRs", value: "7 merged (GunduLabs/gaze)" },
      { label: "Stock v0.7.0 PAM (N=5)", value: "p50 806.7 ms · 1,037.6 MiB VSZ" },
      { label: "Default 2-Frame PAM", value: "406.3 ms (−50%) · 269.7 MiB VSZ" },
      { label: "1-Frame PAM / Warm CLI", value: "327.1 ms PAM · 323.0 ms CLI (10/10)" },
      { label: "Cgroup Peak (1-Frame)", value: "66.5 / 68.0 MB (−28% vs stock)" },
      { label: "Tests & Audit", value: "1,118 Rust · 96 PAM · 0 advisories" }
    ],
    highlights: [
      "Stage 1 (5 upstream PRs: #1099–#1102, #1119) shipped in v0.6.0/v0.6.1, cutting stock v0.5.3 (~830 ms, 65 threads, 4.56 GiB VSZ, 149 MB swap) to 537.3 ms PAM / 539.0 ms CLI, 9 threads, 839.4 MiB VSZ, 0 B swap. PRs #1317/#1318 landed on main.",
      "Stage 2 fork delta over v0.7.0 touches just 4 Rust files (+11,032 B / +0.07% stripped gazed), adding active-IR strobe liveness, 1.5% edge clip margin, parallel lid+seat preflight, and MALLOC_ARENA_MAX=2.",
      "Live 3-way v0.7.0 FX608JHR A/B (2027-01-01, N=5 sudo PAM / N=10 warm CLI, USB power/control=on): stock 806.7 ms PAM (9/10 CLI, 1 liveness timeout, 1,037.6 MiB VSZ, 94.8 MB peak) → default 2-frame 406.3 ms PAM / 468.0 ms CLI (269.7 MiB VSZ, 87.1 MB peak) → 1-frame 327.1 ms PAM / 323.0 ms CLI (285.7 MiB VSZ, 66.5–68.0 MB cgroup).",
      "Preserves TPM-sealed AES-256-GCM templates, check-pam-link.sh zero-ORT linkage in libpam_gaze.so, 96 KDE PAM harness cases, and 0 cargo-audit advisories across 445 crates (incl. zbus 6.12.0 clearing RUSTSEC-2026-0724/-0740)."
    ],
    architecture:
      "Removes cold ONNX session creation, redundant BGR-to-RGB pixel copies on monochrome IR streams, and serialized D-Bus probing from the interactive PAM critical path.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/gaze-turbo" },
      { label: "Upstream GunduLabs/gaze", url: "https://github.com/GunduLabs/gaze" },
      { label: "Verified Benchmarks", url: "https://github.com/hamza-gouda1/gaze-turbo#live-3-way-on-hardware-ab-v070-fx608jhr-2027-01-01" }
    ]
  },
  {
    slug: "espial",
    title: "Espial",
    version: "v0.5.0",
    isPrivate: false,
    eyebrow: "Quota Telemetry & Read-Only MCP · Rust",
    captionStat: "2.51 MiB stripped · 3 direct crates · 0 unsafe · 8 providers + token analytics · 117 Rust tests",
    fieldNoteUrl: null,
    tryLabel: "Install Official Crate (crates.io)",
    tryCmd: "cargo install espial",
    tryNote: "Stripped 2.51 MiB binary (0 unsafe, v0.5.0). Or download the tarball + GNOME Shell extension from GitHub Releases.",
    pipeline: [
      { label: "8 Providers / 0700 Homes", detail: "Table-driven HTTPS adapters (7 built-in + custom HTTPS) with 0700 isolated auth homes and 6 cookie-scraping candidates deliberately excluded." },
      { label: "espial Core (3 direct crates)", detail: "Zero-unsafe Rust using only serde, serde_json, and ureq (rustls/ring) — no async runtime, no OpenSSL, no datetime crate, no MCP SDK." },
      { label: "Snapshot Store", detail: "Atomic 0600 O_CREAT|O_EXCL + fsync writes persist normalized quota snapshots; adaptive polling (60–300 s)." },
      { label: "Cache-First Read-Only MCP", detail: "Hand-rolled JSON-RPC 2.0 (4 tools, 2 resources), 64 KiB cap, 60/min rate limit, ANSI/token/JWT/email/path redaction." },
      { label: "GNOME Shell", detail: "Event-driven Gio.FileMonitor desktop indicator with zero timer polling (runtime-verified on GNOME 46)." }
    ],
    deltas: [],
    summary:
      "Multi-account AI quota monitor and local token-usage analytics in a 2.51 MiB stripped Rust binary (0 unsafe, 3 direct crates, no async runtime, no OpenSSL, no datetime or MCP SDK crates). Supports 8 providers (7 built-in + declarative custom HTTPS) with 0700 isolated homes, GNOME Usage view + daily budgets, a cache-first read-only stdio MCP server (get_usage_report, 60/min rate limit, token/JWT redaction), zero-polling GNOME Shell UI, and SLSA build provenance attestations.",
    categories: ["systems", "desktop"],
    stack: ["Rust (3 direct crates)", "No Async / No OpenSSL", "8 Providers (7+custom)", "Read-Only MCP", "SLSA CI · crates.io", "0 unsafe"],
    media: {
      webp: "assets/espial-ui.webp",
      fallback: "assets/espial-ui.jpg",
      width: 1200,
      height: 750,
      alt: "Venetian ochre watchtower oculus with a brass spyglass overlooking the sea representing Espial."
    },
    metrics: [
      { label: "Stripped Binary", value: "2.51 MiB (v0.5.0)" },
      { label: "Direct Crates", value: "3 (53 locked, 0 unsafe)" },
      { label: "Providers", value: "8 (7 built-in + custom)" },
      { label: "MCP Limits", value: "64 KiB · 60 calls/min" },
      { label: "GNOME Shell", value: "Zero timer poll (46)" },
      { label: "Automated Tests", value: "117 Rust (107 unit + 10 int)" }
    ],
    highlights: [
      "Zero-async std::thread::scope fan-out with only 3 direct crates (serde, serde_json, ureq + rustls/ring), zero OpenSSL linkage (libc + libgcc_s only), custom RFC 3339 parser, and hand-rolled JSON-RPC 2.0 MCP server.",
      "Cache-first read-only MCP (4 tools, 2 resources): zero network/keyring access by default, 64 KiB stdin cap, 2 MiB history tail cap, 60 calls/min limit, ANSI/bidi/token/JWT/email/path redaction, and 0600 mcp-audit.jsonl.",
      "8 providers (7 built-in + declarative custom HTTPS with 0 redirects and 1 MiB response cap), 0700 isolated homes, SLSA provenance attestations, and documented exclusion of 6 fragile cookie-scraping providers."
    ],
    architecture:
      "Separates quota/balance collection (src/providers/), monetary Snapshot tracking, and read-only stdio MCP serialization across compact Rust modules with only serde, serde_json, and ureq.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/espial" },
      { label: "crates.io", url: "https://crates.io/crates/espial" },
      { label: "Glama", url: "https://glama.ai/mcp/servers/hamza-gouda1/espial" },
      { label: "mcpservers.org", url: "https://mcpservers.org/servers/hamza-gouda1/espial" },
      { label: "Release v0.5.0", url: "https://github.com/hamza-gouda1/espial/releases/tag/v0.5.0" }
    ]
  },
  {
    slug: "bordeaux-gnome",
    title: "Bordeaux GNOME & Studio",
    version: "v0.4.9",
    isPrivate: false,
    eyebrow: "GNOME 46–49 Design System · Rust + GLSL",
    captionStat: "Featured in awesome-ricing (#97) · 0 fps idle GLSL · 844 KiB Rust Studio · 399/399 WCAG pairs",
    fieldNoteUrl: null,
    tryLabel: "Install Latest from GitHub",
    tryCmd: "git clone --depth 1 https://github.com/hamza-gouda1/bordeaux-gnome.git && cd bordeaux-gnome && ./install.sh",
    tryNote: "Supports --dry-run, --build-studio, --flatpak, and reversible ./uninstall.sh.",
    pipeline: [
      { label: "Declarative TOML", detail: "Single sRGB tokens/tokens.toml palette compiled by 7 deterministic generators into 52 files across 15 dev & desktop apps." },
      { label: "WCAG 2.1 Gate", detail: "Automated contrast verification checks 399/399 light and dark surface pairs before any package builds." },
      { label: "System & Boot Targets", detail: "Atomic reversible installs for GNOME, GTK3/4, GRUB, Plymouth, and GDM with mock-root-tested rollback backups." },
      { label: "GLSL Direct Stage", detail: "Zero-FBO Clutter/Cogl shaders (0 fps idle) with runtime OKLCH clamping for dominant app-icon radial halos." },
      { label: "844 KiB Rust Studio", detail: "3-crate zero-daemon workspace (bordeaux-core, Studio, 846 KiB JSON CLI) with live smaps_rollup RAM probes." }
    ],
    deltas: [],
    summary:
      "Desktop design system compiling one declarative sRGB TOML palette into 52 files across 15 dev apps, GNOME Shell, GTK3/4, and boot targets (399/399 WCAG 2.1). Pairs zero-FBO direct-stage GLSL shaders (0 fps idle, runtime OKLCH halo clamping) with an 844 KiB zero-daemon Rust Studio/CLI, native Deb/RPM/Arch/Nix Flake packaging, and headless Mutter frame-trace QA (featured in awesome-ricing #97).",
    categories: ["desktop", "systems"],
    stack: ["Rust (3-crate Studio)", "TOML Token Compiler", "GLSL / Cogl", "GNOME 46–49 (QA: 46)", "Deb / RPM / Arch / Nix"],
    media: {
      webp: "assets/bordeaux-desktop.webp",
      fallback: "assets/bordeaux-desktop.jpg",
      width: 1200,
      height: 750,
      alt: "Bordeaux GNOME desktop with a dark wine theme, a left dock and overlapping Files, Terminal and Calculator windows."
    },
    metrics: [
      { label: "Token Targets", value: "52 files · 15 apps" },
      { label: "Idle Shader Cost", value: "0 fps idle" },
      { label: "Rust Workspace", value: "844 KiB Studio · 846 KiB CLI" },
      { label: "WCAG 2.1 Audit", value: "399/399 pairs" },
      { label: "Motion QA", value: "114/114 frame-trace" },
      { label: "Repo Checks", value: "31/31 pass" }
    ],
    highlights: [
      "7 deterministic generators compile declarative sRGB tokens/tokens.toml into 52 files across 15 dev apps (Ptyxis, Ghostty, Kitty, Alacritty, Tmux, Neovim, VS Code, Firefox, Chromium) plus GNOME/GTK/boot targets (399/399 WCAG 2.1).",
      "Direct-stage zero-FBO GLSL shaders settle to 0 fps idle with runtime OKLCH clamping for icon halos, paired with 5 PyCairo cursor packs, 5 icon packs, 21 stereo .oga soundscape clips, and the focus-keys Wayland raise-or-launch extension.",
      "Native Deb, RPM, Arch PKGBUILD, and NixOS Flake/Home Manager packages with SLSA attestations, mock-root-tested GRUB/Plymouth/GDM rollback, and headless Mutter QA (114/114 frame-trace, 31/31 repo checks)."
    ],
    architecture:
      "Compiles declarative sRGB TOML palette tokens (with runtime OKLCH icon-halo clamping) into GNOME Shell, GTK3/4, boot targets, and 15 dev tools via reversible atomic writes and a 3-crate zero-daemon Rust workspace.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/bordeaux-gnome" },
      { label: "Release v0.4.9", url: "https://github.com/hamza-gouda1/bordeaux-gnome/releases/tag/v0.4.9" },
      { label: "awesome-ricing (#97)", url: "https://github.com/fosslife/awesome-ricing/pull/97" }
    ]
  },
  {
    slug: "hippocrene",
    title: "Hippocrene",
    version: "v0.1.9",
    isPrivate: false,
    eyebrow: "GNOME 46 Top-Bar Player · GLSL + Zero-Crate Rust Audio",
    captionStat: "287 KiB zero-crate helper · +179.86 MB GPU spike fixed · 0 fps paused (0.19% i915) · 0.02% fullscreen",
    fieldNoteUrl: null,
    tryLabel: "Install Latest from GitHub (User-Only)",
    tryCmd: "git clone --depth 1 https://github.com/hamza-gouda1/hippocrene.git && cd hippocrene && ./install.sh",
    tryNote: "Installs cleanly to ~/.local/share/gnome-shell/extensions (never run with sudo); builds the 287 KiB zero-crate Rust audio helper.",
    pipeline: [
      { label: "MPRIS / Spotify PKCE", detail: "Syncs playback state and lazy-loads Spotify PKCE (S256, libsecret, NO_REDIRECT) + SSRF-hardened cover decoding." },
      { label: "287 KiB Zero-Crate Helper", detail: "Zero-allocation 3-band one-pole IIR filter (no FFT) over libpulse-simple / PipeWire @DEFAULT_MONITOR@ (3.11–3.16 MB PSS)." },
      { label: "LRCLIB + Pango RTL", detail: "Fetches time-synced lyrics and shapes Arabic RTL + English LTR lines natively with Pango (po/ar.po)." },
      { label: "Direct-Stage GLSL", detail: "ImageMeltEffect eliminated a +179.86 MB GPU / +23.38 MB PSS cover-melt FBO spike across 500 rapid swaps." },
      { label: "0 fps / 0.02% FS", detail: "Settles to 0 fps paused (0.19% i915 render) and 0.02% i915 behind fullscreen windows at 165 Hz." }
    ],
    deltas: [],
    summary:
      "Direct-stage GLSL top-bar media player on GNOME Shell 46 at 165 Hz: eliminated a +179.86 MB GPU / +23.38 MB PSS cover-melt FBO spike, settles to 0 fps paused (0.19% i915 render) and 0.02% behind fullscreen windows, and pairs Arabic RTL Pango lyrics + SSRF-hardened out-of-process cover decoding with a 287 KiB zero-crate, zero-allocation Rust 3-band one-pole IIR helper (3.11–3.16 MB PSS).",
    categories: ["desktop", "systems"],
    stack: ["GJS (GNOME 46)", "GLSL / Cogl", "287 KiB 0-Crate Rust IIR", "libpulse-simple", "Pango RTL", "SSRF-Hardened Cover Art"],
    media: {
      webp: "assets/hippocrene-ui.webp",
      fallback: "assets/hippocrene-ui.jpg",
      width: 1200,
      height: 750,
      alt: "Hippocrene GNOME top-bar media player cards showing Arabic RTL synced lyrics and Spotify queue on a warm Bordeaux backdrop."
    },
    metrics: [
      { label: "Audio Helper Binary", value: "287 KiB · 0 crates" },
      { label: "Runtime Helper PSS", value: "3.11–3.16 MB · 0.20–0.33% CPU" },
      { label: "GPU Spike Fixed", value: "+179.86 MB → 0 FBO" },
      { label: "Paused / Fullscreen", value: "0.19% / 0.02% i915" },
      { label: "Automated Suites", value: "23 GJS · 10 Rust · 25 QA" },
      { label: "Leak Soaks", value: "200-cycle · 1,000-track" }
    ],
    highlights: [
      "Zero-crate, zero-allocation Rust 3-band one-pole IIR audio helper (no FFT): 287 KiB (293,720 B) stripped binary using libpulse-simple / PipeWire @DEFAULT_MONITOR@ (hardcoded no-mic privacy), 3.11–3.16 MB PSS, 0.20–0.33% CPU, 0 PipeWire errors.",
      "Direct-stage ImageMeltEffect eliminated a +179.86 MB GPU / +23.38 MB PSS cover-melt FBO spike; 200-cycle disable/enable (+0.009 MB/cycle), 1,000-track (+3.81 MB, 0 FD delta), and 1,000-cycle helper soaks stay leak-free.",
      "SSRF- and DNS-rebinding-hardened cover fetcher (blocks RFC 1918/metadata/ULA/NAT64, checks peer IP on CONNECTED, 8 MiB cap) decoding out-of-process in gdk-pixbuf-thumbnailer; 22 GJS suites, 10 Rust tests, 25 headless QA scenes."
    ],
    architecture:
      "Drives damped springs analytically without feedback buffers and cleanly unhooks timers, signals, and the 287 KiB PR_SET_PDEATHSIG-guarded Rust audio helper across lock, fullscreen, and disable boundaries.",
    links: [
      { label: "GitHub Repository", url: "https://github.com/hamza-gouda1/hippocrene" },
      { label: "Release v0.1.9", url: "https://github.com/hamza-gouda1/hippocrene/releases/tag/v0.1.9" },
      { label: "Performance Notes", url: "https://github.com/hamza-gouda1/hippocrene/blob/main/docs/PERFORMANCE.md" }
    ]
  },
  {
    slug: "fabrika",
    title: "Fabrika — B2B Wholesale Catalog",
    version: "v2.0 · Paid Client",
    isPrivate: true,
    eyebrow: "Commercial Web · Arabic RTL B2B Wholesale",
    captionStat: "3 production deps · Express 5 · SQLite v4 WAL · PDPL retention/erasure · 91 + 2 E2E tests",
    fieldNoteUrl: null,
    pipeline: [
      { label: "Shared UMD Validators", detail: "Zero-bundler SSR storefront + Arabic RTL UI share shared-domain.js verbatim with Node, normalizing Arabic/Persian numerals." },
      { label: "scrypt + Dual CSRF", detail: "scrypt + timingSafeEqual auth, 8h/2h HttpOnly SameSite=Strict sessions, dual CSRF, anti-spoof proxy IP, and 10k-key LRU rate limiter." },
      { label: "Sandboxed Uploads", detail: "2 MB magic-byte checks (PNG/JPEG/WebP, SVG blocked), UUID names, served with CSP default-src 'none'; sandbox + CSV formula neutralization." },
      { label: "SQLite v4 + PDPL", detail: "Transactional WAL migrations (v1–v4), online 0600 daily backups (30-snapshot rotation), and automated Egyptian PDPL anonymization/erasure." },
      { label: "3× WhatsApp", detail: "Routes finalized wholesale carts directly across three dedicated sales WhatsApp channels." }
    ],
    deltas: [],
    summary:
      "Minimal 3-dependency Arabic RTL wholesale catalog and admin CRUD portal (express 5.2, better-sqlite3, compression): zero-bundler SSR storefront, shared client/server UMD validator, scrypt + dual CSRF + 10k-key LRU rate limiting, sandboxed magic-byte uploads, CSV formula-injection neutralization, Egyptian PDPL automated anonymization/erasure, and 91 Node + 2 Playwright E2E tests.",
    categories: ["commercial"],
    stack: ["Node 22 (3 prod deps)", "Express 5 + SQLite v4", "Shared UMD Arabic RTL", "scrypt + Dual CSRF", "PDPL Retention/Erasure", "91 + 2 Playwright E2E"],
    metrics: [
      { label: "Runtime Deps", value: "3 (zero bundler)" },
      { label: "Security", value: "scrypt · 10k LRU · CSRF" },
      { label: "Uploads / Export", value: "Sandboxed · CSV safe" },
      { label: "Privacy (PDPL)", value: "Auto anonymize + erase" },
      { label: "Integration", value: "91 Node --test suites" },
      { label: "Browser E2E", value: "2 Playwright (390px RTL)" }
    ],
    highlights: [
      "Only 3 production dependencies with zero frontend bundler; shared-domain.js UMD module eliminates client/server drift while normalizing Arabic/Persian numerals and stripping invisible Unicode control chars.",
      "Defense-in-depth web security: scrypt + timingSafeEqual, 8h/2h revoked HttpOnly SameSite=Strict sessions, dual CSRF, anti-spoof proxy IP resolver, 10k-key LRU sliding-window rate limiter, inflate: false, sandboxed magic-byte uploads (no SVG), and CSV formula-injection neutralization.",
      "Egyptian PDPL compliance (automated retention anonymization + immediate erasure), WAL-safe 0600 backups (30-snapshot rotation + media manifest), 91 Node --test suites, and 2 Playwright Chromium E2E tests."
    ],
    architecture:
      "Single-process Node 22 + Express 5 SSR server backed by WAL-mode SQLite schema v4 with transactional migrations, /api/health live probe, Docker Compose, and systemd timers (client repo private).",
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
    captionStat: "Next.js 16 · Prisma · Neon Postgres · 25+ staff · 300 Vitest tests (34 files)",
    fieldNoteUrl: null,
    pipeline: [
      { label: "Next.js 16 + Vercel", detail: "App Router interface on Vercel serverless + Neon PostgreSQL serving 25+ staff across 6 academic departments." },
      { label: "Merit Sovereignty", detail: "Automated code paths are barred from mutating merits; every change requires explicit actor: 'PRINCIPAL'." },
      { label: "Fail-Closed AI Judge", detail: "verify.ts rejects malformed judge JSON, NaN confidence, and future-promise replies without silent repairs." },
      { label: "Pure Cairo Engine", detail: "UTC storage with injected now enforces Africa/Cairo quiet hours (21:00–06:30) and @@unique reminder idempotency." },
      { label: "Draft Handoff Outbox", detail: "Active workflow uses AI-drafted Copy-for-ChatGPT handoff (MAIL_MODE=chatgpt) with MailProvider adapter unit-tested behind a flag." }
    ],
    deltas: [],
    summary:
      "Operations dashboard on Next.js 16, React 19, Prisma, and Neon PostgreSQL (Vercel serverless + Docker/Render self-host) serving 25+ teachers across 6 departments. Enforces Merit Sovereignty Guard, fail-closed AI verification, DB-constraint @@unique reminder idempotency, time-injected Africa/Cairo quiet hours, and Copy-for-ChatGPT reminder handoff behind an abstracted MailProvider interface — verified by 300 Vitest tests across 34 files.",
    categories: ["commercial"],
    stack: ["Next.js 16 · React 19", "Prisma · Neon Postgres", "Vercel Serverless", "Fail-Closed AI Guard", "MailProvider Abstraction", "300 Vitest (34 files)"],
    metrics: [
      { label: "Active Users", value: "25+ staff · 6 depts" },
      { label: "Automated Tests", value: "300 Vitest (34 files)" },
      { label: "Data Layer", value: "Prisma · Neon Postgres" },
      { label: "Idempotency", value: "@@unique DB constraint" },
      { label: "Active Outbox", value: "Copy-for-ChatGPT + flag" },
      { label: "Deployment", value: "Vercel + Docker/Render" }
    ],
    highlights: [
      "Merit Sovereignty Guard throws unless actor === 'PRINCIPAL'; Fail-Closed AI Verification logs ERR_JUDGE_MALFORMED and rejects NaN confidence or future-promise replies without touching task state.",
      "DB-constraint @@unique([taskId, kind]) prevents duplicate reminders across retries; pure UTC engine with injected now deterministically enforces Africa/Cairo quiet hours (21:00–06:30).",
      "Active workflow ships AI-drafted reminders with Copy-for-ChatGPT handoff (MAIL_MODE=chatgpt) alongside a unit-tested MailProvider interface behind a feature flag. Gated by 300 Vitest tests across 34 files."
    ],
    architecture:
      "Type-safe Next.js 16 App Router application with Prisma ORM over Neon PostgreSQL, atomic migrate-before-serve entrypoint, and deterministic pure scheduling/verification modules (client repo private).",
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
    stack: ["Android 10 Java (0 deps)", "Offline .osm.pbf / mmap", "RFCOMM SPP + HMAC", "WAL SQLite Telemetry", "Mock-ADB Rollback", "69 Py Tests · 18 Java Suites"],
    metrics: [
      { label: "Codebase", value: "69 files · 17,484 LOC" },
      { label: "Offline Map Pack", value: "307 MB mmap .k2map" },
      { label: "Emulator Median PSS", value: "29.3 MiB (Android 10)" },
      { label: "Local Cover Cache", value: "Up to 5,000 covers" },
      { label: "Automated Checks", value: "69 Py Tests · 18 Java Suites" },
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
    version: "Pre-Publication · Research Architecture",
    isPrivate: true,
    eyebrow: "Pre-Registered ML & Cryptographic Provenance",
    captionStat: "4,129 passing tests · 22 SQLite migrations · 7 mutation-tested invariants · GPG AES-256 sealed holdouts",
    fieldNoteUrl: null,
    pipeline: [
      { label: "Frozen Probing + LoRA", detail: "Single 8 GiB consumer GPU: evolved from Qwen3-4B SFT/DPO/KTO LoRA exploration to frozen hidden-state linear probing (4B + 9B NF4)." },
      { label: "Pre-Reg & Sealed Holdout", detail: "Code-locked analysis SHA-256 verification, GPG AES-256 sealed holdout store, and audited holdout_access.log." },
      { label: "SQLite + Audit Anchor", detail: "22 SHA-pinned WAL migrations, 7 mutation-tested invariants, hash-chained audit_log, and external O_APPEND anchor." },
      { label: "Statistical Disclosure", detail: "Cluster bootstrap + Wilcoxon tests with automated k-anonymity cell suppression and complementary secondary suppression." },
      { label: "Anti-Bias Review Desk", detail: "Server-rendered FastAPI/Jinja desk: AI drafts never pre-filled, no confidence chips, fail-closed PROVISIONAL grade gate." }
    ],
    deltas: [],
    summary:
      "Pre-publication research architecture for local 8 GiB consumer-GPU essay scoring: evolved from Qwen3-4B SFT/DPO/KTO LoRA exploration to frozen hidden-state linear probing (4B + 9B NF4). Backed by code-locked pre-registration, GPG AES-256 sealed holdouts, 22 SHA-pinned SQLite migrations, 7 mutation-tested provenance invariants + external O_APPEND audit anchor, anti-automation-bias FastAPI/Jinja review desk, and 4,129 passing automated tests. (Unpublished manuscript titles and institutional metrics withheld pending publication.)",
    categories: ["research"],
    stack: ["Python · PyTorch (8 GiB GPU)", "Frozen 4B/9B Linear Probing", "GPG AES-256 Sealed Holdouts", "22 SQLite Migrations", "Anti-Bias FastAPI/Jinja", "4,129 Passing Tests"],
    media: {
      webp: "assets/art-birdseye.webp",
      fallback: "assets/art-birdseye.jpg",
      width: 1200,
      height: 750,
      alt: "Warm walnut desk with handwritten essay sheets, fountain pen, and brass bullseye magnifier representing BirdSeye."
    },
    metrics: [
      { label: "Automated Tests", value: "4,129 passed (1,395 + 2,734)" },
      { label: "DB Migrations", value: "22 SHA-pinned SQLite WAL" },
      { label: "Provenance Checks", value: "7 mutation-tested invariants" },
      { label: "Holdout Security", value: "GPG AES-256 · access log" },
      { label: "Review Desk", value: "FastAPI/Jinja anti-bias" },
      { label: "Publication Status", value: "Pre-publication (private data)" }
    ],
    highlights: [
      "4,129 passing automated tests across capture-locked suites (1,395 tools/evalkit incl. 22 Chromium browser tests + 2,734 product), gated by ruff/pyright ratchets and SHA-pinned staged PII leak scanners.",
      "7 mutation-tested SQLite invariants (nullability asymmetry, static ban on silent default-fill, 3-hash run provenance, tamper-evident hash chain + external O_APPEND anchor, explicit parse_method, FK-independent identity triggers, final-state export gate) plus cross-epoch pooling guards.",
      "Model & reproducibility pipeline on a single 8 GiB consumer GPU: frozen hidden-state linear probing (4B + 9B NF4, ~3.34 GiB peak) following earlier Qwen3-4B SFT/DPO/KTO LoRA exploration, GPG AES-256 sealed holdouts, and automated k-anonymity + complementary cell suppression."
    ],
    architecture:
      "Separates frozen feature probing, GPG-sealed holdout evaluation, SHA-pinned SQLite WAL persistence with an external O_APPEND audit anchor, and a deliberately server-rendered anti-automation-bias human review desk (private data tree; methodology walkthrough on request).",
    links: [
      { label: "Request Walkthrough", url: "mailto:hraafat357@gmail.com?subject=BirdSeye%20Architecture%20Walkthrough" }
    ]
  },
  {
    slug: "lex-suprema",
    title: "Lex Suprema",
    version: "Phase 3 · Private Architecture",
    isPrivate: true,
    eyebrow: "Private Research · Bitemporal Arabic Legal Grounding",
    captionStat: "Single-PostgreSQL bitemporal + SQLite WAL · 9-stage SSE · 7-tuple + Ed25519 gates · 1,312 Py tests",
    fieldNoteUrl: null,
    pipeline: [
      { label: "Bitemporal Postgres", detail: "Phase 3 replaced legacy graph coupling with single-PostgreSQL bitemporal evidence bundles + per-matter SQLite WAL workspaces." },
      { label: "9-Stage SSE Orchestrator", detail: "Handles up to 250k-char Arabic RTL narratives with RunBudget, cooperative cancel, clarification pause/resume, and Last-Event-ID replay." },
      { label: "Layer-A/B Validation", detail: "7-tuple composite canonical key deterministic check + semantic entailment/adverse-authority check (is_legal_correctness_certificate=False)." },
      { label: "7-Gate + Ed25519", detail: "ReviewedProductionPolicy requires dual-reviewer integrity, bitemporal resolution, rights checks, and Ed25519 signed counsel rules." },
      { label: "Edit-Preserving Rebase", detail: "Immutable FactVersion staleness propagation with rebase_ai_revision_preserving_user_edits() and 409 optimistic concurrency." }
    ],
    deltas: [],
    summary:
      "Phase 3 local-first Arabic legal grounding and case-analysis workbench uniting single-PostgreSQL bitemporal evidence bundles with SQLite WAL matter workspaces (retiring legacy graph coupling). Runs a 9-stage observable SSE orchestrator (up to 250k-char Arabic RTL), 7-tuple Layer-A deterministic + Layer-B semantic claim validation, 7-gate ReviewedProductionPolicy with Ed25519 signed counsel approvals, immutable FactVersion edit-preserving rebase, and Bubblewrap-sandboxed offline CI (1,312 Python tests + browser E2E).",
    categories: ["research"],
    stack: ["PostgreSQL Bitemporal", "SQLite WAL Workspaces", "9-Stage SSE Orchestrator", "7-Tuple + Ed25519 Gates", "Bubblewrap Offline CI", "1,312 Py + E2E Tests"],
    media: {
      webp: "assets/art-lex-suprema.webp",
      fallback: "assets/art-lex-suprema.jpg",
      width: 1200,
      height: 750,
      alt: "Warm mahogany study with brass balance scales and bound statutory volumes representing Lex Suprema."
    },
    metrics: [
      { label: "Automated Tests", value: "1,312 Py (142 files) + E2E" },
      { label: "Orchestrator", value: "9-stage SSE · 250k RTL" },
      { label: "Claim Validation", value: "7-tuple + Layer-B check" },
      { label: "Production Gate", value: "7 gates + Ed25519 sigs" },
      { label: "CI Isolation", value: "Bubblewrap offline sandbox" },
      { label: "Security Posture", value: "Loopback-only · strict CSP" }
    ],
    highlights: [
      "Unified Phase 3 architecture: single-PostgreSQL bitemporal evidence bundles paired with per-matter SQLite WAL workspaces (scoped by firm, owner, and matter) with honest BLOCKED_MODEL_UNAVAILABLE degradation.",
      "9-stage observable, cancellable CaseWorkflowOrchestrator supporting Last-Event-ID replay, pause/resume clarification loops, and untrusted upload prompt-injection fencing (magic-byte + XXE/macro rejection).",
      "Two-layer fail-closed claim validation: 7-tuple composite canonical key (eliminating cross-section/promulgation collisions) + semantic check enforcing is_legal_correctness_certificate=False, plus 7-gate ReviewedProductionPolicy with Ed25519 signed approvals.",
      "Immutable FactVersion history + non-destructive artifact rebase (409 optimistic concurrency), loopback-only strict-'self' CSP with 7 self-hosted Arabic fonts, and Bubblewrap read-only offline CI (1,312 Python tests + Node browser E2E)."
    ],
    architecture:
      "Separates bitemporal statutory evidence bundles (PostgreSQL), matter workspaces (SQLite WAL), 9-stage orchestrated analysis with Layer-A/B validation, and immutable user-edit-preserving artifact revisioning (source private; demo on request).",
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
    title: "Rewriting Asusius in Pure Rust Without Waking D3cold (v1.5.1 → v1.9.0)",
    meta: "Case Study · Asusius · 5 min",
    url: "writing/asusius-rust-d3cold/",
    keywords: "writing postmortem case study deep dive writeup asusius rust d3cold nvidia gpu smaps_rollup gtk4 mutter v1.9.0"
  },
  {
    slug: "gaze-turbo-v4l2",
    title: "Cutting Linux IR Face Unlock from ~830 ms to 327 ms PAM (and Upstreaming 7 PRs)",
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
  { repo: "tursodatabase/turso#14110", url: "https://github.com/tursodatabase/turso/pull/14110", scope: "Skip NotExists for RowSet DELETE on virtual tables (248/248 CI green, Autofixer LGTM)", status: "Open PR · CI Green" },
  { repo: "tursodatabase/turso#14316", url: "https://github.com/tursodatabase/turso/pull/14316", scope: "Populate pg_tables.hasindexes from pg_class.relhasindex (271/271 CI green)", status: "Open PR · CI Green" },
  { repo: "huggingface/candle#4300", url: "https://github.com/huggingface/candle/pull/4300", scope: "x86 TileQ5K repacked matmul (4.9–5.0× AVX-VNNI, 3.5–6.8× AVX2)", status: "Open PR · LGTM" },
  { repo: "prooflinedev/cli#230", url: "https://github.com/prooflinedev/cli/pull/230", scope: "Keep Clerk renewals only when slot is unchanged — CAS + flock (706 Rust tests)", status: "Open PR" },
  { repo: "uutils/coreutils#17553", url: "https://github.com/uutils/coreutils/pull/17553", scope: "fix/rm: ignore concurrent ENOENT under rm -rf (rebased, 102/102 CI green)", status: "Open PR" },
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
      { label: "Asusius v1.9.0", projectSlug: "asusius" },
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
      { label: "Asusius v1.9.0", projectSlug: "asusius" },
      { label: "Bordeaux GNOME v0.4.9", projectSlug: "bordeaux-gnome" },
      { label: "Hippocrene v0.1.9", projectSlug: "hippocrene" }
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
      { label: "Espial v0.5.0", projectSlug: "espial" },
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
