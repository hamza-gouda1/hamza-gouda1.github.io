import { UPSTREAM_PRS } from "../data/prs.js";
import { initThemeToggle, initSwipeNavigation, initNavRail, initSoundToggle, playFeltHarmonic, setFormattedText, runFilterViewTransition, scrollBehavior } from "../ui-core.js";

const SVG_NS = "http://www.w3.org/2000/svg";
let activeTraceCleanup = null;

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

function svgNode(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  return node;
}

function svgIcon(kind, size = 14) {
  const svg = svgNode("svg", {
    class: "btn-icon",
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 1.8,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true"
  });
  if (kind === "copy") {
    svg.append(
      svgNode("rect", { x: 9, y: 9, width: 11, height: 11, rx: 2 }),
      svgNode("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
    );
  } else if (kind === "check") {
    svg.append(svgNode("polyline", { points: "5 12.5 10 17.5 19 7" }));
  } else if (kind === "trace") {
    svg.append(
      svgNode("rect", { x: 3.5, y: 3.5, width: 17, height: 17, rx: 2.5 }),
      svgNode("polyline", { points: "6.5 14 10 10.5 13 13.5 17.5 8.5" })
    );
  }
  return svg;
}

function readParams() {
  const params = new URLSearchParams(window.location.search);
  const rawId = params.get("id");
  const pr = UPSTREAM_PRS.find((item) => item.id === rawId) || UPSTREAM_PRS.find((item) => item.id === "valkey-6117") || UPSTREAM_PRS[0];
  const mode = params.get("mode") === "brief" ? "brief" : "deep";
  return { pr, mode };
}

function updateUrl(prId, mode, push = true) {
  const url = `${window.location.pathname}?id=${encodeURIComponent(prId)}&mode=${encodeURIComponent(mode)}`;
  if (push) {
    window.history.pushState({ prId, mode }, "", url);
  } else {
    window.history.replaceState({ prId, mode }, "", url);
  }
}

function buildMechanismTrace(steps, headingText = "Mechanism Trace") {
  if (activeTraceCleanup) {
    activeTraceCleanup();
    activeTraceCleanup = null;
  }

  const wrap = el("section", "pr-section-card");
  const headRow = el("div", "pipeline-head-row");
  headRow.style.marginTop = "0";
  headRow.appendChild(el("h2", "drawer-h2", headingText));

  const playBtn = el("button", "pipeline-play-btn mono", "Trace flow ▶");
  playBtn.type = "button";
  playBtn.setAttribute("aria-pressed", "false");
  headRow.appendChild(playBtn);
  wrap.appendChild(headRow);

  const pipe = el("div", "pipeline-row mono");
  pipe.setAttribute("role", "group");
  pipe.setAttribute("aria-label", headingText);

  const buttons = [];
  steps.forEach((step, idx) => {
    const chip = el("button", "pipeline-chip", step.label);
    chip.type = "button";
    chip.style.setProperty("--i", String(idx));
    chip.setAttribute("aria-pressed", idx === 0 ? "true" : "false");
    pipe.appendChild(chip);
    buttons.push(chip);
    if (idx < steps.length - 1) {
      pipe.appendChild(el("span", "pipeline-arrow", "→"));
    }
  });
  wrap.appendChild(pipe);

  const inspector = el("div", "pipeline-inspector");
  inspector.setAttribute("aria-live", "polite");
  const kicker = el("span", "pipeline-inspector-kicker mono");
  const detailText = el("p", "pipeline-inspector-text");
  inspector.appendChild(kicker);
  inspector.appendChild(detailText);
  wrap.appendChild(inspector);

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
  activeTraceCleanup = stopTrace;

  const selectStage = (idx, animate = true) => {
    activeIdx = idx;
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", i === idx ? "true" : "false"));
    const item = steps[idx];
    kicker.textContent = `Stage ${idx + 1} / ${steps.length} · ${item.label}`;
    setFormattedText(detailText, item.detail);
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
    let step = activeIdx >= steps.length - 1 ? 0 : activeIdx;
    selectStage(step, true);
    traceTimer = setInterval(() => {
      step += 1;
      if (step >= steps.length) {
        stopTrace();
        return;
      }
      selectStage(step, true);
    }, 1350);
  });

  selectStage(0, false);
  return wrap;
}

