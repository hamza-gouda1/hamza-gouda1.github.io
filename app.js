import {
  CASE_STUDIES,
  ENGAGEMENT_TRACKS,
  FLAGSHIP_SYSTEMS,
  PROFILE,
  SCOPE_TIERS,
  TELEMETRY_SPECIMENS
} from "./data/portfolio.js";

const STORAGE_KEY = "color-scheme";
const ROOM_KEY = "atelier-room";
const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const themeToggle = document.getElementById("theme-toggle");
const roomToggle = document.getElementById("room-toggle");
const roomLabel = document.getElementById("room-label");

function readStored(key, allowed) {
  try {
    const val = localStorage.getItem(key);
    return allowed.includes(val) ? val : null;
  } catch {
    return null;
  }
}

function writeStored(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {}
}

function getSystemScheme() {
  return darkMediaQuery.matches ? "dark" : "light";
}

function getEffectiveScheme() {
  if (colorSchemeMeta && (colorSchemeMeta.content === "light" || colorSchemeMeta.content === "dark")) {
    return colorSchemeMeta.content;
  }
  return getSystemScheme();
}

function syncThemeToggleState() {
  if (!themeToggle) return;
  themeToggle.setAttribute("aria-pressed", String(getEffectiveScheme() === "dark"));
}

function toggleColorScheme() {
  if (!colorSchemeMeta) return;
  const next = getEffectiveScheme() === "dark" ? "light" : "dark";
  if (next === getSystemScheme()) {
    writeStored(STORAGE_KEY, null);
    colorSchemeMeta.content = "light dark";
  } else {
    writeStored(STORAGE_KEY, next);
    colorSchemeMeta.content = next;
  }
  syncThemeToggleState();
}

function syncRoomState() {
  const isObsidian = document.documentElement.dataset.room === "obsidian";
  if (roomToggle) roomToggle.setAttribute("aria-pressed", String(isObsidian));
  if (roomLabel) roomLabel.textContent = isObsidian ? "Midnight Bordeaux" : "Obsidian Tint";
}

if (themeToggle && colorSchemeMeta) {
  syncThemeToggleState();
  themeToggle.addEventListener("click", toggleColorScheme);

  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      const stored = readStored(STORAGE_KEY, ["light", "dark"]);
      colorSchemeMeta.content = stored ?? "light dark";
      syncThemeToggleState();
    }
    if (event.key === ROOM_KEY || event.key === null) {
      const r = readStored(ROOM_KEY, ["bordeaux", "obsidian"]);
      if (r) document.documentElement.dataset.room = r;
      else delete document.documentElement.dataset.room;
      syncRoomState();
    }
  });

  darkMediaQuery.addEventListener("change", syncThemeToggleState);
}

if (roomToggle) {
  syncRoomState();
  roomToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.room === "obsidian" ? "bordeaux" : "obsidian";
    document.documentElement.dataset.room = next;
    writeStored(ROOM_KEY, next);
    syncRoomState();
  });
}

// Subtle pointer candlelight drift on Hero (zero idle rAF loops)
const heroEl = document.querySelector(".hero");
const heroCandle = document.querySelector(".hero-candlelight");
if (heroEl && heroCandle && !reducedMotionQuery.matches && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  heroEl.addEventListener("pointermove", (event) => {
    const rect = heroEl.getBoundingClientRect();
    const xPct = Math.round(((event.clientX - rect.left) / rect.width) * 100);
    const yPct = Math.round(((event.clientY - rect.top) / rect.height) * 100);
    heroCandle.style.setProperty("--lx", `${xPct}%`);
    heroCandle.style.setProperty("--ly", `${yPct}%`);
  });
}

// DOM Helper Utilities (strictly avoiding innerHTML)
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function buildTagList(items) {
  const ul = el("ul", "tag-list");
  for (const item of items) ul.appendChild(el("li", "", item));
  return ul;
}

function buildPictureOrImg(media) {
  const wrapper = el("div", "dialog-media");
  const img = document.createElement("img");
  img.src = media.fallback;
  img.alt = media.alt;
  img.width = media.width;
  img.height = media.height;
  img.loading = "eager";
  img.decoding = "async";

  if (media.webp) {
    const picture = document.createElement("picture");
    const source = document.createElement("source");
    source.srcset = media.webp;
    source.type = "image/webp";
    picture.append(source, img);
    wrapper.appendChild(picture);
  } else {
    wrapper.appendChild(img);
  }
  return wrapper;
}

function withViewTransition(callback) {
  if (!reducedMotionQuery.matches && typeof document.startViewTransition === "function") {
    document.startViewTransition(callback);
  } else {
    callback();
  }
}

