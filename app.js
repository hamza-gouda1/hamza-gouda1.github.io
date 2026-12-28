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

function openProjectDialog(slug) {
  const proj = FLAGSHIP_PROJECTS.find((p) => p.slug === slug);
  const dialog = document.getElementById("detail-dialog");
  const title = document.getElementById("dialog-title");
  const eyebrow = document.getElementById("dialog-eyebrow");
  const body = document.getElementById("dialog-body");
  if (!proj || !dialog || !title || !eyebrow || !body) return;

  eyebrow.textContent = `${proj.eyebrow} · ${proj.version}`;
  title.textContent = proj.title;

  const frag = document.createDocumentFragment();
  frag.appendChild(el("p", "", proj.summary));

  const metricGrid = el("div", "dialog-metrics");
  for (const m of proj.metrics) {
    const cell = el("div", "dialog-metric");
    cell.appendChild(el("span", "hero-metric-val mono", m.value));
    cell.appendChild(el("span", "hero-metric-lbl", m.label));
    metricGrid.appendChild(cell);
  }
  frag.appendChild(metricGrid);

  frag.appendChild(
    el("h2", "", proj.isPrivate ? "Technical Notes (Private Repository)" : "Measured Engineering Highlights")
  );
  const ul = el("ul", "dialog-list");
  for (const h of proj.highlights) {
    ul.appendChild(el("li", "", h));
  }
  frag.appendChild(ul);

  frag.appendChild(el("h2", "", "Architecture"));
  frag.appendChild(el("p", "", proj.architecture));

  frag.appendChild(el("h2", "", "Stack & Links"));
  frag.appendChild(el("p", "mono", proj.stack.join(" · ")));

  const linksRow = el("div", "cta-row");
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
  dialog.showModal();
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

  for (const btn of buttons) {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter || "all";
      const applyFilter = () => {
        for (const b of buttons) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        }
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

  for (const btn of document.querySelectorAll(".inspect-btn[data-slug]")) {
    btn.addEventListener("click", () => openProjectDialog(btn.dataset.slug));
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
      run: () => setTheme(getEffectiveTheme() === "dark" ? "light" : "dark")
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
    for (const item of matched.slice(0, 12)) {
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
  toggleBtn?.addEventListener("click", () => {
    setTheme(getEffectiveTheme() === "dark" ? "light" : "dark");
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
  initCommandPalette();
});