function renderModeThumb(activeBtn) {
  const buttons = Array.from(document.querySelectorAll(".pr-mode-btn[data-pr-mode]"));
  for (const b of buttons) {
    const old = b.querySelector(".pr-mode-thumb");
    if (old) old.remove();
    b.setAttribute("aria-pressed", b === activeBtn ? "true" : "false");
  }
  const thumb = el("span", "pr-mode-thumb");
  thumb.setAttribute("aria-hidden", "true");
  activeBtn.prepend(thumb);
}

function renderSidebar(currentId, currentMode) {
  const sidebar = document.getElementById("pr-sidebar");
  if (!sidebar) return;

  const groups = [
    { key: "merged", label: "Merged Upstream" },
    { key: "open", label: "Open Engineering PRs" },
    { key: "listing", label: "Directory Listing" }
  ];

  const frag = document.createDocumentFragment();
  for (const grp of groups) {
    const items = UPSTREAM_PRS.filter((p) => p.category === grp.key);
    if (!items.length) continue;

    const section = el("div", "pr-sidebar-group");
    section.appendChild(el("p", "pr-sidebar-kicker mono", `${grp.label} (${items.length})`));

    for (const pr of items) {
      const link = el("a", "pr-sidebar-item");
      link.href = `?id=${encodeURIComponent(pr.id)}&mode=${encodeURIComponent(currentMode)}`;
      if (pr.id === currentId) {
        link.setAttribute("aria-current", "page");
      }
      link.appendChild(el("span", "pr-sidebar-id mono", pr.shortLabel));
      link.appendChild(el("span", "pr-sidebar-title", pr.title));
      link.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        renderPage(pr.id, currentMode, true);
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
      });
      section.appendChild(link);
    }
    frag.appendChild(section);
  }
  sidebar.replaceChildren(frag);
  if (window.innerWidth > 980) {
    const activeItem = sidebar.querySelector('[aria-current="page"]');
    if (activeItem) {
      sidebar.scrollTop = Math.max(0, activeItem.offsetTop - sidebar.clientHeight / 2 + activeItem.offsetHeight / 2);
    }
  }
}

