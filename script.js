// =========================
// STORE LINKS (EDIT HERE)
// =========================
// Drop the real links here when ready.
// Example:
// const APP_STORE_URL = "https://apps.apple.com/app/idXXXXXXXXX";
// const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.example";
const APP_STORE_URL = ""; // <-- paste your iOS App Store link
const PLAY_STORE_URL = ""; // <-- paste your Android Play Store link

function showToast(message) {
  const toast = document.querySelector("[data-toast]");
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  window.clearTimeout(showToast._t);
  showToast._t = window.setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

function isReducedMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

function setYear() {
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function wireNav() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");
  if (!toggle || !menu) return;
  const label = toggle.querySelector(".sr-only");

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    menu.dataset.open = open ? "true" : "false";
    if (label) label.textContent = open ? "Close menu" : "Open menu";
  };

  setOpen(false);

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!open);
  });

  // Close menu after clicking any link (mobile UX).
  menu.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    setOpen(false);
  });

  // Click outside closes menu.
  document.addEventListener("click", (e) => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    if (!open) return;
    if (toggle.contains(e.target) || menu.contains(e.target)) return;
    setOpen(false);
  });

  // Escape closes menu.
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const open = toggle.getAttribute("aria-expanded") === "true";
    if (!open) return;
    setOpen(false);
    toggle.focus();
  });

  // If we resize to desktop layout, force-close the menu.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) setOpen(false);
  });
}

function wireSmoothScroll() {
  if (isReducedMotion()) return;

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;

    const href = a.getAttribute("href");
    if (!href || href === "#") return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", href);
  });
}

function wireStoreButtons() {
  const handlers = {
    ios: APP_STORE_URL,
    android: PLAY_STORE_URL,
  };

  document.querySelectorAll("button[data-store]").forEach((btn) => {
    const key = btn.getAttribute("data-store");
    const url = handlers[key] ?? "";

    // If a real URL exists, tweak label text to a "live" state.
    if (url) {
      const liveLabel = key === "ios" ? "Download on iOS" : "Get it on Android";
      const icon = btn.querySelector(".btn-icon");
      btn.textContent = "";
      if (icon) btn.append(icon);
      btn.append(document.createTextNode(` ${liveLabel}`));
    }

    btn.addEventListener("click", () => {
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
        return;
      }
      showToast("Download link is coming soon.");
    });
  });
}

function wireLegalPlaceholders() {
  document.querySelectorAll("[data-legal]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("Legal pages are placeholders for now.");
    });
  });
}

setYear();
wireNav();
wireSmoothScroll();
wireStoreButtons();
wireLegalPlaceholders();

