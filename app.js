import {
  PROFILE,
  FLAGSHIP_PROJECTS,
  WRITING_ARTICLES,
  ENGAGEMENTS
} from "./data/portfolio.js";
import { UPSTREAM_PRS } from "./data/prs.js";
import {
  initThemeToggle,
  toggleThemeWithTransition,
  initSwipeNavigation,
  initNavRail,
  initSoundToggle,
  playFeltHarmonic,
  setFormattedText,
  runFilterViewTransition,
  scrollBehavior
} from "./ui-core.js";

const SVG_NS = "http://www.w3.org/2000/svg";

function svgNode(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  return node;
}

function svgIcon(kind, className = "btn-icon", size = 14) {
  const filled = kind === "github";
  const svg = svgNode("svg", {
    class: className,
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: filled ? "currentColor" : "none",
    stroke: filled ? "none" : "currentColor",
    "stroke-width": filled ? 0 : 1.8,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true"
  });

  if (kind === "grid" || kind === "project") {
    svg.append(
      svgNode("rect", { x: 3.5, y: 3.5, width: 7, height: 7, rx: 1.5 }),
      svgNode("rect", { x: 13.5, y: 3.5, width: 7, height: 7, rx: 1.5 }),
      svgNode("rect", { x: 3.5, y: 13.5, width: 7, height: 7, rx: 1.5 }),
      svgNode("rect", { x: 13.5, y: 13.5, width: 7, height: 7, rx: 1.5 })
    );
  } else if (kind === "trace" || kind === "study") {
    svg.append(
      svgNode("rect", { x: 3.5, y: 3.5, width: 17, height: 17, rx: 2.5 }),
      svgNode("polyline", { points: "6.5 14 10 10.5 13 13.5 17.5 8.5" })
    );
  } else if (kind === "copy") {
    svg.append(
      svgNode("rect", { x: 9, y: 9, width: 11, height: 11, rx: 2 }),
      svgNode("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
    );
  } else if (kind === "check") {
    svg.append(svgNode("polyline", { points: "5 12.5 10 17.5 19 7" }));
  } else if (kind === "download" || kind === "cv") {
    svg.append(
      svgNode("path", { d: "M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5Z" }),
      svgNode("path", { d: "M14 3.5v5h5" }),
      svgNode("path", { d: "M12 11.5v5" }),
      svgNode("path", { d: "m9.5 14.5 2.5 2.5 2.5-2.5" })
    );
  } else if (kind === "mail" || kind === "email") {
    svg.append(
      svgNode("rect", { x: 3, y: 5, width: 18, height: 14, rx: 2 }),
      svgNode("path", { d: "m3.5 7 8.5 6 8.5-6" })
    );
  } else if (kind === "theme") {
    svg.append(
      svgNode("path", { d: "M18 14.5A6.5 6.5 0 0 1 9.5 6a6.5 6.5 0 1 0 8.5 8.5Z" }),
      svgNode("circle", { cx: 17.5, cy: 6.5, r: 1, fill: "currentColor", stroke: "none" })
    );
  } else if (kind === "external") {
    svg.append(
      svgNode("path", { d: "M14 4h6v6" }),
      svgNode("path", { d: "M20 4 10 14" }),
      svgNode("path", { d: "M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" })
    );
  } else if (kind === "github") {
    svg.append(
      svgNode("path", {
        d: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
      })
    );
  } else if (kind === "pr") {
    svg.append(
      svgNode("circle", { cx: 6, cy: 6, r: 2.5 }),
      svgNode("circle", { cx: 18, cy: 18, r: 2.5 }),
      svgNode("circle", { cx: 6, cy: 18, r: 2.5 }),
      svgNode("path", { d: "M6 8.5v7" }),
      svgNode("path", { d: "M8.5 6H13a5 5 0 0 1 5 5v4.5" })
    );
  }
  return svg;
}

let dialogCleanupFns = [];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function formattedEl(tag, className, text) {
  const node = el(tag, className);
  if (text !== undefined) setFormattedText(node, text);
  return node;
}

function runDialogCleanups() {
  for (const fn of dialogCleanupFns) {
    try {
      fn();
    } catch {
      // Ignore cleanup errors on detached nodes
    }
  }
  dialogCleanupFns = [];
}

function animateNumber(node, from, to, decimals, unit, duration, registerCancel, finalText) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const format = (val) => `${val.toFixed(decimals)}${unit}`;
  const endLabel = finalText !== undefined ? finalText : format(to);
  if (reduced || !Number.isFinite(from) || !Number.isFinite(to) || from === to) {
    node.textContent = endLabel;
    return;
  }

  let rafId = 0;
  let cancelled = false;
  const start = performance.now();

  const cancel = () => {
    cancelled = true;
    if (rafId) cancelAnimationFrame(rafId);
  };
  if (registerCancel) registerCancel(cancel);

  const step = (now) => {
    if (cancelled) return;
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const value = from + (to - from) * eased;
    node.textContent = t >= 1 ? endLabel : format(value);
    if (t < 1) {
      rafId = requestAnimationFrame(step);
    }
  };

  node.textContent = format(from);
  rafId = requestAnimationFrame(step);
}

function resetFilterIfHidden(targetEl) {
  if (!targetEl || !targetEl.hidden) return;
  if (targetEl.closest("#work-grid")) {
    const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
    if (allBtn) {
      allBtn.click();
      return;
    }
  }
  targetEl.hidden = false;
}

function setInspectedCard(slug) {
  for (const card of document.querySelectorAll(".work-card")) {
    if (Boolean(slug) && card.id === slug) {
      card.setAttribute("data-inspected", "true");
    } else {
      card.removeAttribute("data-inspected");
    }
  }
}

