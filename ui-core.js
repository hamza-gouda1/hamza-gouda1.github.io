// Shared zero-lag radial theme switch and two-finger horizontal swipe navigation.

let faviconDarkPath = "assets/favicon.svg";
let faviconLightPath = "assets/favicon-light.svg";
let themeTransitioning = false;

function getSchemeMeta() {
  return document.querySelector('meta[name="color-scheme"]');
}

export function getEffectiveTheme() {
  const meta = getSchemeMeta();
  if (meta?.content === "light" || meta?.content === "dark") {
    return meta.content;
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function syncFavicon(scheme) {
  const icon = document.getElementById("site-favicon");
  if (icon) {
    icon.href = scheme === "light" ? faviconLightPath : faviconDarkPath;
  }
}

function applyThemeDom(next) {
  const meta = getSchemeMeta();
  if (meta) {
    meta.content = next;
  }
}

function persistThemeSideEffects(next) {
  try {
    localStorage.setItem("color-scheme", next);
  } catch {
    // Ignore storage denial in restricted privacy contexts
  }
  syncFavicon(next);
}

export function toggleThemeWithTransition(originEl, clickEvent) {
  if (themeTransitioning) return;
  const next = getEffectiveTheme() === "dark" ? "light" : "dark";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typeof document.startViewTransition !== "function" || reduced) {
    applyThemeDom(next);
    persistThemeSideEffects(next);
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

  themeTransitioning = true;
  document.documentElement.classList.add("is-theme-switching");

  let vt;
  try {
    vt = document.startViewTransition(() => applyThemeDom(next));
  } catch {
    applyThemeDom(next);
    persistThemeSideEffects(next);
    document.documentElement.classList.remove("is-theme-switching");
    themeTransitioning = false;
    return;
  }

  vt.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`]
        },
        {
          duration: 380,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          fill: "forwards",
          pseudoElement: "::view-transition-new(root)"
        }
      );
    })
    .catch(() => {});

  vt.finished.finally(() => {
    persistThemeSideEffects(next);
    requestAnimationFrame(() => {
      document.documentElement.classList.remove("is-theme-switching");
      themeTransitioning = false;
    });
  });
}

export function initThemeToggle({ faviconDark, faviconLight } = {}) {
  if (faviconDark) faviconDarkPath = faviconDark;
  if (faviconLight) faviconLightPath = faviconLight;

  syncFavicon(getEffectiveTheme());

  const toggleBtn = document.getElementById("theme-toggle");
  toggleBtn?.addEventListener("click", (event) => {
    toggleThemeWithTransition(toggleBtn, event);
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") {
      const scheme = event.newValue === "light" || event.newValue === "dark" ? event.newValue : "dark";
      applyThemeDom(scheme);
      syncFavicon(scheme);
    }
  });
}

function createSwipePill(directionClass, arrowText, labelText, arrowFirst) {
  const pill = document.createElement("div");
  pill.className = `swipe-pill ${directionClass}`;
  pill.setAttribute("aria-hidden", "true");

  const content = document.createElement("span");
  content.className = "swipe-pill-content mono";

  const arrow = document.createElement("span");
  arrow.className = "swipe-pill-arrow";
  arrow.textContent = arrowText;

  const label = document.createElement("span");
  label.textContent = labelText;

  if (arrowFirst) {
    content.appendChild(arrow);
    content.appendChild(label);
  } else {
    content.appendChild(label);
    content.appendChild(arrow);
  }

  const track = document.createElement("span");
  track.className = "swipe-pill-track";
  const bar = document.createElement("span");
  bar.className = "swipe-pill-bar";
  track.appendChild(bar);

  pill.appendChild(content);
  pill.appendChild(track);
  return pill;
}

function hasScrollableHorizontalAncestor(target, deltaX) {
  let node = target instanceof Element ? target : target?.parentElement || null;
  while (node && node !== document.body && node !== document.documentElement) {
    if (node.scrollWidth > node.clientWidth + 2) {
      const style = getComputedStyle(node);
      const ovx = style.overflowX;
      if (ovx === "auto" || ovx === "scroll") {
        const canScrollLeft = node.scrollLeft > 0;
        const canScrollRight = node.scrollLeft + node.clientWidth < node.scrollWidth - 1;
        if ((deltaX < 0 && canScrollLeft) || (deltaX > 0 && canScrollRight)) {
          return true;
        }
      }
    }
    node = node.parentElement;
  }
  return false;
}

function hasOpenOverlay() {
  if (document.querySelector("dialog[open]")) return true;
  try {
    if (document.querySelector("[popover]:popover-open")) return true;
  } catch {
    if (document.querySelector("[popover].\\:popover-open")) return true;
  }
  return false;
}

export function initSwipeNavigation() {
  if (!document.body || document.querySelector(".swipe-pill")) return;

  const backPill = createSwipePill("swipe-pill--back", "←", "Back", true);
  const forwardPill = createSwipePill("swipe-pill--forward", "→", "Forward", false);
  document.body.appendChild(backPill);
  document.body.appendChild(forwardPill);

  const THRESHOLD = 110;
  const RESET_MS = 180;
  const COOLDOWN_MS = 700;

  let accumX = 0;
  let resetTimer = 0;
  let triggerTimer = 0;
  let cooldownUntil = 0;

  const hidePills = () => {
    backPill.classList.remove("is-visible", "is-ready");
    forwardPill.classList.remove("is-visible", "is-ready");
    backPill.style.setProperty("--swipe-p", "0");
    forwardPill.style.setProperty("--swipe-p", "0");
  };

  const resetGesture = () => {
    accumX = 0;
    if (resetTimer) {
      clearTimeout(resetTimer);
      resetTimer = 0;
    }
    hidePills();
  };

  window.addEventListener(
    "wheel",
    (e) => {
      if (Date.now() < cooldownUntil) {
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey || e.deltaMode !== 0) {
        return;
      }
      if (hasOpenOverlay()) {
        resetGesture();
        return;
      }
      if (hasScrollableHorizontalAncestor(e.target, e.deltaX)) {
        resetGesture();
        return;
      }

      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);

      if (absX <= absY * 1.8 || absX < 2.5) {
        if (absY > 6) {
          resetGesture();
        }
        return;
      }

      // Natural scroll true: swipe right -> deltaX < 0 (Back); swipe left -> deltaX > 0 (Forward)
      e.preventDefault();

      // If user reversed direction mid-gesture, start fresh
      if (accumX !== 0 && Math.sign(e.deltaX) !== Math.sign(accumX)) {
        accumX = 0;
      }

      accumX += e.deltaX;
      const progress = Math.min(1, Math.abs(accumX) / THRESHOLD);
      const goingBack = accumX < 0;
      const activePill = goingBack ? backPill : forwardPill;
      const otherPill = goingBack ? forwardPill : backPill;

      otherPill.classList.remove("is-visible", "is-ready");
      otherPill.style.setProperty("--swipe-p", "0");
      activePill.classList.add("is-visible");
      activePill.style.setProperty("--swipe-p", progress.toFixed(3));

      if (resetTimer) clearTimeout(resetTimer);

      if (Math.abs(accumX) >= THRESHOLD) {
        cooldownUntil = Date.now() + COOLDOWN_MS;
        activePill.classList.add("is-ready");
        accumX = 0;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const holdMs = reduced ? 0 : 110;
        if (triggerTimer) clearTimeout(triggerTimer);
        const navigate = () => {
          hidePills();
          triggerTimer = 0;
          if (goingBack) {
            window.history.back();
          } else {
            window.history.forward();
          }
        };
        if (holdMs === 0) {
          navigate();
        } else {
          triggerTimer = setTimeout(navigate, holdMs);
        }
        return;
      }

      resetTimer = setTimeout(resetGesture, RESET_MS);
    },
    { passive: false }
  );

  window.addEventListener("pagehide", () => {
    if (triggerTimer) {
      clearTimeout(triggerTimer);
      triggerTimer = 0;
    }
    resetGesture();
  });
}
