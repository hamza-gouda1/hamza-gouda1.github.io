import { initThemeToggle, initSwipeNavigation, initNavRail, initSoundToggle } from "../ui-core.js";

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

initThemeToggle({
  faviconDark: "../../assets/favicon.svg",
  faviconLight: "../../assets/favicon-light.svg"
});
initSwipeNavigation();
initNavRail();
initSoundToggle();
initActiveToc();
