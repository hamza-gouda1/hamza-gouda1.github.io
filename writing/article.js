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

syncFavicon(getEffectiveTheme());

document.getElementById("theme-toggle")?.addEventListener("click", () => {
  const next = getEffectiveTheme() === "dark" ? "light" : "dark";
  setTheme(next);
});
