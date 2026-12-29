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

function syncThemeButtonA11y(scheme) {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  if (scheme === "light") {
    btn.setAttribute("aria-label", "Switch to Night (dark) theme");
    btn.setAttribute("title", "Switch to Night theme");
    btn.setAttribute("aria-pressed", "true");
    btn.dataset.themeMode = "morning";
  } else {
    btn.setAttribute("aria-label", "Switch to Morning (light) theme");
    btn.setAttribute("title", "Switch to Morning theme");
    btn.setAttribute("aria-pressed", "false");
    btn.dataset.themeMode = "night";
  }
}

function applyThemeDom(next) {
  const meta = getSchemeMeta();
  if (meta) {
    meta.content = next;
  }
  syncThemeButtonA11y(next);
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

  vt.updateCallbackDone?.catch(() => {});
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

  vt.finished
    .catch(() => {})
    .finally(() => {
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

  const initialScheme = getEffectiveTheme();
  syncFavicon(initialScheme);
  syncThemeButtonA11y(initialScheme);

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

export function initNavRail() {
  const nav = document.querySelector(".main-nav");
  if (!nav) return;
  const links = Array.from(nav.querySelectorAll("a"));
  if (!links.length) return;

  const header = nav.closest(".site-header");
  const menuBtn = document.getElementById("nav-menu-btn");
  const setMenuOpen = (open) => {
    if (!header || !menuBtn) return;
    header.classList.toggle("is-nav-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  };

  if (header && menuBtn) {
    header.classList.add("has-mobile-menu");
    menuBtn.addEventListener("click", () => {
      setMenuOpen(!header.classList.contains("is-nav-open"));
    });
    for (const a of links) {
      a.addEventListener("click", () => setMenuOpen(false));
    }
    document.addEventListener("click", (e) => {
      if (!header.classList.contains("is-nav-open")) return;
      if (e.target instanceof Node && !header.contains(e.target)) {
        setMenuOpen(false);
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && header.classList.contains("is-nav-open")) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 740 && header.classList.contains("is-nav-open")) {
        setMenuOpen(false);
      }
    });
  }

  let glider = nav.querySelector(".nav-glider");
  if (!glider) {
    glider = document.createElement("span");
    glider.className = "nav-glider";
    glider.setAttribute("aria-hidden", "true");
    nav.prepend(glider);
  }

  let activeLink = links.find((a) => a.getAttribute("aria-current") === "page") || null;
  let hoveredLink = null;
  let resizeRaf = 0;

  const isWrapped = () => {
    if (links.length < 2) return false;
    const firstTop = links[0].getBoundingClientRect().top;
    return links.some((a) => Math.abs(a.getBoundingClientRect().top - firstTop) > 10);
  };

  const positionGlider = (target) => {
    if (!target || isWrapped()) {
      nav.classList.remove("has-glider");
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const cs = getComputedStyle(nav);
    const bl = parseFloat(cs.borderLeftWidth) || 0;
    const bt = parseFloat(cs.borderTopWidth) || 0;
    nav.style.setProperty("--nx", `${(targetRect.left - navRect.left - bl).toFixed(2)}px`);
    nav.style.setProperty("--ny", `${(targetRect.top - navRect.top - bt).toFixed(2)}px`);
    nav.style.setProperty("--nw", `${targetRect.width.toFixed(2)}px`);
    nav.style.setProperty("--nh", `${targetRect.height.toFixed(2)}px`);
    nav.classList.add("has-glider");
  };

  const setActive = (link) => {
    activeLink = link;
    for (const a of links) {
      if (a.getAttribute("aria-current") === "page") continue;
      if (a === link) {
        a.setAttribute("aria-current", "location");
      } else {
        a.removeAttribute("aria-current");
      }
    }
    if (!hoveredLink) {
      positionGlider(activeLink);
    }
  };

  for (const a of links) {
    a.addEventListener("pointerenter", () => {
      hoveredLink = a;
      nav.classList.add("is-hovering");
      positionGlider(a);
    });
    a.addEventListener("focus", () => {
      hoveredLink = a;
      nav.classList.add("is-hovering");
      positionGlider(a);
    });
  }

  nav.addEventListener("pointerleave", () => {
    hoveredLink = null;
    nav.classList.remove("is-hovering");
    positionGlider(activeLink);
  });

  nav.addEventListener("focusout", (e) => {
    if (e.relatedTarget instanceof Node && nav.contains(e.relatedTarget)) return;
    hoveredLink = null;
    nav.classList.remove("is-hovering");
    positionGlider(activeLink);
  });

  window.addEventListener("resize", () => {
    if (resizeRaf) cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      positionGlider(hoveredLink || activeLink);
    });
  });

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => positionGlider(hoveredLink || activeLink));
  }

  if (activeLink) {
    requestAnimationFrame(() => positionGlider(activeLink));
    return;
  }

  // Scroll-spy for all main sections so unlinked sections (e.g. #capabilities) clear the glider
  // and scrolling to the bottom of the page reliably highlights #contact.
  const linkById = new Map();
  for (const a of links) {
    const href = a.getAttribute("href") || "";
    if (!href.startsWith("#") || href.length < 2) continue;
    linkById.set(href.slice(1), a);
  }
  const sectionMap = new Map();
  const sections = Array.from(document.querySelectorAll("main > section[id]"));
  let lastLinkedLink = null;
  for (const target of sections) {
    const matched = linkById.get(target.id) || null;
    sectionMap.set(target, matched);
    if (matched) lastLinkedLink = matched;
  }

  if (sections.length) {
    let spyRaf = 0;
    const updateActiveSection = () => {
      spyRaf = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      let nextLink = null;
      if (lastLinkedLink && maxScroll > 40 && maxScroll - window.scrollY <= 64) {
        nextLink = lastLinkedLink;
      } else {
        const triggerY = Math.min(window.innerHeight * 0.30, 260);
        let current = null;
        for (const s of sections) {
          const rect = s.getBoundingClientRect();
          if (rect.top <= triggerY && rect.bottom > 0) {
            current = s;
          }
        }
        nextLink = current ? (sectionMap.get(current) || null) : null;
      }
      if (nextLink !== activeLink || (nextLink && !hoveredLink && !nav.classList.contains("has-glider"))) {
        setActive(nextLink);
      }
    };
    const scheduleUpdate = () => {
      if (!spyRaf) spyRaf = requestAnimationFrame(updateActiveSection);
    };
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("hashchange", scheduleUpdate);
    requestAnimationFrame(updateActiveSection);
  }
}

const INLINE_TOKEN_RE = /`([^`]+)`|\*\*([^*]+)\*\*/g;

export function appendFormattedText(parent, text) {
  if (!text) return parent;
  let cursor = 0;
  for (const match of text.matchAll(INLINE_TOKEN_RE)) {
    const index = match.index ?? 0;
    if (index > cursor) {
      parent.appendChild(document.createTextNode(text.slice(cursor, index)));
    }
    if (match[1] !== undefined) {
      const code = document.createElement("code");
      code.className = "inline-code";
      code.textContent = match[1];
      parent.appendChild(code);
    } else if (match[2] !== undefined) {
      const strong = document.createElement("strong");
      strong.textContent = match[2];
      parent.appendChild(strong);
    }
    cursor = index + match[0].length;
  }
  if (cursor < text.length) {
    parent.appendChild(document.createTextNode(text.slice(cursor)));
  }
  return parent;
}

export function setFormattedText(node, text) {
  const frag = document.createDocumentFragment();
  appendFormattedText(frag, text);
  node.replaceChildren(frag);
  return node;
}

let activeFilterTransition = null;

export function runFilterViewTransition(apply) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typeof document.startViewTransition !== "function" || reduced) {
    apply();
    return;
  }
  if (activeFilterTransition) {
    activeFilterTransition.skipTransition?.();
    activeFilterTransition = null;
  }
  document.documentElement.classList.add("is-filtering");
  let vt;
  try {
    vt = document.startViewTransition(apply);
  } catch {
    document.documentElement.classList.remove("is-filtering");
    apply();
    return;
  }
  activeFilterTransition = vt;
  vt.updateCallbackDone?.catch(() => {});
  vt.ready.catch(() => {});
  vt.finished
    .catch(() => {})
    .finally(() => {
      if (activeFilterTransition === vt) {
        activeFilterTransition = null;
        document.documentElement.classList.remove("is-filtering");
      }
    });
}

export function scrollBehavior() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}