// Hero 6-Plate Exhibition Switcher
const ROMAN = ["I", "II", "III", "IV", "V", "VI"];
const plateTabs = Array.from(document.querySelectorAll(".plate-tab[data-plate-slug]"));
const exhibitionPlateLabel = document.getElementById("exhibition-plate-label");
const exhibitionSource = document.getElementById("exhibition-source");
const exhibitionImg = document.getElementById("exhibition-img");
const exhibitionTitle = document.getElementById("exhibition-title");
const exhibitionStat = document.getElementById("exhibition-stat");
const exhibitionInspectBtn = document.getElementById("exhibition-inspect-btn");

function setExhibitionPlate(slug) {
  const idx = FLAGSHIP_SYSTEMS.findIndex((item) => item.slug === slug);
  if (idx < 0 || !exhibitionImg || !exhibitionSource) return;
  const system = FLAGSHIP_SYSTEMS[idx];

  withViewTransition(() => {
    exhibitionSource.srcset = system.media.webp ?? "";
    exhibitionImg.src = system.media.fallback;
    exhibitionImg.alt = system.media.alt;
    exhibitionImg.width = system.media.width;
    exhibitionImg.height = system.media.height;
    if (exhibitionPlateLabel) {
      exhibitionPlateLabel.textContent = `PLATE ${ROMAN[idx]} / VI · ${system.version.toUpperCase()}`;
    }
    if (exhibitionTitle) exhibitionTitle.textContent = system.title;
    if (exhibitionStat) exhibitionStat.textContent = system.captionStat;
    if (exhibitionInspectBtn) exhibitionInspectBtn.dataset.slug = system.slug;

    for (const tab of plateTabs) {
      const active = tab.dataset.plateSlug === system.slug;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    }
  });
}

for (const tab of plateTabs) {
  tab.addEventListener("click", () => setExhibitionPlate(tab.dataset.plateSlug ?? ""));
  tab.addEventListener("keydown", (event) => {
    const idx = plateTabs.indexOf(tab);
    let nextIdx = -1;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % plateTabs.length;
    else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + plateTabs.length) % plateTabs.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = plateTabs.length - 1;
    if (nextIdx >= 0) {
      event.preventDefault();
      plateTabs[nextIdx].focus();
      setExhibitionPlate(plateTabs[nextIdx].dataset.plateSlug ?? "");
    }
  });
}

// Exhibition Spread Filtering (View Transitions)
const filterButtons = Array.from(document.querySelectorAll(".filter-chip[data-filter]"));
const systemCards = Array.from(document.querySelectorAll("#systems-grid .system-card"));
const filterStatus = document.getElementById("systems-filter-status");

function applyFilter(filterId) {
  withViewTransition(() => {
    let visibleCount = 0;
    for (const card of systemCards) {
      const categories = (card.dataset.categories ?? "").split(/\s+/).filter(Boolean);
      const matches = filterId === "all" || categories.includes(filterId);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    }
    for (const button of filterButtons) {
      const active = button.dataset.filter === filterId;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    }
    if (filterStatus) {
      const activeLabel = filterButtons.find((b) => b.dataset.filter === filterId)?.textContent?.trim() ?? "All Plates";
      filterStatus.textContent =
        filterId === "all"
          ? `Showing ${visibleCount} of ${systemCards.length} flagship systems`
          : `Showing ${visibleCount} of ${systemCards.length} flagship systems for ${activeLabel}`;
    }
  });
}

for (const button of filterButtons) {
  button.addEventListener("click", () => applyFilter(button.dataset.filter ?? "all"));
}

// =========================================================================
// Playable Studio Instruments Embedded Inside Spreads I–VI
// =========================================================================

// Instrument I: Bordeaux Pigment & WCAG 2.1 Atelier
const PIGMENT_SPECIMENS = {
  wine: { name: "Wine-Obsidian", bg: "#14090D", fg: "#F6EFE6", wcag: "16.8 : 1 · AAA (Wine-Obsidian)" },
  travertine: { name: "Sunlit Travertine", bg: "#F4EDE3", fg: "#1F1116", wcag: "15.1 : 1 · AAA (Travertine Paper)" },
  merlot: { name: "Aged Merlot", bg: "#7E1C38", fg: "#FFFBF7", wcag: "8.9 : 1 · AAA (Merlot Accent)" },
  champagne: { name: "Burnished Champagne", bg: "#E3C592", fg: "#14090D", wcag: "11.4 : 1 · AAA (Antique Gold)" },
  rose: { name: "Coral Rose", bg: "#F5859E", fg: "#14090D", wcag: "7.8 : 1 · AAA (Telemetry Coral)" }
};

const swatchButtons = Array.from(document.querySelectorAll(".swatch-btn[data-swatch]"));
const pigmentSpecimen = document.getElementById("pigment-specimen");
const pigmentName = document.getElementById("pigment-name");
const pigmentHex = document.getElementById("pigment-hex");
const wcagReadout = document.getElementById("wcag-readout");

