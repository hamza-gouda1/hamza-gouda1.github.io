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
    icon.href = scheme === "light" ? "../../assets/favicon-light.svg" : "../../assets/favicon.svg";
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

function initActiveToc() {
  const links = Array.from(document.querySelectorAll(".article-toc a[href^='#']"));
  if (!links.length || typeof IntersectionObserver !== "function") return;

  const map = new Map();
  const headings = [];
  for (const link of links) {
    const id = link.getAttribute("href")?.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (target) {
      map.set(target, link);
      headings.push(target);
    }
  }
  if (!headings.length) return;

  const setActive = (activeLink) => {
    for (const l of links) {
      if (l === activeLink) {
        l.setAttribute("aria-current", "location");
      } else {
        l.removeAttribute("aria-current");
      }
    }
  };

  setActive(links[0]);

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((e) => e.isIntersecting);
      if (!visible.length) return;
      visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      const link = map.get(visible[0].target);
      if (link) setActive(link);
    },
    { rootMargin: "-90px 0px -65% 0px", threshold: 0 }
  );

  for (const h of headings) observer.observe(h);
}

syncFavicon(getEffectiveTheme());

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

document.getElementById("theme-toggle")?.addEventListener("click", (event) => {
  toggleThemeWithTransition(event.currentTarget, event);
});

window.addEventListener("storage", (event) => {
  if (event.key === "color-scheme") {
    const scheme = event.newValue === "light" || event.newValue === "dark" ? event.newValue : "dark";
    const meta = getSchemeMeta();
    if (meta) meta.content = scheme;
    syncFavicon(scheme);
  }
});

initActiveToc();
