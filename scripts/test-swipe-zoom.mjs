import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";

const uiCoreUrl = pathToFileURL(path.resolve(import.meta.dirname, "..", "ui-core.js")).href;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function createClassList() {
  const set = new Set();
  return {
    add(...names) {
      for (const n of names) if (n) set.add(n);
    },
    remove(...names) {
      for (const n of names) set.delete(n);
    },
    toggle(name, force) {
      if (force === undefined) {
        if (set.has(name)) {
          set.delete(name);
          return false;
        }
        set.add(name);
        return true;
      }
      if (force) {
        set.add(name);
        return true;
      }
      set.delete(name);
      return false;
    },
    contains(name) {
      return set.has(name);
    },
    toArray() {
      return Array.from(set);
    },
  };
}

function createStyle() {
  const props = new Map();
  return {
    setProperty(k, v) {
      props.set(k, String(v));
    },
    getPropertyValue(k) {
      return props.get(k) ?? "";
    },
    removeProperty(k) {
      props.delete(k);
    },
  };
}

function createEventTarget() {
  const listeners = new Map();
  return {
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, []);
      listeners.get(type).push(fn);
    },
    removeEventListener(type, fn) {
      const list = listeners.get(type);
      if (!list) return;
      const idx = list.indexOf(fn);
      if (idx !== -1) list.splice(idx, 1);
    },
    dispatchEvent(event) {
      const list = listeners.get(event.type);
      if (!list) return true;
      for (const fn of [...list]) {
        fn(event);
      }
      return !event.defaultPrevented;
    },
  };
}

class MockElement {
  constructor(tagName, ownerDocument) {
    this.tagName = tagName.toUpperCase();
    this.ownerDocument = ownerDocument;
    this.children = [];
    this.parentElement = null;
    this.attributes = new Map();
    this.classList = createClassList();
    this.style = createStyle();
    this._textContent = "";
    this.scrollWidth = 0;
    this.clientWidth = 0;
    this.scrollLeft = 0;
  }

  get className() {
    return this.classList.toArray().join(" ");
  }

  set className(value) {
    for (const existing of this.classList.toArray()) {
      this.classList.remove(existing);
    }
    for (const part of String(value || "").split(/\s+/)) {
      if (part) this.classList.add(part);
    }
  }

  get textContent() {
    if (this.children.length === 0) return this._textContent;
    return this.children.map((c) => c.textContent).join("");
  }

  set textContent(value) {
    this.children = [];
    this._textContent = String(value ?? "");
  }

  setAttribute(name, value) {
    this.attributes.set(name, String(value));
  }

  getAttribute(name) {
    return this.attributes.get(name) ?? null;
  }

  appendChild(child) {
    child.parentElement = this;
    this.children.push(child);
    return child;
  }

  matches(selector) {
    const parts = selector.split(".").filter(Boolean);
    if (!selector.startsWith(".")) {
      const tag = parts[0];
      if (this.tagName.toLowerCase() !== tag.toLowerCase()) return false;
      return parts.slice(1).every((cls) => this.classList.contains(cls));
    }
    return parts.every((cls) => this.classList.contains(cls));
  }

  querySelector(selector) {
    for (const child of this.children) {
      if (child.matches(selector)) return child;
      const found = child.querySelector(selector);
      if (found) return found;
    }
    return null;
  }
}