for (const btn of swatchButtons) {
  btn.addEventListener("click", () => {
    const spec = PIGMENT_SPECIMENS[btn.dataset.swatch ?? "wine"];
    if (!spec) return;
    for (const s of swatchButtons) {
      const active = s === btn;
      s.classList.toggle("is-active", active);
      s.setAttribute("aria-pressed", String(active));
    }
    if (pigmentSpecimen) {
      pigmentSpecimen.style.setProperty("--spec-bg", spec.bg);
      pigmentSpecimen.style.setProperty("--spec-fg", spec.fg);
    }
    if (pigmentName) pigmentName.textContent = spec.name;
    if (pigmentHex) pigmentHex.textContent = `${spec.bg} · Ink ${spec.fg}`;
    if (wcagReadout) wcagReadout.textContent = spec.wcag;
  });
}

// Instrument II: Hippocrene Analytic Damped-Spring & Arabic RTL Lyrics Toy
const ARABIC_VERSES = [
  "في يومي، في نومي",
  "وقلبي وروحي",
  "ومين غيرك يداوي جروحي؟",
  "أنا ما أنساش دفا حضنك",
  "وطبطبتك على قلبي"
];
const springLine = document.getElementById("spring-arabic-line");
const springFps = document.getElementById("spring-fps-readout");
const pluckBtn = document.getElementById("pluck-spring-btn");
const springScrub = document.getElementById("spring-scrub");
let springRaf = 0;

if (springScrub && springLine) {
  springScrub.addEventListener("input", () => {
    const val = Number(springScrub.value);
    const idx = Math.min(ARABIC_VERSES.length - 1, Math.floor((val / 100) * ARABIC_VERSES.length));
    springLine.textContent = ARABIC_VERSES[idx];
  });
}

if (pluckBtn && springLine && springFps) {
  pluckBtn.addEventListener("click", () => {
    cancelAnimationFrame(springRaf);
    const nextIdx = (ARABIC_VERSES.indexOf(springLine.textContent ?? "") + 1) % ARABIC_VERSES.length;
    springLine.textContent = ARABIC_VERSES[nextIdx];
    if (springScrub) springScrub.value = String(Math.round(((nextIdx + 0.5) / ARABIC_VERSES.length) * 100));

    if (reducedMotionQuery.matches) {
      springFps.textContent = "0.0 FPS · SETTLED (REDUCED)";
      return;
    }

    const t0 = performance.now();
    let prevTs = t0;
    const step = (now) => {
      const dt = Math.max(1, now - prevTs);
      prevTs = now;
      const elapsedS = (now - t0) / 1000;
      // Analytic critically-damped harmonic envelope matching Hippocrene design
      const envelope = Math.exp(-4.8 * elapsedS);
      const disp = 14 * envelope * Math.cos(17 * elapsedS);
      const scale = 1 + 0.04 * envelope * Math.cos(14 * elapsedS);
      springLine.style.setProperty("--spring-y", `${disp.toFixed(2)}px`);
      springLine.style.setProperty("--spring-s", scale.toFixed(4));
      const fps = Math.min(165, Math.round(1000 / dt));
      if (envelope > 0.012 && elapsedS < 1.35) {
        springFps.textContent = `${fps}.0 FPS · SPRINGING`;
        springRaf = requestAnimationFrame(step);
      } else {
        springLine.style.setProperty("--spring-y", "0px");
        springLine.style.setProperty("--spring-s", "1");
        springFps.textContent = "0.0 FPS · SETTLED";
      }
    };
    springRaf = requestAnimationFrame(step);
  });
}

// Instrument III: Espial Trust-Boundary Source Probe
const ESPIAL_TRACES = {
  codex: { path: "~/.codex/auth.json", tool: "get_quota()", badge: "0 WRITES · 45% WEEK LEFT" },
  antigravity: { path: "local Antigravity store", tool: "recommend_account()", badge: "0 WRITES · MULTI-ACCOUNT" },
  claude: { path: "~/.claude/.credentials.json", tool: "get_quota_history()", badge: "0 WRITES · ZERO MITM" },
  zai: { path: "local Z.ai store", tool: "get_alerts()", badge: "0 WRITES · SANITIZED STDIO" }
};
const probeChips = Array.from(document.querySelectorAll(".probe-chip[data-espial-src]"));
const espialTraceReadout = document.getElementById("espial-trace-readout");
const espialTraceBadge = document.getElementById("espial-trace-badge");