function renderPage(prId, mode, pushHistory = false) {
  const pr = UPSTREAM_PRS.find((item) => item.id === prId) || UPSTREAM_PRS[0];
  const resolvedMode = mode === "brief" ? "brief" : "deep";

  document.title = `${pr.shortLabel} — ${pr.title} | Hamza Gouda`;
  if (pushHistory) {
    updateUrl(pr.id, resolvedMode, true);
  } else {
    updateUrl(pr.id, resolvedMode, false);
  }

  const eyebrow = document.getElementById("pr-eyebrow");
  const title = document.getElementById("pr-title");
  const meta = document.getElementById("pr-meta");
  const ghLink = document.getElementById("pr-github-link");
  const content = document.getElementById("pr-content");
  const nav = document.getElementById("pr-nav");

  if (eyebrow) eyebrow.textContent = `${pr.repo} · #${pr.num} · ${pr.language}`;
  if (title) title.textContent = pr.title;
  if (ghLink) ghLink.href = pr.url;

  if (meta) {
    const frag = document.createDocumentFragment();
    frag.appendChild(el("span", pr.category === "merged" ? "badge mono pr-badge--merged" : "badge mono", pr.statusBadge));
    frag.appendChild(el("span", "", `Diff: ${pr.diffStat}`));
    frag.appendChild(el("span", "", `${pr.changedFiles} ${pr.changedFiles === 1 ? "file" : "files"}`));
    frag.appendChild(el("span", "", pr.subsystem));
    frag.appendChild(el("span", "", pr.date));
    meta.replaceChildren(frag);
  }

  const activeModeBtn = document.querySelector(`.pr-mode-btn[data-pr-mode="${resolvedMode}"]`);
  if (activeModeBtn) renderModeThumb(activeModeBtn);

  if (content) {
    const frag = document.createDocumentFragment();

    if (resolvedMode === "brief") {
      const briefCard = el("section", "pr-section-card pr-brief-card");
      briefCard.appendChild(el("h2", "drawer-h2", "Executive Brief"));
      briefCard.appendChild(formattedEl("p", "pr-lead-copy", pr.brief));
      frag.appendChild(briefCard);

      const grid = el("div", "dialog-metrics pr-metrics-4");
      const stats = [
        { label: "Status", value: pr.category === "merged" ? "Merged" : pr.category === "open" ? "Open PR" : "Listed" },
        { label: "Diff Size", value: pr.diffStat },
        { label: "Files Changed", value: `${pr.changedFiles}` },
        { label: "Area", value: pr.subsystem }
      ];
      for (const s of stats) {
        const cell = el("div", "dialog-metric");
        cell.appendChild(el("span", "hero-metric-val mono", s.value));
        cell.appendChild(el("span", "hero-metric-lbl", s.label));
        grid.appendChild(cell);
      }
      frag.appendChild(grid);

      frag.appendChild(buildMechanismTrace(pr.flow, "How It Works (4-Step Trace)"));

      const upgrade = el("div", "pr-upgrade-callout");
      const copyWrap = el("div", "");
      copyWrap.appendChild(el("strong", "", "Want the full engineering picture?"));
      copyWrap.appendChild(el("p", "", "Switch to Deep Technical Breakdown for exact failure mechanics, root-cause boundary, modified files, invariants, and verification."));
      const deepBtn = el("button", "btn-primary", "");
      deepBtn.type = "button";
      deepBtn.appendChild(svgIcon("trace", 14));
      deepBtn.appendChild(el("span", "", "Deep Technical Breakdown →"));
      deepBtn.addEventListener("click", () => switchMode("deep"));
      upgrade.appendChild(copyWrap);
      upgrade.appendChild(deepBtn);
      frag.appendChild(upgrade);
    } else {
      const s1 = el("section", "pr-section-card");
      s1.appendChild(el("h2", "drawer-h2", "1. Problem & Real-World Impact"));
      s1.appendChild(formattedEl("p", "pr-lead-copy", pr.brief));
      s1.appendChild(formattedEl("p", "", pr.problem));
      frag.appendChild(s1);

      frag.appendChild(buildMechanismTrace(pr.flow, "2. Interactive Mechanism Trace"));

      const s3 = el("section", "pr-section-card");
      s3.appendChild(el("h2", "drawer-h2", "3. Root Cause Boundary"));
      s3.appendChild(formattedEl("p", "", pr.rootCause));
      const filesList = el("div", "pr-files-list");
      for (const f of pr.files) {
        filesList.appendChild(el("code", "pr-file-chip mono", f));
      }
      s3.appendChild(filesList);
      frag.appendChild(s3);

      const s4 = el("section", "pr-section-card");
      s4.appendChild(el("h2", "drawer-h2", "4. Engineering Fix & Invariants"));
      const ul = el("ul", "dialog-list pr-fix-list");
      for (const step of pr.fixSteps) {
        ul.appendChild(formattedEl("li", "", step));
      }
      s4.appendChild(ul);
      frag.appendChild(s4);

      const s5 = el("section", "pr-section-card");
      s5.appendChild(el("h2", "drawer-h2", "5. Verification & Upstream Context"));
      s5.appendChild(formattedEl("p", "", pr.verification));
      frag.appendChild(s5);
    }

    content.replaceChildren(frag);
  }

  renderSidebar(pr.id, resolvedMode);

  const mobileSelect = document.getElementById("pr-mobile-select");
  if (mobileSelect instanceof HTMLSelectElement) {
    mobileSelect.value = pr.id;
  }

  if (nav) {
    const idx = UPSTREAM_PRS.findIndex((item) => item.id === pr.id);
    const prev = idx > 0 ? UPSTREAM_PRS[idx - 1] : null;
    const next = idx < UPSTREAM_PRS.length - 1 ? UPSTREAM_PRS[idx + 1] : null;
    const frag = document.createDocumentFragment();
    if (prev) {
      const a = el("a", "text-link", `← Previous: ${prev.shortLabel}`);
      a.href = `?id=${encodeURIComponent(prev.id)}&mode=${encodeURIComponent(resolvedMode)}`;
      a.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        renderPage(prev.id, resolvedMode, true);
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
      });
      frag.appendChild(a);
    } else {
      frag.appendChild(el("span", "", ""));
    }
    if (next) {
      const a = el("a", "text-link", `Next: ${next.shortLabel} →`);
      a.href = `?id=${encodeURIComponent(next.id)}&mode=${encodeURIComponent(resolvedMode)}`;
      a.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        renderPage(next.id, resolvedMode, true);
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
      });
      frag.appendChild(a);
    }
    nav.replaceChildren(frag);
  }
}