function buildInteractiveDeltaCard(d) {
  const box = el("div", "delta-card");
  box.dataset.mode = "after";

  const head = el("div", "delta-head");
  head.appendChild(el("span", "delta-label", d.label));
  head.appendChild(el("span", "delta-note mono", d.note));
  box.appendChild(head);

  const stageTop = el("div", "delta-stage-top");
  const liveWrap = el("div", "delta-live-wrap");
  const liveNum = el("span", "delta-live-num mono", d.after);
  const modeTag = el("span", "delta-mode-tag mono", "After");
  liveWrap.appendChild(liveNum);
  liveWrap.appendChild(modeTag);

  const controls = el("div", "delta-controls");
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", `Compare before and after for ${d.label}`);

  const beforeBtn = el("button", "delta-mode-btn mono", "Before");
  beforeBtn.type = "button";
  beforeBtn.dataset.modeBtn = "before";
  beforeBtn.setAttribute("aria-pressed", "false");

  const afterBtn = el("button", "delta-mode-btn mono", "After");
  afterBtn.type = "button";
  afterBtn.dataset.modeBtn = "after";
  afterBtn.setAttribute("aria-pressed", "true");

  const replayBtn = el("button", "delta-replay-btn mono", "Replay ↻");
  replayBtn.type = "button";
  replayBtn.setAttribute("aria-label", `Replay animation for ${d.label}`);

  controls.appendChild(beforeBtn);
  controls.appendChild(afterBtn);
  controls.appendChild(replayBtn);

  stageTop.appendChild(liveWrap);
  stageTop.appendChild(controls);
  box.appendChild(stageTop);

  const track = el("div", "delta-stage-track");
  const fill = el("div", "delta-stage-fill");
  const afterScale = Math.max(0.04, d.afterPct / 100);
  const beforeScale = Math.max(0.04, d.beforePct / 100);
  fill.style.setProperty("--scale", afterScale.toFixed(3));
  track.appendChild(fill);
  box.appendChild(track);

  const refLine = el("div", "delta-ref-line mono");
  refLine.appendChild(el("span", "", `Before: ${d.before}`));
  refLine.appendChild(el("span", "", `After: ${d.after}`));
  box.appendChild(refLine);

  const explain = el("p", "delta-explain", d.afterExplain || d.note || "");
  box.appendChild(explain);

  let currentMode = "after";
  let cancelAnim = null;
  let replayTimer = 0;

  const stopPending = () => {
    if (cancelAnim) {
      cancelAnim();
      cancelAnim = null;
    }
    if (replayTimer) {
      clearTimeout(replayTimer);
      replayTimer = 0;
    }
  };
  dialogCleanupFns.push(stopPending);

  const applyMode = (mode, animateFromOther = true) => {
    stopPending();
    const prevMode = currentMode;
    currentMode = mode;
    box.dataset.mode = mode;

    beforeBtn.setAttribute("aria-pressed", mode === "before" ? "true" : "false");
    afterBtn.setAttribute("aria-pressed", mode === "after" ? "true" : "false");
    modeTag.textContent = mode === "before" ? "Before" : "After";
    fill.style.setProperty("--scale", (mode === "before" ? beforeScale : afterScale).toFixed(3));
    explain.textContent = mode === "before" ? (d.beforeExplain || d.note || "") : (d.afterExplain || d.note || "");

    const hasNumeric = Number.isFinite(d.beforeNum) && Number.isFinite(d.afterNum);
    if (hasNumeric && animateFromOther) {
      const fromVal = prevMode === "before" ? d.beforeNum : d.afterNum;
      const toVal = mode === "before" ? d.beforeNum : d.afterNum;
      animateNumber(
        liveNum,
        fromVal,
        toVal,
        d.decimals ?? 0,
        d.unit || "",
        460,
        (c) => {
          cancelAnim = c;
        },
        mode === "before" ? d.before : d.after
      );
    } else {
      liveNum.textContent = mode === "before" ? d.before : d.after;
    }
  };

  const triggerReplay = (delayBeforeAfter = 140) => {
    applyMode("before", false);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      applyMode("after", false);
      return;
    }
    replayTimer = setTimeout(() => {
      replayTimer = 0;
      applyMode("after", true);
    }, delayBeforeAfter);
  };

  beforeBtn.addEventListener("click", () => applyMode("before", true));
  afterBtn.addEventListener("click", () => applyMode("after", true));
  replayBtn.addEventListener("click", () => triggerReplay(180));

  return { node: box, triggerReplay };
}

function buildInteractivePipeline(steps, headingText = "System Pipeline") {
  const frag = document.createDocumentFragment();
  const normalized = steps.map((s) =>
    typeof s === "string" ? { label: s, detail: "" } : s
  );

  const headRow = el("div", "pipeline-head-row");
  headRow.appendChild(el("h2", "drawer-h2", headingText));

  const playBtn = el("button", "pipeline-play-btn mono", "Trace flow ▶");
  playBtn.type = "button";
  playBtn.setAttribute("aria-pressed", "false");
  headRow.appendChild(playBtn);
  frag.appendChild(headRow);

  const pipe = el("div", "pipeline-row mono");
  pipe.setAttribute("role", "group");
  pipe.setAttribute("aria-label", headingText);

  const buttons = [];
  normalized.forEach((step, idx) => {
    const chip = el("button", "pipeline-chip", step.label);
    chip.type = "button";
    chip.style.setProperty("--i", String(idx));
    chip.setAttribute("aria-pressed", idx === 0 ? "true" : "false");
    pipe.appendChild(chip);
    buttons.push(chip);
    if (idx < normalized.length - 1) {
      pipe.appendChild(el("span", "pipeline-arrow", "→"));
    }
  });
  frag.appendChild(pipe);

  const inspector = el("div", "pipeline-inspector");
  inspector.setAttribute("aria-live", "polite");
  const kicker = el("span", "pipeline-inspector-kicker mono");
  const detailText = el("p", "pipeline-inspector-text");
  inspector.appendChild(kicker);
  inspector.appendChild(detailText);
  frag.appendChild(inspector);

  let traceTimer = 0;
  let activeIdx = 0;

  const stopTrace = () => {
    if (traceTimer) {
      clearInterval(traceTimer);
      traceTimer = 0;
    }
    playBtn.setAttribute("aria-pressed", "false");
    playBtn.textContent = "Trace flow ▶";
  };
  dialogCleanupFns.push(stopTrace);

  const selectStage = (idx, animate = true) => {
    activeIdx = idx;
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", i === idx ? "true" : "false"));
    const item = normalized[idx];
    kicker.textContent = `Stage ${idx + 1} / ${normalized.length} · ${item.label}`;
    setFormattedText(detailText, item.detail || "Click any stage to inspect its role.");
    if (animate) {
      inspector.classList.remove("is-updating");
      void inspector.offsetWidth;
      inspector.classList.add("is-updating");
    }
  };

  buttons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      stopTrace();
      selectStage(idx, true);
    });
  });

  playBtn.addEventListener("click", () => {
    if (traceTimer) {
      stopTrace();
      return;
    }
    playBtn.setAttribute("aria-pressed", "true");
    playBtn.textContent = "Stop ■";
    let step = activeIdx >= normalized.length - 1 ? 0 : activeIdx;
    selectStage(step, true);
    traceTimer = setInterval(() => {
      step += 1;
      if (step >= normalized.length) {
        stopTrace();
        return;
      }
      selectStage(step, true);
    }, 1350);
  });

  selectStage(0, false);
  return frag;
}