for (const chip of probeChips) {
  chip.addEventListener("click", () => {
    const info = ESPIAL_TRACES[chip.dataset.espialSrc ?? "codex"];
    if (!info || !espialTraceReadout) return;
    for (const c of probeChips) {
      const active = c === chip;
      c.classList.toggle("is-active", active);
      c.setAttribute("aria-pressed", String(active));
    }
    const codeSrc = document.createElement("code");
    codeSrc.textContent = info.path;
    const codeSafe = document.createElement("code");
    codeSafe.textContent = "0 unsafe";
    const codeTool = document.createElement("code");
    codeTool.textContent = info.tool;
    espialTraceReadout.replaceChildren(
      codeSrc,
      document.createTextNode(" → Rust Parser ("),
      codeSafe,
      document.createTextNode(") ┄┄ Airgap ┄┄→ "),
      codeTool
    );
    if (espialTraceBadge) espialTraceBadge.textContent = info.badge;
  });
}

// Instrument IV: Asusius D3cold Sleep Guard Toggle
const d3Buttons = Array.from(document.querySelectorAll("[data-d3-mode]"));
const d3Badge = document.getElementById("d3cold-badge");
const d3Detail = document.getElementById("d3cold-detail");

for (const btn of d3Buttons) {
  btn.addEventListener("click", () => {
    const isSafe = btn.dataset.d3Mode === "safe";
    for (const b of d3Buttons) {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    }
    if (d3Badge) d3Badge.textContent = isSafe ? "0 W · SUSPENDED (SAFE)" : "~10 W · WOKEN EVERY TICK";
    if (d3Detail) {
      d3Detail.textContent = isSafe
        ? "Reads PCI power_state first · Skips NVML while D3cold · Saves ~8–12 W battery"
        : "Unconditional NVML/CUDA init wakes PCIe D0 repeatedly — draining battery & heating laptop";
    }
  });
}

// Instrument V: rtw89 TDMA Visualizer + IntersectionObserver Pause + WCAG 2.2.2 Pause Button
const coexBox = document.getElementById("coex-visualizer");
const coexButtons = Array.from(document.querySelectorAll("[data-coex-mode]"));
const coexPauseBtn = document.getElementById("coex-pause-btn");
const coexStatusLine = document.getElementById("coex-status-line");
let coexUserPaused = false;

function syncCoexPause(offscreen) {
  if (!coexBox) return;
  coexBox.classList.toggle("is-paused", coexUserPaused || offscreen);
}

for (const btn of coexButtons) {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.coexMode === "stock" ? "stock" : "patched";
    for (const b of coexButtons) {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    }
    if (coexBox) coexBox.dataset.state = mode;
    if (coexStatusLine) {
      coexStatusLine.textContent =
        mode === "patched"
          ? "Patched v2.0.0: Valid BTC slots · 0 audio stalls · Mainline v7.3+ verified"
          : "Stock rtw89: 35/35 SET_CX_POLICY FW refusals · Severe A2DP drops under 25 Mbit/s Wi-Fi";
    }
  });
}

if (coexPauseBtn) {
  coexPauseBtn.addEventListener("click", () => {
    coexUserPaused = !coexUserPaused;
    coexPauseBtn.textContent = coexUserPaused ? "Play" : "Pause";
    syncCoexPause(false);
  });
}

if (coexBox && "IntersectionObserver" in window) {
  const obs = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      syncCoexPause(!entry.isIntersecting);
    }
  }, { threshold: 0.05 });
  obs.observe(coexBox);
}

// Instrument VI: Gaze Turbo Real-Time Millisecond Shutter Race
const raceBtn = document.getElementById("race-trigger-btn");
const raceTurboBar = document.getElementById("race-turbo-bar");
const raceStockBar = document.getElementById("race-stock-bar");
const raceTurboTime = document.getElementById("race-turbo-time");
const raceStockTime = document.getElementById("race-stock-time");

if (raceBtn && raceTurboBar && raceStockBar) {
  raceBtn.addEventListener("click", () => {
    if (reducedMotionQuery.matches) {
      raceTurboBar.style.setProperty("--race-scale", "0.605");
      raceStockBar.style.setProperty("--race-scale", "1");
      return;
    }
    raceTurboBar.style.transition = "none";
    raceStockBar.style.transition = "none";
    raceTurboBar.style.setProperty("--race-scale", "0");
    raceStockBar.style.setProperty("--race-scale", "0");
    void raceTurboBar.offsetWidth;
    raceTurboBar.style.transition = "transform 325ms cubic-bezier(0.22, 1, 0.36, 1)";
    raceStockBar.style.transition = "transform 537ms linear";
    raceTurboBar.style.setProperty("--race-scale", "0.605");
    raceStockBar.style.setProperty("--race-scale", "1");
    if (raceTurboTime) raceTurboTime.textContent = "325.0 ms WINNER (−39.5%)";
    if (raceStockTime) raceStockTime.textContent = "537.3 ms stock (+212.3 ms slower)";
  });
}

