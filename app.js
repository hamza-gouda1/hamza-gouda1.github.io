import {
  PROFILE,
  FLAGSHIP_PROJECTS,
  WRITING_ARTICLES,
  COMMERCIAL_WORK,
  UPSTREAM_CONTRIBUTIONS,
  ENGAGEMENTS
} from "./data/portfolio.js";

const FAVICON_DARK = "assets/favicon.svg";
const FAVICON_LIGHT = "assets/favicon-light.svg";

let lastInspectedSlug = null;

function getSchemeMeta() {
  return document.querySelector('meta[name="color-scheme"]');
}

function getEffectiveTheme() {
  const meta = getSchemeMeta();
  if (meta?.content === "light" || meta?.content === "dark") {
    return meta.content;
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function syncFavicon(scheme) {
  const icon = document.getElementById("site-favicon");
  if (icon) {
    icon.href = scheme === "light" ? FAVICON_LIGHT : FAVICON_DARK;
  }
}

function setTheme(next) {
  const meta = getSchemeMeta();
  if (meta) {
    meta.content = next;
  }
  try {
    localStorage.setItem("color-scheme", next);
  } catch {
    // Ignore storage denial in restricted privacy contexts
  }
  syncFavicon(next);
}

function toggleThemeWithTransition(originEl, clickEvent) {
  const next = getEffectiveTheme() === "dark" ? "light" : "dark";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typeof document.startViewTransition !== "function" || reduced) {
    setTheme(next);
    return;
  }

  let x = window.innerWidth - 64;
  let y = 32;
  if (clickEvent && clickEvent.clientX > 0 && clickEvent.clientY > 0) {
    x = clickEvent.clientX;
    y = clickEvent.clientY;
  } else if (originEl) {
    const rect = originEl.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  }

  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  document.documentElement.classList.add("is-theme-switching");
  const vt = document.startViewTransition(() => setTheme(next));
  vt.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`]
        },
        {
          duration: 540,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)"
        }
      );
    })
    .catch(() => {});
  vt.finished.finally(() => {
    document.documentElement.classList.remove("is-theme-switching");
  });
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function resetFilterIfHidden(targetEl) {
  if (!targetEl || !targetEl.hidden) return;
  const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
  if (allBtn) {
    allBtn.click();
  } else {
    targetEl.hidden = false;
  }
}

function setInspectedCard(slug) {
  lastInspectedSlug = slug;
  for (const card of document.querySelectorAll("#work-grid .work-card[data-slug], #work-grid .work-card")) {
    const isMatch = Boolean(slug) && card.id === slug;
    const cue = card.querySelector(".card-cue");
    if (isMatch) {
      card.setAttribute("data-inspected", "true");
      if (cue && cue.dataset.noteCue) {
        cue.textContent = cue.dataset.noteCue;
      }
    } else {
      card.removeAttribute("data-inspected");
      if (cue && cue.dataset.defaultCue) {
        cue.textContent = cue.dataset.defaultCue;
      }
    }
  }
}

function openProjectDialog(slug) {
  const proj = FLAGSHIP_PROJECTS.find((p) => p.slug === slug);
  const dialog = document.getElementById("detail-dialog");
  const title = document.getElementById("dialog-title");
  const eyebrow = document.getElementById("dialog-eyebrow");
  const body = document.getElementById("dialog-body");
  if (!proj || !dialog || !title || !eyebrow || !body) return;

  setInspectedCard(slug);

  eyebrow.textContent = `${proj.eyebrow} · ${proj.version}`;
  title.textContent = proj.title;

  const frag = document.createDocumentFragment();

  if (proj.fieldNoteUrl) {
    const banner = el("a", "drawer-note-banner");
    banner.href = proj.fieldNoteUrl;
    const left = el("div", "");
    left.appendChild(el("span", "drawer-note-kicker mono", `Field Note · ${proj.fieldNoteReadTime || "Deep Dive"}`));
    left.appendChild(el("strong", "drawer-note-title", proj.fieldNoteTitle || proj.title));
    banner.appendChild(left);
    banner.appendChild(el("span", "drawer-note-arrow mono", "Read →"));
    frag.appendChild(banner);
  }

  frag.appendChild(el("p", "drawer-summary", proj.summary));

  if (Array.isArray(proj.deltas) && proj.deltas.length) {
    frag.appendChild(el("h2", "drawer-h2", "Measured Before → After"));
    const deltaWrap = el("div", "drawer-deltas");
    for (const d of proj.deltas) {
      const box = el("div", "delta-card");
      const top = el("div", "delta-head");
      top.appendChild(el("span", "delta-label", d.label));
      top.appendChild(el("span", "delta-note mono", d.note));
      box.appendChild(top);

      const beforeRow = el("div", "delta-row");
      beforeRow.appendChild(el("span", "delta-tag mono", "Before"));
      const bTrack = el("div", "delta-track");
      const bFill = el("div", "delta-fill delta-fill--before");
      bFill.style.setProperty("--pct", `${Math.max(4, d.beforePct)}%`);
      bTrack.appendChild(bFill);
      beforeRow.appendChild(bTrack);
      beforeRow.appendChild(el("span", "delta-val mono", d.before));
      box.appendChild(beforeRow);

      const afterRow = el("div", "delta-row");
      afterRow.appendChild(el("span", "delta-tag mono", "After"));
      const aTrack = el("div", "delta-track");
      const aFill = el("div", "delta-fill delta-fill--after");
      aFill.style.setProperty("--pct", `${Math.max(4, d.afterPct)}%`);
      aTrack.appendChild(aFill);
      afterRow.appendChild(aTrack);
      afterRow.appendChild(el("span", "delta-val delta-val--after mono", d.after));
      box.appendChild(afterRow);

      deltaWrap.appendChild(box);
    }
    frag.appendChild(deltaWrap);
  }

  if (Array.isArray(proj.pipeline) && proj.pipeline.length) {
    frag.appendChild(el("h2", "drawer-h2", "System Pipeline"));
    const pipe = el("div", "pipeline-row mono");
    proj.pipeline.forEach((step, idx) => {
      pipe.appendChild(el("span", "pipeline-chip", step));
      if (idx < proj.pipeline.length - 1) {
        pipe.appendChild(el("span", "pipeline-arrow", "→"));
      }
    });
    frag.appendChild(pipe);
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
    frag.appendChild(el("h2", "drawer-h2", "Run Locally / Inspect"));
    const cmdBox = el("div", "try-cmd-box");
    const code = el("code", "mono", proj.tryCmd);
    const copyBtn = el("button", "pill-btn try-copy-btn", "Copy");
    copyBtn.type = "button";
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(proj.tryCmd);
        copyBtn.textContent = "Copied";
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1600);
      } catch {
        copyBtn.textContent = "Select";
      }
    });
    cmdBox.appendChild(code);
    cmdBox.appendChild(copyBtn);
    frag.appendChild(cmdBox);
  }

  frag.appendChild(el("h2", "drawer-h2", "Stack & Links"));
  frag.appendChild(el("p", "mono drawer-stack", proj.stack.join(" · ")));

  const linksRow = el("div", "cta-row drawer-links");
  for (const lk of proj.links) {
    const a = el("a", "btn-secondary", lk.label);
    a.href = lk.url;
    if (lk.url.startsWith("https://")) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    linksRow.appendChild(a);
  }
  frag.appendChild(linksRow);

  body.replaceChildren(frag);
  dialog.removeAttribute("data-closing");
  dialog.showModal();
  body.scrollTop = 0;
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
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
      const applyFilter = () => {
        moveThumb(btn);
        for (const card of cards) {
          const cats = (card.dataset.cats || "").split(/\s+/);
          card.hidden = target !== "all" && !cats.includes(target);
        }
      };

      if (typeof document.startViewTransition === "function" && !reducedMotion.matches) {
        document.documentElement.classList.add("is-filtering");
        const vt = document.startViewTransition(applyFilter);
        vt.finished.finally(() => {
          document.documentElement.classList.remove("is-filtering");
        });
      } else {
        applyFilter();
      }
    });
  }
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

  for (const trigger of document.querySelectorAll(".card-trigger[data-slug]")) {
    trigger.addEventListener("click", () => {
      const slug = trigger.dataset.slug;
      const proj = FLAGSHIP_PROJECTS.find((p) => p.slug === slug);
      if (!proj) return;
      // Second press on an already-inspected card jumps straight to its Field Note
      if (lastInspectedSlug === slug && proj.fieldNoteUrl) {
        window.location.href = proj.fieldNoteUrl;
        return;
      }
      openProjectDialog(slug);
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
  const surfaces = document.querySelectorAll(".work-card, .ledger-card, .telemetry-card");
  for (const node of surfaces) {
    let raf = 0;
    let lastEvent = null;
    node.addEventListener("pointermove", (e) => {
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

function initTelemetryPopovers() {
  const triggers = Array.from(document.querySelectorAll(".telemetry-card[popovertarget]"));
  for (const btn of triggers) {
    const popId = btn.getAttribute("popovertarget");
    const pop = popId ? document.getElementById(popId) : null;
    if (!pop) continue;

    pop.addEventListener("toggle", (e) => {
      btn.setAttribute("aria-expanded", e.newState === "open" ? "true" : "false");
    });

    if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
      btn.addEventListener("click", () => togglePopover(pop));
    }
  }

  for (const jump of document.querySelectorAll(".telemetry-jump[data-jump-project]")) {
    jump.addEventListener("click", () => {
      const popId = jump.dataset.closePop;
      if (popId) closePopover(document.getElementById(popId));
      const slug = jump.dataset.jumpProject;
      const card = slug ? document.getElementById(slug) : null;
      if (!card) return;
      resetFilterIfHidden(card);
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      openProjectDialog(slug);
    });
  }
}

function initCommandPalette() {
  const pop = document.getElementById("cmd-palette");
  const input = document.getElementById("cmd-input");
  const list = document.getElementById("cmd-list");
  const trigger = document.getElementById("cmd-trigger");
  const kbd = document.getElementById("cmd-kbd");
  if (kbd) {
    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || "");
    kbd.textContent = isMac ? "⌘K" : "Ctrl+K";
  }
  if (!pop || !input || !list) return;

  const actions = [
    ...FLAGSHIP_PROJECTS.map((p) => ({
      label: p.title,
      meta: p.version,
      keywords: `${p.title} ${p.eyebrow} ${p.stack.join(" ")}`.toLowerCase(),
      run: () => {
        const card = document.getElementById(p.slug);
        resetFilterIfHidden(card);
        card?.scrollIntoView({ behavior: "smooth", block: "center" });
        openProjectDialog(p.slug);
      }
    })),
    ...WRITING_ARTICLES.map((w) => ({
      label: w.title,
      meta: w.meta,
      keywords: `${w.title} ${w.keywords}`.toLowerCase(),
      run: () => {
        window.location.href = w.url;
      }
    })),
    ...COMMERCIAL_WORK.filter((c) => !FLAGSHIP_PROJECTS.some((p) => p.slug === c.slug)).map((c) => ({
      label: c.title,
      meta: c.version,
      keywords: `${c.title} ${c.stack}`.toLowerCase(),
      run: () => {
        document.getElementById(c.slug)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    })),
    {
      label: "Switch Espresso Dark / Parchment Light Theme",
      meta: "Theme",
      keywords: "theme dark light espresso parchment color",
      run: () => toggleThemeWithTransition(document.getElementById("theme-toggle"))
    },
    {
      label: "Download 1-Page A4 CV (PDF)",
      meta: "PDF",
      keywords: "cv resume pdf download hire",
      run: () => window.open(PROFILE.cvUrl, "_blank", "noopener")
    },
    {
      label: `Copy Email (${PROFILE.email})`,
      meta: "Contact",
      keywords: "email contact mail hire contract",
      run: () => navigator.clipboard?.writeText(PROFILE.email)
    }
  ];

  function render(query) {
    const q = query.trim().toLowerCase();
    const matched = q
      ? actions.filter((a) => a.label.toLowerCase().includes(q) || a.keywords.includes(q))
      : actions;
    const frag = document.createDocumentFragment();
    for (const item of matched.slice(0, 14)) {
      const btn = el("button", "cmd-item");
      btn.type = "button";
      btn.appendChild(el("span", "", item.label));
      btn.appendChild(el("span", "mono kbd", item.meta));
      btn.addEventListener("click", () => {
        closePopover(pop);
        item.run();
      });
      frag.appendChild(btn);
    }
    if (!matched.length) {
      frag.appendChild(el("div", "cmd-item", "No matching systems or commands."));
    }
    list.replaceChildren(frag);
  }

  render("");
  input.addEventListener("input", () => render(input.value));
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
      togglePopover(pop);
      input.focus();
    }
  });
}

function initThemeAndContact() {
  syncFavicon(getEffectiveTheme());
  const toggleBtn = document.getElementById("theme-toggle");
  toggleBtn?.addEventListener("click", (event) => {
    toggleThemeWithTransition(toggleBtn, event);
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") {
      const scheme = event.newValue === "light" || event.newValue === "dark" ? event.newValue : "dark";
      const meta = getSchemeMeta();
      if (meta) meta.content = scheme;
      syncFavicon(scheme);
    }
  });

  const copyBtn = document.getElementById("copy-email-btn");
  copyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      copyBtn.textContent = "Email Copied";
      setTimeout(() => {
        copyBtn.textContent = "Copy Email";
      }, 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  });

  void UPSTREAM_CONTRIBUTIONS;
  void ENGAGEMENTS;
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeAndContact();
  initFilters();
  initHashReveal();
  initDialog();
  initTelemetryPopovers();
  initCursorSheen();
  initCommandPalette();
});