const UPSTREAM_GROUPS = {
  gaze: {
    title: "GunduLabs/gaze",
    eyebrow: "7 Merged Upstream Code PRs · Rust",
    summary:
      "Seven merged performance and toolchain PRs turning Linux IR face unlock profiling into direct V4L2 GREY mmap capture, shared bounded ONNX thread pools, parallel D-Bus probes, and wake pre-warming.",
    prIds: ["gaze-1099", "gaze-1100", "gaze-1101", "gaze-1102", "gaze-1119", "gaze-1317", "gaze-1318"],
    relatedProjectSlug: "gaze-turbo"
  },
  "db-ai-net": {
    title: "Databases, AI Inference & Networking",
    eyebrow: "7 Active Open Engineering PRs · C & Rust",
    summary:
      "Active upstream fixes across Valkey (C replication/AOF & cluster ACL boundaries), Turso (SQL VM & PostgreSQL catalog), HuggingFace Candle (x86 TileQ5K SIMD matmul), and Reqwest (HTTP/3 0-RTT).",
    prIds: ["valkey-6117", "valkey-6118", "valkey-6119", "turso-14110", "turso-14316", "candle-4300", "reqwest-3164"]
  },
  "rust-gnome": {
    title: "Rust Systems & GNOME",
    eyebrow: "4 Active Open Engineering PRs · Rust & GJS",
    summary:
      "Active upstream fixes across Proofline CLI (Clerk refresh CAS/flock race), Wasmer EdgeJS (WASIX numeric fs flags), uutils/coreutils (concurrent rm -rf ENOENT safety), and Ubuntu Dash-to-Dock (Overview window-picker scroll).",
    prIds: ["proofline-230", "edgejs-201", "coreutils-17553", "dash-to-dock-2818"]
  }
};

function sumDiffStats(prs) {
  let added = 0;
  let removed = 0;
  for (const pr of prs) {
    const m = /\+(\d+)\s*\/\s*-(\d+)/.exec(pr.diffStat || "");
    if (m) {
      added += Number(m[1]);
      removed += Number(m[2]);
    }
  }
  return `+${added} / -${removed}`;
}

function openUpstreamGroupDialog(groupId) {
  const group = UPSTREAM_GROUPS[groupId];
  const dialog = document.getElementById("detail-dialog");
  const title = document.getElementById("dialog-title");
  const eyebrow = document.getElementById("dialog-eyebrow");
  const body = document.getElementById("dialog-body");
  if (!group || !dialog || !title || !eyebrow || !body) return;

  const prs = group.prIds
    .map((id) => UPSTREAM_PRS.find((item) => item.id === id))
    .filter(Boolean);
  if (!prs.length) return;

  runDialogCleanups();
  eyebrow.textContent = group.eyebrow;
  title.textContent = group.title;

  const frag = document.createDocumentFragment();
  frag.appendChild(el("p", "drawer-summary", group.summary));

  const metricGrid = el("div", "dialog-metrics");
  const totalFiles = prs.reduce((acc, p) => acc + (p.changedFiles || 0), 0);
  const stats = [
    { value: `${prs.length}`, label: "Pull Requests" },
    { value: `${totalFiles}`, label: "Files Touched" },
    { value: sumDiffStats(prs), label: "Combined Diff" }
  ];
  for (const s of stats) {
    const cell = el("div", "dialog-metric");
    cell.appendChild(el("span", "hero-metric-val mono", s.value));
    cell.appendChild(el("span", "hero-metric-lbl", s.label));
    metricGrid.appendChild(cell);
  }
  frag.appendChild(metricGrid);

  if (group.relatedProjectSlug) {
    const proj = FLAGSHIP_PROJECTS.find((p) => p.slug === group.relatedProjectSlug);
    if (proj?.fieldNoteUrl) {
      const banner = el("a", "drawer-note-banner");
      banner.href = proj.fieldNoteUrl;
      const left = el("div", "");
      left.appendChild(el("span", "drawer-note-kicker mono", `Related Case Study · ${proj.fieldNoteReadTime || "5 min"}`));
      left.appendChild(el("strong", "drawer-note-title", proj.fieldNoteTitle || proj.title));
      banner.appendChild(left);
      const arrow = el("span", "drawer-note-arrow mono");
      arrow.appendChild(svgIcon("trace", "btn-icon btn-icon--trace", 13));
      arrow.appendChild(document.createTextNode(" Read →"));
      banner.appendChild(arrow);
      frag.appendChild(banner);
    }
  }

  frag.appendChild(el("h2", "drawer-h2", "Select a Pull Request"));
  const list = el("div", "group-pr-list");
  for (const pr of prs) {
    const card = el("button", "group-pr-card");
    card.type = "button";

    const top = el("div", "group-pr-top");
    const leftTop = el("div", "group-pr-id-wrap");
    leftTop.appendChild(el("span", "group-pr-id mono", pr.shortLabel));
    leftTop.appendChild(el("span", pr.category === "merged" ? "badge mono pr-badge--merged" : "badge mono", pr.statusBadge));
    top.appendChild(leftTop);
    top.appendChild(el("span", "group-pr-diff mono", pr.diffStat));
    card.appendChild(top);

    card.appendChild(el("strong", "group-pr-title", pr.title));
    card.appendChild(formattedEl("p", "group-pr-brief", pr.brief));
    card.appendChild(el("span", "group-pr-cue mono", "Open Brief & Mechanism Trace →"));

    card.addEventListener("click", () => {
      openPrDialog(pr.id, { backGroupId: groupId });
    });
    list.appendChild(card);
  }
  frag.appendChild(list);

  const wasOpen = dialog.open;
  body.replaceChildren(frag);
  dialog.removeAttribute("data-closing");
  if (wasOpen) {
    document.getElementById("dialog-close-btn")?.focus();
  } else {
    dialog.showModal();
  }
  body.scrollTop = 0;
}