async function mountEnv(caseId, { scale = 1, offsetLeft = 0, scrollX = 0, scrollWidth = 1280, clientWidth = 1280 } = {}) {
  const prev = {
    window: globalThis.window,
    document: globalThis.document,
    Element: globalThis.Element,
    getComputedStyle: globalThis.getComputedStyle,
  };

  let backCount = 0;
  let forwardCount = 0;
  let openDialog = false;

  const docTarget = createEventTarget();
  const winTarget = createEventTarget();
  const vvTarget = createEventTarget();

  const documentElement = new MockElement("html", null);
  documentElement.scrollWidth = scrollWidth;
  documentElement.clientWidth = clientWidth;
  const body = new MockElement("body", null);
  documentElement.appendChild(body);

  const document = {
    hidden: false,
    documentElement,
    body,
    createElement(tag) {
      return new MockElement(tag, document);
    },
    querySelector(selector) {
      if (selector === "dialog[open]") return openDialog ? {} : null;
      if (selector === "[popover]:popover-open") return null;
      if (selector.startsWith(".")) return body.querySelector(selector);
      return null;
    },
    addEventListener: docTarget.addEventListener,
    removeEventListener: docTarget.removeEventListener,
    dispatchEvent: docTarget.dispatchEvent,
  };
  documentElement.ownerDocument = document;
  body.ownerDocument = document;

  const visualViewport = {
    scale,
    offsetLeft,
    offsetTop: 0,
    width: clientWidth / scale,
    height: 800 / scale,
    addEventListener: vvTarget.addEventListener,
    removeEventListener: vvTarget.removeEventListener,
    dispatchEvent: vvTarget.dispatchEvent,
  };

  const window = {
    visualViewport,
    scrollX,
    history: {
      back() {
        backCount += 1;
      },
      forward() {
        forwardCount += 1;
      },
    },
    matchMedia() {
      return { matches: false, addEventListener() {}, removeEventListener() {} };
    },
    addEventListener: winTarget.addEventListener,
    removeEventListener: winTarget.removeEventListener,
    dispatchEvent: winTarget.dispatchEvent,
  };

  globalThis.window = window;
  globalThis.document = document;
  globalThis.Element = MockElement;
  globalThis.getComputedStyle = () => ({ overflowX: "visible" });

  const mod = await import(`${uiCoreUrl}?case=${encodeURIComponent(caseId)}-${Date.now()}-${Math.random()}`);
  mod.initSwipeNavigation();

  const backPill = body.querySelector(".swipe-pill--back");
  const forwardPill = body.querySelector(".swipe-pill--forward");

  function emitWheel({ deltaX = 0, deltaY = 0, deltaMode = 0, ctrlKey = false, metaKey = false, altKey = false, target = body } = {}) {
    let defaultPrevented = false;
    const event = {
      type: "wheel",
      deltaX,
      deltaY,
      deltaMode,
      ctrlKey,
      metaKey,
      altKey,
      target,
      get defaultPrevented() {
        return defaultPrevented;
      },
      preventDefault() {
        defaultPrevented = true;
      },
    };
    window.dispatchEvent(event);
    return { prevented: defaultPrevented };
  }

  return {
    window,
    document,
    visualViewport,
    backPill,
    forwardPill,
    emitWheel,
    getBackCount: () => backCount,
    getForwardCount: () => forwardCount,
    setOpenDialog: (v) => {
      openDialog = v;
    },
    restore() {
      window.dispatchEvent({ type: "pagehide" });
      globalThis.window = prev.window;
      globalThis.document = prev.document;
      globalThis.Element = prev.Element;
      globalThis.getComputedStyle = prev.getComputedStyle;
    },
  };
}

test("1. arms past threshold without navigating mid-swipe before release", async () => {
  const env = await mountEnv("arm-without-commit");
  try {
    for (let i = 0; i < 15; i += 1) {
      env.emitWheel({ deltaX: -20, deltaY: 0 });
      await sleep(16);
    }
    assert.equal(env.getBackCount(), 0, "must not navigate while user is still swiping");
    assert.equal(env.getForwardCount(), 0);
    assert.equal(env.backPill.classList.contains("is-visible"), true);
    assert.equal(env.backPill.classList.contains("is-ready"), true, "pill should show armed state");
    assert.equal(env.backPill.style.getPropertyValue("--swipe-p"), "1.000");
  } finally {
    env.restore();
  }
});

test("2. commits once after finger release idle and ignores post-commit inertia", async () => {
  const env = await mountEnv("commit-on-release");
  try {
    for (let i = 0; i < 15; i += 1) {
      env.emitWheel({ deltaX: -20, deltaY: 0 });
      await sleep(16);
    }
    assert.equal(env.getBackCount(), 0, "must wait for release before calling history.back()");

    await sleep(280);
    assert.equal(env.getBackCount(), 1, "should commit once after release idle");
    assert.equal(env.getForwardCount(), 0);
    assert.equal(env.backPill.classList.contains("is-visible"), false);
    assert.equal(env.backPill.classList.contains("is-ready"), false);

    // Simulate trailing inertia events right after commit
    for (let i = 0; i < 10; i += 1) {
      env.emitWheel({ deltaX: -30, deltaY: 0 });
      await sleep(16);
    }
    await sleep(280);
    assert.equal(env.getBackCount(), 1, "cooldown inertia must not trigger a second navigation");
    assert.equal(env.getForwardCount(), 0);
  } finally {
    env.restore();
  }
});