// Interactive Hardware Telemetry Comparator
const telemetryTabs = Array.from(document.querySelectorAll("[data-telemetry-id]"));
const telemetryEyebrow = document.getElementById("telemetry-eyebrow");
const telemetryTitle = document.getElementById("telemetry-title");
const telemetrySubtitle = document.getElementById("telemetry-subtitle");
const telemetryModes = document.getElementById("telemetry-modes");
const telemetryBars = document.getElementById("telemetry-bars");
const telemetryFootnote = document.getElementById("telemetry-footnote");
const calloutLabel = document.getElementById("callout-label");
const calloutValue = document.getElementById("callout-value");
const calloutDetail = document.getElementById("callout-detail");

let activeSpecimenId = "gaze";

function renderTelemetryRows(mode) {
  if (!telemetryBars) return;
  const fragment = document.createDocumentFragment();
  for (const row of mode.rows) {
    const item = el("div", "filament-row");
    item.dataset.tone = row.tone;

    const head = el("div", "filament-head");
    const left = el("div");
    left.appendChild(el("span", "filament-label", row.label));
    left.appendChild(el("span", "filament-note", row.note));
    head.appendChild(left);
    head.appendChild(el("span", "filament-value", row.display));
    item.appendChild(head);

    const track = el("div", "filament-track");
    const fill = el("span", "filament-fill");
    const ratio = Math.max(0.02, Math.min(1, row.value / row.max));
    fill.style.setProperty("--ratio", ratio.toFixed(3));
    track.appendChild(fill);
    item.appendChild(track);
    fragment.appendChild(item);
  }
  telemetryBars.replaceChildren(fragment);
}

function renderTelemetrySpecimen(specimenId, modeId) {
  const spec = TELEMETRY_SPECIMENS.find((s) => s.id === specimenId) ?? TELEMETRY_SPECIMENS[0];
  const mode = spec.modes.find((m) => m.id === modeId) ?? spec.modes[0];
  activeSpecimenId = spec.id;

  if (telemetryEyebrow) telemetryEyebrow.textContent = spec.eyebrow;
  if (telemetryTitle) telemetryTitle.textContent = spec.title;
  if (telemetrySubtitle) telemetrySubtitle.textContent = spec.subtitle;
  if (telemetryFootnote) telemetryFootnote.textContent = spec.footnote;
  if (calloutLabel) calloutLabel.textContent = spec.calloutLabel;
  if (calloutValue) calloutValue.textContent = spec.calloutValue;
  if (calloutDetail) calloutDetail.textContent = spec.calloutDetail;

  for (const tab of telemetryTabs) {
    const active = tab.dataset.telemetryId === spec.id;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  }

  if (telemetryModes) {
    const modeFrag = document.createDocumentFragment();
    for (const candidate of spec.modes) {
      const btn = el("button", candidate.id === mode.id ? "mode-btn is-active" : "mode-btn", candidate.label);
      btn.type = "button";
      btn.dataset.modeId = candidate.id;
      btn.setAttribute("aria-pressed", String(candidate.id === mode.id));
      modeFrag.appendChild(btn);
    }
    telemetryModes.replaceChildren(modeFrag);
  }

  renderTelemetryRows(mode);
}

for (const tab of telemetryTabs) {
  tab.addEventListener("click", () => renderTelemetrySpecimen(tab.dataset.telemetryId ?? "gaze", ""));
  tab.addEventListener("keydown", (event) => {
    const idx = telemetryTabs.indexOf(tab);
    let nextIdx = -1;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % telemetryTabs.length;
    else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + telemetryTabs.length) % telemetryTabs.length;
    if (nextIdx >= 0) {
      event.preventDefault();
      telemetryTabs[nextIdx].focus();
      renderTelemetrySpecimen(telemetryTabs[nextIdx].dataset.telemetryId ?? "gaze", "");
    }
  });
}

if (telemetryModes) {
  telemetryModes.addEventListener("click", (event) => {
    const btn = event.target instanceof Element ? event.target.closest("button[data-mode-id]") : null;
    if (!btn) return;
    renderTelemetrySpecimen(activeSpecimenId, btn.dataset.modeId ?? "");
  });
}

// Correspondence Desk / Scope Composer
const scopeTrackButtons = Array.from(document.querySelectorAll("[data-scope-track]"));
const scopeTierButtons = Array.from(document.querySelectorAll("[data-scope-tier]"));
const scopePreviewTitle = document.getElementById("scope-preview-title");
const scopePreviewBody = document.getElementById("scope-preview-body");
const scopeMailtoLink = document.getElementById("scope-mailto-link");
const copyScopeBtn = document.getElementById("copy-scope-btn");
const copyEmailBtn = document.getElementById("copy-email-btn");
const copyEmailStatus = document.getElementById("copy-email-status");

let selectedTrackId = "rust-linux-systems";
let selectedTierId = "audit";