function openPrDialog(prId, { backGroupId } = {}) {
  const pr = UPSTREAM_PRS.find((item) => item.id === prId);
  const dialog = document.getElementById("detail-dialog");
  const title = document.getElementById("dialog-title");
  const eyebrow = document.getElementById("dialog-eyebrow");
  const body = document.getElementById("dialog-body");
  if (!pr || !dialog || !title || !eyebrow || !body) return;

  runDialogCleanups();
  eyebrow.textContent = `${pr.repo} · #${pr.num} · ${pr.language}`;
  title.textContent = pr.title;

  const frag = document.createDocumentFragment();

  const backGroup = backGroupId ? UPSTREAM_GROUPS[backGroupId] : null;
  if (backGroup) {
    const backBtn = el("button", "drawer-back-btn mono", `← Back to ${backGroup.title} (${backGroup.prIds.length} PRs)`);
    backBtn.type = "button";
    backBtn.addEventListener("click", () => openUpstreamGroupDialog(backGroupId));
    frag.appendChild(backBtn);
  }

  const deepUrl = `/prs/?id=${encodeURIComponent(pr.id)}&mode=deep`;
  const banner = el("a", "drawer-note-banner");
  banner.href = deepUrl;
  const left = el("div", "");
  left.appendChild(el("span", "drawer-note-kicker mono", "Mode 1 · Brief Overview"));
  left.appendChild(el("strong", "drawer-note-title", "Continue to Full Technical Breakdown"));
  banner.appendChild(left);
  const arrow = el("span", "drawer-note-arrow mono");
  arrow.appendChild(svgIcon("trace", "btn-icon btn-icon--trace", 13));
  arrow.appendChild(document.createTextNode(" Deep Dive →"));
  banner.appendChild(arrow);
  frag.appendChild(banner);

  const strip = el("div", "pr-status-strip mono");
  strip.appendChild(el("span", pr.category === "merged" ? "badge pr-badge--merged" : "badge", pr.statusBadge));
  strip.appendChild(el("span", "pr-strip-item", pr.diffStat));
  strip.appendChild(el("span", "pr-strip-item", `${pr.changedFiles} ${pr.changedFiles === 1 ? "file" : "files"}`));
  strip.appendChild(el("span", "pr-strip-item", pr.subsystem));
  frag.appendChild(strip);

  frag.appendChild(formattedEl("p", "drawer-summary", pr.brief));

  const callout = el("div", "article-callout pr-dialog-callout");
  callout.appendChild(formattedEl("p", "", pr.problem));
  frag.appendChild(callout);

  if (Array.isArray(pr.flow) && pr.flow.length) {
    frag.appendChild(buildInteractivePipeline(pr.flow, "Mechanism Trace"));
  }

  frag.appendChild(el("h2", "drawer-h2", `Touched Files (${pr.changedFiles})`));
  const filesList = el("div", "pr-files-list");
  for (const f of pr.files) {
    filesList.appendChild(el("code", "pr-file-chip mono", f));
  }
  frag.appendChild(filesList);

  const linksRow = el("div", "cta-row drawer-links pr-dialog-ctas");
  const deepBtn = el("a", "btn-primary");
  deepBtn.href = deepUrl;
  deepBtn.appendChild(svgIcon("trace", "btn-icon btn-icon--trace", 14));
  deepBtn.appendChild(el("span", "", "Full Technical Breakdown →"));
  linksRow.appendChild(deepBtn);

  const ghBtn = el("a", "btn-secondary");
  ghBtn.href = pr.url;
  ghBtn.target = "_blank";
  ghBtn.rel = "noopener";
  ghBtn.appendChild(svgIcon("github", "btn-icon btn-icon--github", 14));
  ghBtn.appendChild(el("span", "", "Inspect Diff on GitHub"));
  linksRow.appendChild(ghBtn);
  frag.appendChild(linksRow);

  const wasOpen = dialog.open;
  body.replaceChildren(frag);
  dialog.removeAttribute("data-closing");
  if (wasOpen) {
    document.getElementById("dialog-close-btn")?.focus();
  } else {
    dialog.showModal();
  }
  body.scrollTop = 0;
}

function initUpstreamPrBriefs() {
  for (const chip of document.querySelectorAll(".pr-chip[data-pr-id]")) {
    chip.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      const id = chip.dataset.prId;
      if (!id) return;
      event.preventDefault();
      openPrDialog(id);
    });
  }

  for (const trigger of document.querySelectorAll(".ledger-row-trigger[data-upstream-group]")) {
    trigger.addEventListener("click", () => {
      const groupId = trigger.dataset.upstreamGroup;
      if (groupId) openUpstreamGroupDialog(groupId);
    });
  }

  for (const trigger of document.querySelectorAll(".ledger-row-trigger[data-pr-id]")) {
    trigger.addEventListener("click", () => {
      const prId = trigger.dataset.prId;
      if (prId) openPrDialog(prId);
    });
  }
}

function openEngagementDialog(slug) {
  const eng = ENGAGEMENTS.find((item) => item.slug === slug);
  const dialog = document.getElementById("detail-dialog");
  const title = document.getElementById("dialog-title");
  const eyebrow = document.getElementById("dialog-eyebrow");
  const body = document.getElementById("dialog-body");
  if (!eng || !dialog || !title || !eyebrow || !body) return;

  runDialogCleanups();
  eyebrow.textContent = `Bounded Engagement · ${eng.window}`;
  title.textContent = eng.title;

  const frag = document.createDocumentFragment();
  frag.appendChild(el("p", "drawer-summary", eng.detail));

  if (Array.isArray(eng.deliverables) && eng.deliverables.length) {
    frag.appendChild(el("h2", "drawer-h2", "Phase-1 Deliverables"));
    const ul = el("ul", "dialog-list");
    for (const item of eng.deliverables) {
      ul.appendChild(el("li", "", item));
    }
    frag.appendChild(ul);
  }

  if (Array.isArray(eng.proofProjects) && eng.proofProjects.length) {
    frag.appendChild(el("h2", "drawer-h2", "Verified Proof & Related Systems"));
    const proofRow = el("div", "eng-proof-row");
    for (const p of eng.proofProjects) {
      const btn = el("button", "pill-btn eng-proof-chip");
      btn.type = "button";
      btn.appendChild(svgIcon(p.prId ? "pr" : "grid", "btn-icon", 13));
      btn.appendChild(el("span", "", p.label));
      btn.appendChild(el("span", "mono eng-proof-arrow", "↗"));
      btn.addEventListener("click", () => {
        if (p.prId) {
          openPrDialog(p.prId);
        } else if (p.projectSlug) {
          openProjectDialog(p.projectSlug);
        }
      });
      proofRow.appendChild(btn);
    }
    frag.appendChild(proofRow);
  }

  const linksRow = el("div", "cta-row drawer-links pr-dialog-ctas");
  const mailBtn = el("a", "btn-primary");
  mailBtn.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(eng.mailSubject || eng.title)}`;
  mailBtn.appendChild(svgIcon("mail", "btn-icon btn-icon--mail", 14));
  mailBtn.appendChild(el("span", "", "Inquire About This Sprint"));
  linksRow.appendChild(mailBtn);

  const copyBtn = el("button", "btn-secondary");
  copyBtn.type = "button";
  const setCopyState = (mode) => {
    if (mode === "copied") {
      copyBtn.replaceChildren(svgIcon("check", "btn-icon", 14), el("span", "", "Email Copied"));
    } else {
      copyBtn.replaceChildren(svgIcon("copy", "btn-icon", 14), el("span", "", "Copy Email"));
    }
  };
  setCopyState("idle");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      playFeltHarmonic("copy");
      setCopyState("copied");
      setTimeout(() => setCopyState("idle"), 1600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  });
  linksRow.appendChild(copyBtn);

  const upworkBtn = el("a", "btn-secondary");
  upworkBtn.href = "https://www.upwork.com/freelancers/~012b3a81e8673146b8";
  upworkBtn.target = "_blank";
  upworkBtn.rel = "noopener";
  upworkBtn.appendChild(svgIcon("external", "btn-icon btn-icon--external", 14));
  upworkBtn.appendChild(el("span", "", "Upwork"));
  linksRow.appendChild(upworkBtn);

  frag.appendChild(linksRow);

  const wasOpen = dialog.open;
  body.replaceChildren(frag);
  dialog.removeAttribute("data-closing");
  if (wasOpen) {
    document.getElementById("dialog-close-btn")?.focus();
  } else {
    dialog.showModal();
  }
  body.scrollTop = 0;
}

function initEngagementCards() {
  for (const trigger of document.querySelectorAll(".card-trigger[data-engagement]")) {
    trigger.addEventListener("click", () => {
      const slug = trigger.dataset.engagement;
      if (slug) openEngagementDialog(slug);
    });
  }
}

function initHeroDeck() {
  const deck = document.querySelector(".hero-deck");
  if (!deck) return;
  const tabList = deck.querySelector(".deck-tabs");
  const tabs = Array.from(deck.querySelectorAll(".deck-tab[data-deck-tab]"));
  const panels = Array.from(deck.querySelectorAll(".deck-panel[data-deck-panel]"));
  const indexEl = document.getElementById("deck-index");

  const positionGlider = (target) => {
    if (!tabList || !target) return;
    const listRect = tabList.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const cs = getComputedStyle(tabList);
    const bl = parseFloat(cs.borderLeftWidth) || 0;
    const bt = parseFloat(cs.borderTopWidth) || 0;
    tabList.style.setProperty("--tx", `${(targetRect.left - listRect.left - bl).toFixed(2)}px`);
    tabList.style.setProperty("--ty", `${(targetRect.top - listRect.top - bt).toFixed(2)}px`);
    tabList.style.setProperty("--tw", `${targetRect.width.toFixed(2)}px`);
    tabList.style.setProperty("--th", `${targetRect.height.toFixed(2)}px`);
    tabList.classList.add("has-glider");
  };

  let activeTab = tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
  let resizeRaf = 0;

  const activateTab = (nextTab, focusTab = false) => {
    const key = nextTab.dataset.deckTab;
    const idx = tabs.indexOf(nextTab);
    activeTab = nextTab;
    tabs.forEach((tab) => {
      const selected = tab === nextTab;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.setAttribute("tabindex", selected ? "0" : "-1");
    });
    panels.forEach((panel, pIdx) => {
      const isHidden = panel.dataset.deckPanel !== key;
      panel.dataset.deckPos = pIdx < idx ? "before" : pIdx > idx ? "after" : "active";
      panel.hidden = isHidden;
      panel.inert = isHidden;
      panel.setAttribute("aria-hidden", isHidden ? "true" : "false");
    });
    if (indexEl && idx >= 0) {
      indexEl.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(tabs.length).padStart(2, "0")}`;
    }
    positionGlider(nextTab);
    if (focusTab) nextTab.focus();
  };

  requestAnimationFrame(() => positionGlider(activeTab));
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => positionGlider(activeTab));
  }
  const scheduleGlider = () => {
    if (resizeRaf) cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      positionGlider(activeTab);
    });
  };
  window.addEventListener("resize", scheduleGlider, { passive: true });
  window.visualViewport?.addEventListener("resize", scheduleGlider, { passive: true });

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      if (tab.getAttribute("aria-selected") === "true") return;
      activateTab(tab, false);
    });
    tab.addEventListener("keydown", (event) => {
      let targetIdx = -1;
      if (event.key === "ArrowRight") targetIdx = (idx + 1) % tabs.length;
      else if (event.key === "ArrowLeft") targetIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") targetIdx = 0;
      else if (event.key === "End") targetIdx = tabs.length - 1;
      if (targetIdx >= 0) {
        event.preventDefault();
        activateTab(tabs[targetIdx], true);
      }
    });
  });

  for (const row of deck.querySelectorAll("[data-deck-project]")) {
    row.addEventListener("click", () => {
      const slug = row.dataset.deckProject;
      const card = slug ? document.getElementById(slug) : null;
      if (card) resetFilterIfHidden(card);
      if (slug) openProjectDialog(slug);
    });
  }

  for (const row of deck.querySelectorAll("[data-deck-pr]")) {
    row.addEventListener("click", () => {
      const prId = row.dataset.deckPr;
      if (prId) openPrDialog(prId);
    });
  }

  for (const btn of deck.querySelectorAll("[data-deck-filter]")) {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.deckFilter;
      if (cat) {
        document.querySelector(`.filter-btn[data-filter="${cat}"]`)?.click();
        document.getElementById("work")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
      }
    });
  }
}

