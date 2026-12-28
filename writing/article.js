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

document.getElementById("theme-toggle")?.addEventListener("click", () => {
  const next = getEffectiveTheme() === "dark" ? "light" : "dark";
  setTheme(next);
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