test("3. slow pull-back undo disarms smoothly and never flips into opposite direction", async () => {
  const env = await mountEnv("slow-undo");
  try {
    // Push past threshold so Back is armed
    for (let i = 0; i < 15; i += 1) {
      env.emitWheel({ deltaX: -20, deltaY: 0 });
      await sleep(16);
    }
    assert.equal(env.backPill.classList.contains("is-ready"), true);
    assert.equal(env.getBackCount(), 0);

    let sawDisarmed = false;
    let sawLowerProgress = false;
    let forwardEverVisible = false;

    // Slowly pull back by small reverse steps (total +96px, then push further past 0)
    for (let i = 0; i < 80; i += 1) {
      env.emitWheel({ deltaX: 1.2, deltaY: 0 });
      const p = Number.parseFloat(env.backPill.style.getPropertyValue("--swipe-p") || "0");
      if (p < 0.99) sawLowerProgress = true;
      if (!env.backPill.classList.contains("is-ready")) sawDisarmed = true;
      if (env.forwardPill.classList.contains("is-visible") || env.forwardPill.classList.contains("is-ready")) {
        forwardEverVisible = true;
      }
      await sleep(12);
    }
    // Pull further past 0 to confirm locked direction never flips to Forward
    for (let i = 0; i < 15; i += 1) {
      env.emitWheel({ deltaX: 10, deltaY: 0 });
      if (env.forwardPill.classList.contains("is-visible") || env.forwardPill.classList.contains("is-ready")) {
        forwardEverVisible = true;
      }
      await sleep(12);
    }

    assert.equal(sawLowerProgress, true, "pull-back should smoothly reduce progress");
    assert.equal(sawDisarmed, true, "pull-back below threshold should disarm Back pill");
    assert.equal(forwardEverVisible, false, "pull-back must never flip into Forward pill");

    await sleep(280);
    assert.equal(env.getBackCount(), 0, "cancelled gesture must not navigate back");
    assert.equal(env.getForwardCount(), 0, "cancelled gesture must not navigate forward");
  } finally {
    env.restore();
  }
});

test("4. soft MAX_TRAVEL cap keeps undo immediate after aggressive swipe", async () => {
  const env = await mountEnv("max-travel-cap");
  try {
    // Aggressive swipe: -750px raw deltaX
    for (let i = 0; i < 15; i += 1) {
      env.emitWheel({ deltaX: -50, deltaY: 0 });
      await sleep(12);
    }
    assert.equal(env.backPill.classList.contains("is-ready"), true);
    assert.equal(env.getBackCount(), 0);

    // Pull back just 70px -> should drop from MAX_TRAVEL (275) to 205 (< 220 THRESHOLD)
    for (let i = 0; i < 7; i += 1) {
      env.emitWheel({ deltaX: 10, deltaY: 0 });
      await sleep(12);
    }
    assert.equal(env.backPill.classList.contains("is-ready"), false, "70px pull-back should disarm from MAX_TRAVEL");

    await sleep(280);
    assert.equal(env.getBackCount(), 0);
  } finally {
    env.restore();
  }
});

test("5. zoomed or horizontally pannable viewport bypasses swipe hijacking completely", async () => {
  // Case 5a: visualViewport.scale > 1.02
  const envZoom = await mountEnv("zoomed-bypass", { scale: 1.8 });
  try {
    let prevented = 0;
    let everVisible = false;
    for (let i = 0; i < 15; i += 1) {
      const res = envZoom.emitWheel({ deltaX: -30, deltaY: 0 });
      if (res.prevented) prevented += 1;
      if (envZoom.backPill.classList.contains("is-visible") || envZoom.forwardPill.classList.contains("is-visible")) {
        everVisible = true;
      }
      await sleep(10);
    }
    await sleep(280);
    assert.equal(prevented, 0, "must not preventDefault() while pinch-zoomed");
    assert.equal(everVisible, false, "swipe pills must stay hidden while pinch-zoomed");
    assert.equal(envZoom.getBackCount(), 0);
  } finally {
    envZoom.restore();
  }

  // Case 5b: visualViewport.offsetLeft > 1
  const envOffset = await mountEnv("offset-bypass", { scale: 1, offsetLeft: 40 });
  try {
    const res = envOffset.emitWheel({ deltaX: -30, deltaY: 0 });
    assert.equal(res.prevented, false, "must not hijack panning when offsetLeft > 1");
    assert.equal(envOffset.backPill.classList.contains("is-visible"), false);
  } finally {
    envOffset.restore();
  }

  // Case 5c: horizontal page overflow
  const envOverflow = await mountEnv("overflow-bypass", { scrollWidth: 1600, clientWidth: 1280 });
  try {
    const res = envOverflow.emitWheel({ deltaX: -30, deltaY: 0 });
    assert.equal(res.prevented, false, "must not hijack horizontal scroll when document overflows");
    assert.equal(envOverflow.backPill.classList.contains("is-visible"), false);
  } finally {
    envOverflow.restore();
  }
});