function openProjectDialog(slug) {
  const proj = FLAGSHIP_PROJECTS.find((p) => p.slug === slug);
  const dialog = document.getElementById("detail-dialog");
  const title = document.getElementById("dialog-title");
  const eyebrow = document.getElementById("dialog-eyebrow");
  const body = document.getElementById("dialog-body");
  if (!proj || !dialog || !title || !eyebrow || !body) return;

  runDialogCleanups();
  setInspectedCard(slug);

  eyebrow.textContent = `${proj.eyebrow} · ${proj.version}`;
  title.textContent = proj.title;

  const frag = document.createDocumentFragment();

  if (proj.fieldNoteUrl) {
    const banner = el("a", "drawer-note-banner");
    banner.href = proj.fieldNoteUrl;
    const left = el("div", "");
    left.appendChild(el("span", "drawer-note-kicker mono", `Case Study · ${proj.fieldNoteReadTime || "Deep Dive"}`));
    left.appendChild(el("strong", "drawer-note-title", proj.fieldNoteTitle || proj.title));
    banner.appendChild(left);
    const arrow = el("span", "drawer-note-arrow mono");
    arrow.appendChild(svgIcon("trace", "btn-icon btn-icon--trace", 13));
    arrow.appendChild(document.createTextNode(" Read →"));
    banner.appendChild(arrow);
    frag.appendChild(banner);
  }

  frag.appendChild(el("p", "drawer-summary", proj.summary));

  const deltaReplays = [];
  if (Array.isArray(proj.deltas) && proj.deltas.length) {
    frag.appendChild(el("h2", "drawer-h2", "Measured Before → After"));
    const deltaWrap = el("div", "drawer-deltas");
    for (const d of proj.deltas) {
      const built = buildInteractiveDeltaCard(d);
      deltaWrap.appendChild(built.node);
      deltaReplays.push(built.triggerReplay);
    }
    frag.appendChild(deltaWrap);
  }

  if (Array.isArray(proj.pipeline) && proj.pipeline.length) {
    frag.appendChild(buildInteractivePipeline(proj.pipeline));
  }

  const metricGrid = el("div", "dialog-metrics");
  for (const m of proj.metrics) {
    const cell = el("div", "dialog-metric");
    cell.appendChild(el("span", "hero-metric-val mono", m.value));
    cell.appendChild(el("span", "hero-metric-lbl", m.label));
    metricGrid.appendChild(cell);
  }
  frag.appendChild(metricGrid);

  frag.appendChild(
    el("h2", "drawer-h2", proj.isPrivate ? "Technical Notes (Private Repository)" : "Measured Engineering Highlights")
  );
  const ul = el("ul", "dialog-list");
  for (const h of proj.highlights) {
    ul.appendChild(el("li", "", h));
  }
  frag.appendChild(ul);

  frag.appendChild(el("h2", "drawer-h2", "Architecture"));
  frag.appendChild(el("p", "", proj.architecture));

  if (proj.tryCmd) {
    frag.appendChild(el("h2", "drawer-h2", proj.tryLabel || "Install / Run Locally"));
    const cmdBox = el("div", "try-cmd-box");
    const code = el("code", "mono", proj.tryCmd);
    const copyBtn = el("button", "pill-btn try-copy-btn");
    copyBtn.type = "button";
    const setCopyState = (mode) => {
      if (mode === "copied") {
        copyBtn.replaceChildren(svgIcon("check", "btn-icon", 13), el("span", "", "Copied"));
      } else if (mode === "select") {
        copyBtn.replaceChildren(svgIcon("copy", "btn-icon", 13), el("span", "", "Select"));
      } else {
        copyBtn.replaceChildren(svgIcon("copy", "btn-icon", 13), el("span", "", "Copy"));
      }
    };
    setCopyState("idle");
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(proj.tryCmd);
        playFeltHarmonic("copy");
        setCopyState("copied");
        setTimeout(() => setCopyState("idle"), 1600);
      } catch {
        setCopyState("select");
      }
    });
    cmdBox.appendChild(code);
    cmdBox.appendChild(copyBtn);
    frag.appendChild(cmdBox);
    if (proj.tryNote) {
      frag.appendChild(el("p", "try-cmd-note", proj.tryNote));
    }
  }

  frag.appendChild(el("h2", "drawer-h2", "Stack & Links"));
  frag.appendChild(el("p", "mono drawer-stack", proj.stack.join(" · ")));

  const linksRow = el("div", "cta-row drawer-links");
  for (const lk of proj.links) {
    const a = el("a", "btn-secondary");
    a.href = lk.url;
    const iconKind = lk.url.startsWith("mailto:")
      ? "mail"
      : lk.url.includes("github.com")
        ? "github"
        : "external";
    a.appendChild(svgIcon(iconKind, `btn-icon btn-icon--${iconKind}`, 14));
    a.appendChild(el("span", "", lk.label));
    if (lk.url.startsWith("https://")) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    linksRow.appendChild(a);
  }
  frag.appendChild(linksRow);

  const wasOpen = dialog.open;
  body.replaceChildren(frag);
  dialog.removeAttribute("data-closing");
  if (wasOpen) {
    document.getElementById("dialog-close-btn")?.focus();
  } else {
    dialog.showModal();
  }
  body.scrollTop = 0;

  // Run one smooth Before -> After sweep right after the drawer enters
  if (deltaReplays.length) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      const openSweep = setTimeout(() => {
        deltaReplays.forEach((fn, i) => fn(160 + i * 110));
      }, 120);
      dialogCleanupFns.push(() => clearTimeout(openSweep));
    }
  }
}