function switchMode(nextMode) {
  const { pr, mode } = readParams();
  if (mode === nextMode) return;
  runFilterViewTransition(() => renderPage(pr.id, nextMode, true));
}

function populateMobilePicker() {
  const label = document.querySelector(".pr-mobile-picker-label");
  if (label) label.textContent = `Jump to PR (${UPSTREAM_PRS.length})`;
  const select = document.getElementById("pr-mobile-select");
  if (!(select instanceof HTMLSelectElement)) return;
  const groups = [
    { key: "merged", label: "Merged Upstream" },
    { key: "open", label: "Open Engineering PRs" },
    { key: "listing", label: "Directory Listing" }
  ];
  const frag = document.createDocumentFragment();
  for (const grp of groups) {
    const items = UPSTREAM_PRS.filter((p) => p.category === grp.key);
    if (!items.length) continue;
    const optgroup = document.createElement("optgroup");
    optgroup.label = `${grp.label} (${items.length})`;
    for (const pr of items) {
      const opt = document.createElement("option");
      opt.value = pr.id;
      opt.textContent = `${pr.shortLabel} — ${pr.title}`;
      optgroup.appendChild(opt);
    }
    frag.appendChild(optgroup);
  }
  select.replaceChildren(frag);
  select.addEventListener("change", () => {
    const { mode } = readParams();
    renderPage(select.value, mode, true);
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  });
}

function initPrPage() {
  initThemeToggle({
    faviconDark: "../assets/favicon.svg",
    faviconLight: "../assets/favicon-light.svg"
  });
  initNavRail();
  initSwipeNavigation();
  initSoundToggle();
  populateMobilePicker();

  for (const btn of document.querySelectorAll(".pr-mode-btn[data-pr-mode]")) {
    btn.addEventListener("click", () => {
      switchMode(btn.dataset.prMode || "deep");
    });
  }

  const copyBtn = document.getElementById("pr-copy-link");
  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      playFeltHarmonic("copy");
      copyBtn.replaceChildren(svgIcon("check", 14), el("span", "", "Link Copied"));
      setTimeout(() => {
        copyBtn.replaceChildren(svgIcon("copy", 14), el("span", "", "Copy Link"));
      }, 1700);
    } catch {
      copyBtn.replaceChildren(svgIcon("copy", 14), el("span", "", "Select URL"));
    }
  });

  window.addEventListener("popstate", () => {
    const { pr, mode } = readParams();
    renderPage(pr.id, mode, false);
  });

  const { pr, mode } = readParams();
  renderPage(pr.id, mode, false);
}

initPrPage();