test("6. ctrlKey pinch wheel cancels active swipe and enforces post-pinch cooldown", async () => {
  const env = await mountEnv("pinch-cooldown");
  try {
    for (let i = 0; i < 6; i += 1) {
      env.emitWheel({ deltaX: -20, deltaY: 0 });
      await sleep(10);
    }
    assert.equal(env.backPill.classList.contains("is-visible"), true);

    const pinchRes = env.emitWheel({ ctrlKey: true, deltaY: -10, deltaX: -5 });
    assert.equal(pinchRes.prevented, false, "must never preventDefault() pinch wheel");
    assert.equal(env.backPill.classList.contains("is-visible"), false, "pinch must reset active pill");

    await sleep(30);
    for (let i = 0; i < 6; i += 1) {
      const res = env.emitWheel({ deltaX: -40, deltaY: 0 });
      assert.equal(res.prevented, false, "stray horizontal lift events during pinch cooldown must be ignored");
    }
    await sleep(280);
    assert.equal(env.getBackCount(), 0);
    assert.equal(env.backPill.classList.contains("is-visible"), false);
  } finally {
    env.restore();
  }
});

test("7. visualViewport resize cancels active swipe and toggles :root.is-pinch-zoomed", async () => {
  const env = await mountEnv("viewport-resize-guard");
  try {
    for (let i = 0; i < 6; i += 1) {
      env.emitWheel({ deltaX: -20, deltaY: 0 });
    }
    assert.equal(env.backPill.classList.contains("is-visible"), true);

    env.visualViewport.scale = 1.5;
    env.visualViewport.dispatchEvent({ type: "resize" });
    assert.equal(env.document.documentElement.classList.contains("is-pinch-zoomed"), true);
    assert.equal(env.backPill.classList.contains("is-visible"), false, "active swipe must cancel on zoom resize");

    env.visualViewport.scale = 1;
    env.visualViewport.dispatchEvent({ type: "resize" });
    assert.equal(env.document.documentElement.classList.contains("is-pinch-zoomed"), false);
  } finally {
    env.restore();
  }
});

test("8. vertical scroll takeover cancels active swipe without blocking scroll", async () => {
  const env = await mountEnv("vertical-takeover");
  try {
    for (let i = 0; i < 4; i += 1) {
      env.emitWheel({ deltaX: -20, deltaY: 0 });
    }
    assert.equal(env.backPill.classList.contains("is-visible"), true);

    const vertRes = env.emitWheel({ deltaX: -2, deltaY: 25 });
    assert.equal(vertRes.prevented, false, "vertical scroll takeover must not be blocked");
    assert.equal(env.backPill.classList.contains("is-visible"), false, "active swipe pill must reset");
    await sleep(280);
    assert.equal(env.getBackCount(), 0);
  } finally {
    env.restore();
  }
});

test("9. pageshow and blur clean up any visible pill state", async () => {
  const env = await mountEnv("lifecycle-cleanup");
  try {
    for (let i = 0; i < 6; i += 1) {
      env.emitWheel({ deltaX: -20, deltaY: 0 });
    }
    assert.equal(env.backPill.classList.contains("is-visible"), true);

    env.window.dispatchEvent({ type: "pageshow" });
    assert.equal(env.backPill.classList.contains("is-visible"), false);

    for (let i = 0; i < 6; i += 1) {
      env.emitWheel({ deltaX: -20, deltaY: 0 });
    }
    assert.equal(env.backPill.classList.contains("is-visible"), true);

    env.window.dispatchEvent({ type: "blur" });
    assert.equal(env.backPill.classList.contains("is-visible"), false);
    await sleep(280);
    assert.equal(env.getBackCount(), 0);
  } finally {
    env.restore();
  }
});