function closePopover(pop) {
  if (!pop) return;
  if (typeof pop.hidePopover === "function") {
    try {
      if (pop.matches(":popover-open")) pop.hidePopover();
    } catch {
      pop.classList.remove(":popover-open");
    }
  } else {
    pop.classList.remove(":popover-open");
  }
}

function togglePopover(pop) {
  if (!pop) return;
  if (typeof pop.togglePopover === "function") {
    pop.togglePopover();
  } else {
    pop.classList.toggle(":popover-open");
  }
}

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

async function closeTopLayer(dialog) {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 400))
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  dialog.close();
}

function initFilters() {
  const buttons = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));
  const cards = Array.from(document.querySelectorAll("#work-grid .work-card[data-cats]"));

  const moveThumb = (activeBtn) => {
    for (const b of buttons) {
      const existing = b.querySelector(".filter-thumb");
      if (existing) existing.remove();
      b.setAttribute("aria-pressed", b === activeBtn ? "true" : "false");
    }
    const thumb = el("span", "filter-thumb");
    thumb.setAttribute("aria-hidden", "true");
    activeBtn.prepend(thumb);
  };

  const initialActive = buttons.find((b) => b.getAttribute("aria-pressed") === "true") || buttons[0];
  if (initialActive) moveThumb(initialActive);

  for (const btn of buttons) {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter || "all";
      runFilterViewTransition(() => {
        moveThumb(btn);
        for (const card of cards) {
          const cats = (card.dataset.cats || "").split(/\s+/);
          card.hidden = target !== "all" && !cats.includes(target);
        }
      });
    });
  }
}

function initUpstreamFilters() {
  const buttons = Array.from(document.querySelectorAll(".upstream-filter-btn[data-upstream-filter]"));
  const rows = Array.from(document.querySelectorAll("#upstream .ledger-row[data-upstream-cat]"));
  if (!buttons.length || !rows.length) return;

  const moveThumb = (activeBtn) => {
    for (const b of buttons) {
      const existing = b.querySelector(".upstream-filter-thumb");
      if (existing) existing.remove();
      b.setAttribute("aria-pressed", b === activeBtn ? "true" : "false");
    }
    const thumb = el("span", "upstream-filter-thumb");
    thumb.setAttribute("aria-hidden", "true");
    activeBtn.prepend(thumb);
  };

  const initialActive = buttons.find((b) => b.getAttribute("aria-pressed") === "true") || buttons[0];
  if (initialActive) moveThumb(initialActive);

  for (const btn of buttons) {
    btn.addEventListener("click", () => {
      const target = btn.dataset.upstreamFilter || "all";
      runFilterViewTransition(() => {
        moveThumb(btn);
        for (const row of rows) {
          const cat = row.dataset.upstreamCat || "";
          row.hidden = target !== "all" && cat !== target;
        }
      });
    });
  }
}

function initHeroMetrics() {
  for (const btn of document.querySelectorAll(".hero-metric[data-metric-action]")) {
    btn.addEventListener("click", () => {
      const action = btn.dataset.metricAction;
      if (action === "upstream-merged") {
        document.querySelector('.upstream-filter-btn[data-upstream-filter="merged"]')?.click();
        document.getElementById("upstream")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
      } else if (action === "upstream-open") {
        document.querySelector('.upstream-filter-btn[data-upstream-filter="open"]')?.click();
        document.getElementById("upstream")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
      } else if (action === "inspect-asusius") {
        const card = document.getElementById("asusius");
        resetFilterIfHidden(card);
        card?.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
        openProjectDialog("asusius");
      } else if (action === "filter-commercial") {
        document.querySelector('.filter-btn[data-filter="commercial"]')?.click();
        document.getElementById("work")?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
      }
    });
  }
}

function initTelemetryCounterAnim() {
  const strip = document.querySelector(".telemetry-strip");
  const targets = Array.from(document.querySelectorAll(".telemetry-after[data-count-to]"));
  if (!strip || !targets.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || typeof IntersectionObserver !== "function") return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      observer.disconnect();
      for (const node of targets) {
        const from = Number(node.dataset.countFrom);
        const to = Number(node.dataset.countTo);
        const decimals = Number(node.dataset.countDecimals || 0);
        const suffix = node.dataset.countSuffix || "";
        animateNumber(node, from, to, decimals, suffix, 620);
      }
    },
    { threshold: 0.25 }
  );

  observer.observe(strip);
}

function initHashReveal() {
  for (const link of document.querySelectorAll('a[href^="#"]')) {
    link.addEventListener("click", () => {
      const id = link.getAttribute("href")?.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (target) resetFilterIfHidden(target);
    });
  }
  window.addEventListener("hashchange", () => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (target) resetFilterIfHidden(target);
  });
}