function buildScopeBrief() {
  const track = ENGAGEMENT_TRACKS.find((t) => t.id === selectedTrackId) ?? ENGAGEMENT_TRACKS[0];
  const tier = SCOPE_TIERS.find((t) => t.id === selectedTierId) ?? SCOPE_TIERS[0];
  const subject = `Contract Inquiry: ${track.title} (${tier.label})`;
  const body =
    `Hi Hamza,\n\nI would like to discuss a ${tier.label} focused on ${track.title}.\n\n` +
    `Target scope: ${tier.summary}\n` +
    `Key deliverables: ${track.deliverables.join(" · ")}\n\n` +
    `Context / timeline:\n`;
  return { track, tier, subject, body };
}

function syncScopeComposer() {
  const { track, tier, subject, body } = buildScopeBrief();
  for (const btn of scopeTrackButtons) {
    const active = btn.dataset.scopeTrack === track.id;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  }
  for (const btn of scopeTierButtons) {
    const active = btn.dataset.scopeTier === tier.id;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  }
  if (scopePreviewTitle) scopePreviewTitle.textContent = `${track.title} — ${tier.label}`;
  if (scopePreviewBody) {
    scopePreviewBody.textContent = `${tier.summary} Deliverables include: ${track.deliverables.join("; ")}.`;
  }
  if (scopeMailtoLink) {
    scopeMailtoLink.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
}

for (const btn of scopeTrackButtons) {
  btn.addEventListener("click", () => {
    selectedTrackId = btn.dataset.scopeTrack ?? "rust-linux-systems";
    syncScopeComposer();
  });
}

for (const btn of scopeTierButtons) {
  btn.addEventListener("click", () => {
    selectedTierId = btn.dataset.scopeTier ?? "audit";
    syncScopeComposer();
  });
}

if (copyScopeBtn && copyEmailStatus) {
  copyScopeBtn.addEventListener("click", async () => {
    const { subject, body } = buildScopeBrief();
    try {
      await navigator.clipboard.writeText(`To: ${PROFILE.email}\nSubject: ${subject}\n\n${body}`);
      copyEmailStatus.textContent = `Copied scoped brief (${subject}) to clipboard.`;
    } catch {
      copyEmailStatus.textContent = `Direct address: ${PROFILE.email} — ${subject}`;
    }
  });
}

if (copyEmailBtn && copyEmailStatus) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      copyEmailStatus.textContent = `Copied ${PROFILE.email} to clipboard.`;
    } catch {
      copyEmailStatus.textContent = `Direct email: ${PROFILE.email}`;
    }
  });
}

// Native Top-Layer <dialog> Exit Animation Fallback + Dual-Mode Inspector / Index Palette
const detailDialog = document.getElementById("detail-dialog");
const dialogEyebrow = document.getElementById("dialog-eyebrow");
const dialogTitle = document.getElementById("dialog-title");
const dialogBody = document.getElementById("dialog-body");
const paletteTrigger = document.getElementById("palette-trigger");

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
    return false;
  }
  const probe = document.createElement("div");
  probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
}

async function closeTopLayer(element) {
  if (!element || !element.open) return;
  if (!supportsTopLayerExit() && !reducedMotionQuery.matches) {
    element.setAttribute("data-closing", "");
    const animations = element.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 400))
      ]);
    }
    if (!element.hasAttribute("data-closing")) return;
    element.removeAttribute("data-closing");
  }
  element.close();
}

