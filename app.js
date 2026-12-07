import { CASE_STUDIES, FLAGSHIP_SYSTEMS, PROFILE } from "./data/portfolio.js";

const STORAGE_KEY = "color-scheme";
const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
const themeToggle = document.getElementById("theme-toggle");

function readStoredScheme() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function writeStoredScheme(value) {
  try {
    if (value === null) {
      localStorage.removeItem(STORAGE_KEY);
    } else {
      localStorage.setItem(STORAGE_KEY, value);
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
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
  const isDark = getEffectiveScheme() === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

if (themeToggle && colorSchemeMeta) {
  syncThemeToggleState();

  themeToggle.addEventListener("click", () => {
    const next = getEffectiveScheme() === "dark" ? "light" : "dark";
    const system = getSystemScheme();

    if (next === system) {
      writeStoredScheme(null);
      colorSchemeMeta.content = "light dark";
    } else {
      writeStoredScheme(next);
      colorSchemeMeta.content = next;
    }
    syncThemeToggleState();
  });

  window.addEventListener("storage", (event) => {
    if (event.key !== null && event.key !== STORAGE_KEY) return;
    const stored = readStoredScheme();
    colorSchemeMeta.content = stored ?? "light dark";
    syncThemeToggleState();
  });

  // Never clear stored override on matchMedia changes; only refresh UI state.
  darkMediaQuery.addEventListener("change", () => {
    syncThemeToggleState();
  });
}

// Flagship Systems Filtering
const filterButtons = Array.from(document.querySelectorAll(".filter-chip[data-filter]"));
const systemCards = Array.from(document.querySelectorAll("#systems-grid .system-card"));
const filterStatus = document.getElementById("systems-filter-status");

function applyFilter(filterId) {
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
    const activeLabel = filterButtons.find((b) => b.dataset.filter === filterId)?.textContent?.trim() ?? "All Systems";
    filterStatus.textContent =
      filterId === "all"
        ? `Showing ${visibleCount} of ${systemCards.length} flagship systems`
        : `Showing ${visibleCount} of ${systemCards.length} flagship systems for ${activeLabel}`;
  }
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    applyFilter(button.dataset.filter ?? "all");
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
  for (const item of items) {
    ul.appendChild(el("li", "", item));
  }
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
  for (const point of system.highlights) {
    ul.appendChild(el("li", "", point));
  }
  highlightsSection.appendChild(ul);
  fragment.appendChild(highlightsSection);

  const stackSection = el("section", "dialog-section");
  stackSection.appendChild(el("h2", "", "Stack"));
  stackSection.appendChild(buildTagList(system.stack));
  fragment.appendChild(stackSection);

  const linksRow = el("div", "dialog-links");
  system.links.forEach((link, idx) => {
    const anchor = el("a", idx === 0 ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm", link.label);
    anchor.href = link.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    linksRow.appendChild(anchor);
  });
  fragment.appendChild(linksRow);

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
  for (const item of study.highlights) {
    ul.appendChild(el("li", "", item));
  }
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

// Native <dialog> Wiring + Pointer Bounding-Box closedby="any" Safari Fallback
const detailDialog = document.getElementById("detail-dialog");
const dialogEyebrow = document.getElementById("dialog-eyebrow");
const dialogTitle = document.getElementById("dialog-title");
const dialogBody = document.getElementById("dialog-body");
const dialogTriggers = Array.from(document.querySelectorAll("[data-dialog-kind][data-slug]"));

function openDetailDialog(kind, slug) {
  if (!detailDialog || !dialogEyebrow || !dialogTitle || !dialogBody) return;

  if (kind === "system") {
    const system = FLAGSHIP_SYSTEMS.find((item) => item.slug === slug);
    if (!system) return;
    dialogEyebrow.textContent = `${system.eyebrow} · ${system.version}`;
    dialogTitle.textContent = system.title;
    dialogBody.replaceChildren(buildSystemDialogContent(system));
  } else if (kind === "case") {
    const study = CASE_STUDIES.find((item) => item.slug === slug);
    if (!study) return;
    dialogEyebrow.textContent = study.domain;
    dialogTitle.textContent = study.title;
    dialogBody.replaceChildren(buildCaseDialogContent(study));
  } else {
    return;
  }

  detailDialog.showModal();
}

for (const trigger of dialogTriggers) {
  trigger.addEventListener("click", () => {
    openDetailDialog(trigger.dataset.dialogKind ?? "", trigger.dataset.slug ?? "");
  });
}

if (detailDialog) {
  detailDialog.addEventListener("close", () => {
    detailDialog.returnValue = "";
  });

  // Safari fallback for closedby="any": dismiss only when pointerdown & click occur outside dialog rect.
  let backdropPointerDown = false;

  detailDialog.addEventListener("pointerdown", (event) => {
    if (event.target !== detailDialog) {
      backdropPointerDown = false;
      return;
    }
    const rect = detailDialog.getBoundingClientRect();
    backdropPointerDown =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
  });

  detailDialog.addEventListener("click", (event) => {
    if (!backdropPointerDown || event.target !== detailDialog) {
      backdropPointerDown = false;
      return;
    }
    const rect = detailDialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    backdropPointerDown = false;
    if (clickedOutside) {
      detailDialog.close();
    }
  });
}

// Copy Email Helper
const copyEmailButton = document.getElementById("copy-email-btn");
const copyEmailStatus = document.getElementById("copy-email-status");

if (copyEmailButton && copyEmailStatus) {
  copyEmailButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      copyEmailStatus.textContent = `Copied ${PROFILE.email} to clipboard.`;
    } catch {
      copyEmailStatus.textContent = `Direct email: ${PROFILE.email}`;
    }
  });
}