function initDialog() {
  const dialog = document.getElementById("detail-dialog");
  const closeBtn = document.getElementById("dialog-close-btn");
  if (!dialog) return;

  dialog.addEventListener("close", runDialogCleanups);

  for (const trigger of document.querySelectorAll(".card-trigger[data-slug]")) {
    trigger.addEventListener("click", () => {
      const slug = trigger.dataset.slug;
      if (slug) openProjectDialog(slug);
    });
  }

  closeBtn?.addEventListener("click", () => closeTopLayer(dialog));

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeTopLayer(dialog);
  });

  // Fallback light-dismiss for engines without HTMLDialogElement.prototype.closedBy
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) closeTopLayer(dialog);
    });
  }
}

function initCursorSheen() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) {
    return;
  }
  const surfaces = document.querySelectorAll(".work-card, .ledger-card, .telemetry-card, .hero-deck");
  for (const node of surfaces) {
    let raf = 0;
    let lastEvent = null;
    node.addEventListener("pointermove", (e) => {
      if (
        document.documentElement.classList.contains("is-pinch-zoomed") ||
        (window.visualViewport && window.visualViewport.scale > 1.02)
      ) {
        return;
      }
      lastEvent = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!lastEvent) return;
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--mx", `${lastEvent.clientX - rect.left}px`);
        node.style.setProperty("--my", `${lastEvent.clientY - rect.top}px`);
      });
    });
  }
}