function buildSystemDialogContent(system) {
  const fragment = document.createDocumentFragment();
  fragment.appendChild(buildPictureOrImg(system.media));
  fragment.appendChild(el("p", "dialog-summary", system.summary));

  const metricsDl = el("dl", "dialog-metrics");
  for (const metric of system.metrics) {
    const box = el("div", "dialog-metric-box");
    box.appendChild(el("dt", "", metric.label));
    box.appendChild(el("dd", "", metric.value));
    metricsDl.appendChild(box);
  }
  fragment.appendChild(metricsDl);

  const archSection = el("section", "dialog-section");
  archSection.appendChild(el("h2", "", "Architecture"));
  archSection.appendChild(el("p", "", system.architecture));
  fragment.appendChild(archSection);

  const highlightsSection = el("section", "dialog-section");
  highlightsSection.appendChild(el("h2", "", "Verified Engineering Highlights"));
  const ul = el("ul", "dialog-list");
  for (const point of system.highlights) ul.appendChild(el("li", "", point));
  highlightsSection.appendChild(ul);
  fragment.appendChild(highlightsSection);

  const stackSection = el("section", "dialog-section");
  stackSection.appendChild(el("h2", "", "Stack"));
  stackSection.appendChild(buildTagList(system.stack));
  fragment.appendChild(stackSection);

  const footerNav = el("div", "dialog-step-nav");
  const linksRow = el("div", "dialog-links");
  system.links.forEach((link, idx) => {
    const anchor = el("a", idx === 0 ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm", link.label);
    anchor.href = link.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    linksRow.appendChild(anchor);
  });
  footerNav.appendChild(linksRow);

  const idx = FLAGSHIP_SYSTEMS.findIndex((item) => item.slug === system.slug);
  const prev = FLAGSHIP_SYSTEMS[(idx - 1 + FLAGSHIP_SYSTEMS.length) % FLAGSHIP_SYSTEMS.length];
  const next = FLAGSHIP_SYSTEMS[(idx + 1) % FLAGSHIP_SYSTEMS.length];
  const stepGroup = el("div", "dialog-step-group");
  const prevBtn = el("button", "btn btn-secondary btn-sm", `← Plate ${ROMAN[(idx - 1 + FLAGSHIP_SYSTEMS.length) % FLAGSHIP_SYSTEMS.length]}`);
  prevBtn.type = "button";
  prevBtn.addEventListener("click", () => openDetailDialog("system", prev.slug));
  const nextBtn = el("button", "btn btn-secondary btn-sm", `Plate ${ROMAN[(idx + 1) % FLAGSHIP_SYSTEMS.length]} →`);
  nextBtn.type = "button";
  nextBtn.addEventListener("click", () => openDetailDialog("system", next.slug));
  stepGroup.append(prevBtn, nextBtn);
  footerNav.appendChild(stepGroup);

  fragment.appendChild(footerNav);
  return fragment;
}

function buildCaseDialogContent(study) {
  const fragment = document.createDocumentFragment();
  fragment.appendChild(el("p", "dialog-summary", study.summary));

  const outcomeBox = el("dl", "dialog-metrics");
  const box = el("div", "dialog-metric-box");
  box.style.gridColumn = "1 / -1";
  box.appendChild(el("dt", "", "Verified Outcome"));
  box.appendChild(el("dd", "", study.outcome));
  outcomeBox.appendChild(box);
  fragment.appendChild(outcomeBox);

  const problemSection = el("section", "dialog-section");
  problemSection.appendChild(el("h2", "", "Engineering Constraint"));
  problemSection.appendChild(el("p", "", study.problem));
  fragment.appendChild(problemSection);

  const solutionSection = el("section", "dialog-section");
  solutionSection.appendChild(el("h2", "", "System Architecture"));
  solutionSection.appendChild(el("p", "", study.solution));
  fragment.appendChild(solutionSection);

  const highlightsSection = el("section", "dialog-section");
  highlightsSection.appendChild(el("h2", "", "Implementation & Verification"));
  const ul = el("ul", "dialog-list");
  for (const item of study.highlights) ul.appendChild(el("li", "", item));
  highlightsSection.appendChild(ul);
  fragment.appendChild(highlightsSection);

  const stackSection = el("section", "dialog-section");
  stackSection.appendChild(el("h2", "", "Stack"));
  stackSection.appendChild(buildTagList(study.stack));
  fragment.appendChild(stackSection);

  const ctaRow = el("div", "dialog-links");
  const mailLink = el("a", "btn btn-primary btn-sm", "Request Architecture Walkthrough");
  mailLink.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`Inquiry: ${study.title}`)}`;
  ctaRow.appendChild(mailLink);
  fragment.appendChild(ctaRow);
  return fragment;
}

function getCommandEntries() {
  const entries = [];
  FLAGSHIP_SYSTEMS.forEach((s, idx) => {
    entries.push({
      title: s.title,
      meta: `PLATE ${ROMAN[idx]} · ${s.version}`,
      keywords: `${s.title} ${s.eyebrow} ${s.stack.join(" ")}`.toLowerCase(),
      run: () => openDetailDialog("system", s.slug)
    });
  });
  for (const c of CASE_STUDIES) {
    entries.push({
      title: c.title,
      meta: `${c.code} · ${c.domain}`,
      keywords: `${c.title} ${c.domain} ${c.stack.join(" ")}`.toLowerCase(),
      run: () => openDetailDialog("case", c.slug)
    });
  }
  entries.push(
    {
      title: "Jump to Telemetry Comparator",
      meta: "BENCHMARKS",
      keywords: "telemetry benchmarks gaze rtw89 footprint".toLowerCase(),
      run: async () => {
        await closeTopLayer(detailDialog);
        document.getElementById("telemetry")?.scrollIntoView();
      }
    },
    {
      title: "Jump to Correspondence Desk",
      meta: "CONTRACT / EMAIL",
      keywords: "contact hire contract scope email".toLowerCase(),
      run: async () => {
        await closeTopLayer(detailDialog);
        document.getElementById("contact")?.scrollIntoView();
      }
    },
    {
      title: "Switch Atelier Dark / Sunlit Travertine",
      meta: "LIGHTING",
      keywords: "theme dark light travertine espresso bordeaux".toLowerCase(),
      run: () => toggleColorScheme()
    }
  );
  return entries;
}

function openCommandPalette() {
  if (!detailDialog || !dialogEyebrow || !dialogTitle || !dialogBody) return;
  detailDialog.dataset.mode = "palette";
  detailDialog.removeAttribute("data-closing");
  dialogEyebrow.textContent = "MONOGRAPH INDEX · KEYBOARD JUMP";
  dialogTitle.textContent = "Jump to Plate, Study, or Instrument";

  const entries = getCommandEntries();
  let selectedIdx = 0;

  const wrap = el("div", "palette-search-wrap");
  const input = document.createElement("input");
  input.type = "search";
  input.className = "palette-input";
  input.placeholder = "Type a work (bordeaux, hippocrene, espial, rtw89, lex suprema)…";
  input.setAttribute("aria-label", "Filter exhibition plates, case studies, and actions");
  wrap.appendChild(input);

  const resultsBox = el("div", "palette-results");
  let filtered = entries;

  function renderResults() {
    const frag = document.createDocumentFragment();
    if (filtered.length === 0) {
      frag.appendChild(el("p", "card-summary", "No matching plates or entries."));
    } else {
      selectedIdx = Math.max(0, Math.min(selectedIdx, filtered.length - 1));
      filtered.forEach((entry, idx) => {
        const btn = el("button", idx === selectedIdx ? "palette-item is-selected" : "palette-item");
        btn.type = "button";
        btn.appendChild(el("span", "palette-item-title", entry.title));
        btn.appendChild(el("span", "palette-item-meta", entry.meta));
        btn.addEventListener("click", () => entry.run());
        frag.appendChild(btn);
      });
    }
    resultsBox.replaceChildren(frag);
  }

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    filtered = q ? entries.filter((e) => e.keywords.includes(q) || e.title.toLowerCase().includes(q)) : entries;
    selectedIdx = 0;
    renderResults();
  });

  input.addEventListener("keydown", (event) => {
    if (filtered.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      selectedIdx = (selectedIdx + 1) % filtered.length;
      renderResults();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
      renderResults();
    } else if (event.key === "Enter") {
      event.preventDefault();
      filtered[selectedIdx]?.run();
    }
  });

  renderResults();
  dialogBody.replaceChildren(wrap, resultsBox);
  if (!detailDialog.open) detailDialog.showModal();
  input.focus();
}

function openDetailDialog(kind, slug) {
  if (!detailDialog || !dialogEyebrow || !dialogTitle || !dialogBody) return;
  detailDialog.dataset.mode = "detail";
  detailDialog.removeAttribute("data-closing");

  if (kind === "system") {
    const idx = FLAGSHIP_SYSTEMS.findIndex((item) => item.slug === slug);
    if (idx < 0) return;
    const system = FLAGSHIP_SYSTEMS[idx];
    dialogEyebrow.textContent = `PLATE ${ROMAN[idx]} · ${system.eyebrow} · ${system.version}`;
    dialogTitle.textContent = system.title;
    dialogBody.replaceChildren(buildSystemDialogContent(system));
  } else if (kind === "case") {
    const study = CASE_STUDIES.find((item) => item.slug === slug);
    if (!study) return;
    dialogEyebrow.textContent = `${study.code} · ${study.domain}`;
    dialogTitle.textContent = study.title;
    dialogBody.replaceChildren(buildCaseDialogContent(study));
  } else {
    return;
  }

  if (!detailDialog.open) detailDialog.showModal();
}

document.addEventListener("click", (event) => {
  const trigger = event.target instanceof Element ? event.target.closest("[data-dialog-kind][data-slug]") : null;
  if (!trigger) return;
  openDetailDialog(trigger.dataset.dialogKind ?? "", trigger.dataset.slug ?? "");
});

if (paletteTrigger) paletteTrigger.addEventListener("click", openCommandPalette);

document.addEventListener("keydown", (event) => {
  const mod = event.metaKey || event.ctrlKey;
  if (mod && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (detailDialog?.open && detailDialog.dataset.mode === "palette") {
      closeTopLayer(detailDialog);
    } else {
      openCommandPalette();
    }
  }
});

if (detailDialog) {
  detailDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeTopLayer(detailDialog);
  });

  detailDialog.addEventListener("close", () => {
    detailDialog.removeAttribute("data-closing");
    detailDialog.returnValue = "";
  });

  // Safari fallback for closedby="any"
  let backdropPointerDown = false;
  detailDialog.addEventListener("pointerdown", (event) => {
    if (event.target !== detailDialog) {
      backdropPointerDown = false;
      return;
    }
    const rect = detailDialog.getBoundingClientRect();
    backdropPointerDown =
      event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom;
  });

  detailDialog.addEventListener("click", (event) => {
    if (!backdropPointerDown || event.target !== detailDialog) {
      backdropPointerDown = false;
      return;
    }
    const rect = detailDialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom;
    backdropPointerDown = false;
    if (clickedOutside) closeTopLayer(detailDialog);
  });
}

// Initialize static view once
renderTelemetrySpecimen("gaze", "latency");
syncScopeComposer();