function initTelemetryNotes() {
  const triggers = Array.from(document.querySelectorAll(".telemetry-card[data-telemetry-target]"));
  const pairs = triggers
    .map((btn) => {
      const id = btn.dataset.telemetryTarget;
      const note = id ? document.getElementById(id) : null;
      return note ? { btn, note, slot: btn.closest(".telemetry-slot") || btn.parentElement } : null;
    })
    .filter(Boolean);
  if (!pairs.length) return;

  const setOpen = (activePair, open) => {
    for (const pair of pairs) {
      const isOpen = open && pair === activePair;
      pair.btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      pair.note.hidden = !isOpen;
    }
  };

  for (const pair of pairs) {
    pair.btn.addEventListener("click", () => {
      const currentlyOpen = pair.btn.getAttribute("aria-expanded") === "true";
      setOpen(pair, !currentlyOpen);
    });
  }

  document.addEventListener("click", (event) => {
    const openPair = pairs.find((p) => p.btn.getAttribute("aria-expanded") === "true");
    if (!openPair) return;
    if (event.target instanceof Node && openPair.slot?.contains(event.target)) return;
    setOpen(openPair, false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openPair = pairs.find((p) => p.btn.getAttribute("aria-expanded") === "true");
    if (!openPair) return;
    const focusInside = openPair.note.contains(document.activeElement);
    setOpen(openPair, false);
    if (focusInside) openPair.btn.focus();
  });

  for (const jump of document.querySelectorAll(".telemetry-jump[data-jump-project]")) {
    jump.addEventListener("click", () => {
      const noteId = jump.dataset.closeNote;
      const owner = noteId ? pairs.find((p) => p.note.id === noteId) : null;
      if (owner) setOpen(owner, false);
      const slug = jump.dataset.jumpProject;
      const card = slug ? document.getElementById(slug) : null;
      if (!card) return;
      resetFilterIfHidden(card);
      card.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
      openProjectDialog(slug);
    });
  }
}

function appendHighlightedText(parent, text, query) {
  if (!query) {
    parent.appendChild(document.createTextNode(text));
    return;
  }
  const lower = text.toLowerCase();
  const qLower = query.toLowerCase();
  let cursor = 0;
  let idx = lower.indexOf(qLower, cursor);
  while (idx !== -1) {
    if (idx > cursor) {
      parent.appendChild(document.createTextNode(text.slice(cursor, idx)));
    }
    const mark = el("mark", "cmd-hl", text.slice(idx, idx + qLower.length));
    parent.appendChild(mark);
    cursor = idx + qLower.length;
    idx = lower.indexOf(qLower, cursor);
  }
  if (cursor < text.length) {
    parent.appendChild(document.createTextNode(text.slice(cursor)));
  }
}

function initCommandPalette() {
  const pop = document.getElementById("cmd-palette");
  const input = document.getElementById("cmd-input");
  const list = document.getElementById("cmd-list");
  const countEl = document.getElementById("cmd-count");
  const closeBtn = document.getElementById("cmd-close");
  const trigger = document.getElementById("cmd-trigger");
  const kbd = document.getElementById("cmd-kbd");
  if (kbd) {
    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || "");
    kbd.textContent = isMac ? "⌘K" : "Ctrl K";
  }
  if (!pop || !input || !list) return;

  const actions = [
    ...FLAGSHIP_PROJECTS.map((p) => ({
      group: p.categories.includes("research") ? "Research & Verification" : "Flagship Systems",
      kind: "project",
      label: p.title,
      sub: p.eyebrow,
      meta: p.version,
      keywords: `${p.title} ${p.eyebrow} ${p.captionStat || ""} ${p.stack.join(" ")}`.toLowerCase(),
      run: () => {
        const card = document.getElementById(p.slug);
        resetFilterIfHidden(card);
        card?.scrollIntoView({ behavior: scrollBehavior(), block: "center" });
        openProjectDialog(p.slug);
      }
    })),
    ...WRITING_ARTICLES.map((w) => ({
      group: "Engineering Case Studies",
      kind: "study",
      label: w.title,
      sub: w.meta,
      meta: "Study",
      keywords: `${w.title} ${w.keywords}`.toLowerCase(),
      run: () => {
        window.location.href = w.url;
      }
    })),
    ...UPSTREAM_PRS.map((pr) => ({
      group: "Upstream Pull Requests",
      kind: "pr",
      label: `${pr.shortLabel}: ${pr.title}`,
      sub: `${pr.repo} · ${pr.language} · ${pr.diffStat}`,
      meta: pr.category === "merged" ? "Merged" : pr.category === "open" ? "Open PR" : "Listing",
      keywords: `${pr.shortLabel} ${pr.repo} ${pr.title} ${pr.subsystem} ${pr.language} pr pull request`.toLowerCase(),
      run: () => openPrDialog(pr.id)
    })),
    {
      group: "Quick Actions",
      kind: "theme",
      label: "Switch Morning / Night Theme",
      sub: "Toggle instant Morning / Night color theme",
      meta: "Theme",
      keywords: "theme dark light espresso parchment morning night color switch",
      run: () => toggleThemeWithTransition()
    },
    {
      group: "Quick Actions",
      kind: "cv",
      label: "Download 1-Page A4 CV (PDF)",
      sub: "Open Hamza_Gouda_CV.pdf in a new tab",
      meta: "PDF",
      keywords: "cv resume pdf download hire",
      run: () => window.open(PROFILE.cvUrl, "_blank", "noopener")
    },
    {
      group: "Quick Actions",
      kind: "email",
      label: `Copy Email (${PROFILE.email})`,
      sub: "Copy direct inquiry address to clipboard",
      meta: "Contact",
      keywords: "email contact mail hire contract",
      run: () => navigator.clipboard?.writeText(PROFILE.email)?.then(() => playFeltHarmonic("copy")).catch(() => {})
    }
  ];

  let flatButtons = [];
  let flatItems = [];
  let activeIndex = 0;

  const setActive = (idx, scroll = true) => {
    if (!flatButtons.length) {
      activeIndex = -1;
      input.removeAttribute("aria-activedescendant");
      return;
    }
    const clamped = ((idx % flatButtons.length) + flatButtons.length) % flatButtons.length;
    activeIndex = clamped;
    flatButtons.forEach((btn, i) => {
      const isAct = i === clamped;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-selected", isAct ? "true" : "false");
    });
    const activeBtn = flatButtons[clamped];
    input.setAttribute("aria-activedescendant", activeBtn.id);
    if (scroll) {
      activeBtn.scrollIntoView({ block: "nearest" });
    }
  };

  function render(query) {
    const q = query.trim();
    const qLower = q.toLowerCase();
    const matched = qLower
      ? actions.filter(
          (a) =>
            a.label.toLowerCase().includes(qLower) ||
            (a.sub && a.sub.toLowerCase().includes(qLower)) ||
            a.keywords.includes(qLower)
        )
      : actions;

    if (countEl) {
      countEl.textContent = `${matched.length} ${matched.length === 1 ? "result" : "results"}`;
    }

    flatButtons = [];
    flatItems = [];

    const frag = document.createDocumentFragment();
    const groupOrder = ["Flagship Systems", "Research & Verification", "Engineering Case Studies", "Upstream Pull Requests", "Quick Actions"];
    let uid = 0;

    for (const groupName of groupOrder) {
      const items = matched.filter((m) => m.group === groupName);
      if (!items.length) continue;

      const label = el("div", "cmd-group-label mono", groupName);
      label.setAttribute("role", "presentation");
      frag.appendChild(label);

      for (const item of items) {
        const btn = el("button", "cmd-item");
        btn.type = "button";
        btn.id = `cmd-opt-${uid}`;
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", "false");

        const leftWrap = el("div", "cmd-item-left");
        const iconTile = el("span", "cmd-kind-icon");
        iconTile.setAttribute("aria-hidden", "true");
        iconTile.appendChild(svgIcon(item.kind || "project", "", 14));

        const main = el("div", "cmd-item-main");
        const titleSpan = el("span", "cmd-item-title");
        appendHighlightedText(titleSpan, item.label, q);
        main.appendChild(titleSpan);
        if (item.sub) {
          const subSpan = el("span", "cmd-item-sub");
          appendHighlightedText(subSpan, item.sub, q);
          main.appendChild(subSpan);
        }

        leftWrap.appendChild(iconTile);
        leftWrap.appendChild(main);

        const metaWrap = el("div", "cmd-item-meta");
        metaWrap.appendChild(el("span", "badge mono", item.meta));
        metaWrap.appendChild(el("span", "cmd-item-enter mono", "↵"));

        btn.appendChild(leftWrap);
        btn.appendChild(metaWrap);

        const itemIdx = uid;
        btn.addEventListener("pointerenter", () => setActive(itemIdx, false));
        btn.addEventListener("click", () => {
          closePopover(pop);
          item.run();
        });

        frag.appendChild(btn);
        flatButtons.push(btn);
        flatItems.push(item);
        uid += 1;
      }
    }

    if (!matched.length) {
      frag.appendChild(el("div", "cmd-empty", `No matches for "${q}". Try "asusius", "kernel", or "theme".`));
    }

    list.replaceChildren(frag);
    setActive(matched.length ? 0 : -1, false);
  }

  render("");
  input.addEventListener("input", () => render(input.value));
  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive(activeIndex + 1, true);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(activeIndex - 1, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActive(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      setActive(flatButtons.length - 1, true);
    } else if (event.key === "Enter" && activeIndex >= 0 && flatItems[activeIndex]) {
      event.preventDefault();
      event.stopPropagation();
      const target = flatItems[activeIndex];
      closePopover(pop);
      // Defer past the in-flight Enter key dispatch so dialog.showModal()'s
      // synchronous focus onto #dialog-close-btn doesn't trigger an immediate close.
      setTimeout(() => target.run(), 0);
    }
  });

  closeBtn?.addEventListener("click", () => closePopover(pop));

  pop.addEventListener("toggle", (e) => {
    if (e.newState === "open") {
      input.value = "";
      render("");
      input.focus();
    }
  });

  if (!Object.hasOwn(HTMLElement.prototype, "popover") && trigger) {
    trigger.addEventListener("click", () => togglePopover(pop));
  }

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      const openDialog = document.querySelector("dialog[open]");
      if (openDialog) openDialog.close();
      togglePopover(pop);
      let isOpen = false;
      try {
        isOpen = pop.matches(":popover-open");
      } catch {
        isOpen = pop.classList.contains(":popover-open");
      }
      if (isOpen) input.focus();
      return;
    }

    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const target = event.target;
      const isEditable =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT");
      if (isEditable || document.querySelector("dialog[open]")) return;
      event.preventDefault();
      if (typeof pop.showPopover === "function") {
        try {
          if (!pop.matches(":popover-open")) pop.showPopover();
        } catch {
          pop.classList.add(":popover-open");
        }
      } else {
        pop.classList.add(":popover-open");
      }
      input.focus();
    }
  });
}

function initContact() {
  const copyBtn = document.getElementById("copy-email-btn");
  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      playFeltHarmonic("copy");
      copyBtn.replaceChildren(svgIcon("check", "btn-icon", 15), el("span", "", "Email Copied"));
      setTimeout(() => {
        copyBtn.replaceChildren(svgIcon("copy", "btn-icon", 15), el("span", "", "Copy Email"));
      }, 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  });
}

function initTelemetryWaveObserver() {
  const animTargets = document.querySelectorAll(".telemetry-coex, .telemetry-latency");
  if (!animTargets.length) return;
  if (typeof IntersectionObserver !== "function") {
    for (const el of animTargets) el.classList.add("is-in-view");
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        entry.target.classList.toggle("is-in-view", entry.isIntersecting);
      }
    },
    { threshold: 0.05 }
  );
  for (const el of animTargets) observer.observe(el);
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle({
    faviconDark: "assets/favicon.svg",
    faviconLight: "assets/favicon-light.svg"
  });
  initNavRail();
  initSwipeNavigation();
  initSoundToggle();
  initContact();
  initHeroDeck();
  initFilters();
  initUpstreamFilters();
  initUpstreamPrBriefs();
  initEngagementCards();
  initHeroMetrics();
  initTelemetryCounterAnim();
  initTelemetryWaveObserver();
  initHashReveal();
  initDialog();
  initTelemetryNotes();
  initCursorSheen();
  initCommandPalette();
});
