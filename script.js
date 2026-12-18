// ========================================
// ADDA'S PORTFOLIO — INTERACTIONS
// ========================================

const body = document.body;
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const themeText = document.querySelector(".theme-text");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const progressBar = document.getElementById("scroll-progress");
const toast = document.getElementById("toast");

// Theme
const savedTheme = localStorage.getItem("adda-portfolio-theme");
if (savedTheme === "light") body.classList.add("light-theme");

function updateThemeButton() {
  const isLight = body.classList.contains("light-theme");
  if (themeIcon) themeIcon.textContent = isLight ? "☾" : "☼";
  if (themeText) themeText.textContent = isLight ? "Dark mode" : "Light mode";
  themeToggle?.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
}
updateThemeButton();

themeToggle?.addEventListener("click", () => {
  body.classList.toggle("light-theme");
  localStorage.setItem("adda-portfolio-theme", body.classList.contains("light-theme") ? "light" : "dark");
  updateThemeButton();
});

// Mobile navigation
menuToggle?.addEventListener("click", () => {
  if (!navLinks) return;
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

function closeMobileNav() {
  navLinks?.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation");
}

// Single-file page panels
const panels = [...document.querySelectorAll("[data-panel]")];
const pageLinks = [...document.querySelectorAll("[data-page]")];

function showPage(pageName, targetId = null, updateHistory = true) {
  const targetPanel = document.querySelector(`[data-panel="${pageName}"]`);
  if (!targetPanel) return;

  panels.forEach(panel => {
    const active = panel === targetPanel;
    panel.classList.toggle("is-active", active);
    panel.setAttribute("aria-hidden", String(!active));
  });

  document.body.dataset.currentPage = pageName;
  pageLinks.forEach(link => {
    const active = link.dataset.page === pageName;
    link.classList.toggle("active", active && link.classList.contains("nav-link"));
    if (link.classList.contains("nav-link")) {
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  });

  closeMobileNav();

  requestAnimationFrame(() => {
    if (targetId) {
      const target = document.getElementById(targetId);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    updateScrollUI();
  });

  if (updateHistory) {
    const hash = targetId || (pageName === "home" ? "home" : pageName);
    history.pushState({ pageName, targetId }, "", `#${hash}`);
  }
}

function resolvePageFromHash() {
  const hash = decodeURIComponent(location.hash.replace("#", ""));
  if (!hash || hash === "home") return { page: "home", target: null };

  const target = document.getElementById(hash);
  if (target) {
    const panel = target.closest("[data-panel]");
    if (panel) return { page: panel.dataset.panel, target: hash };
  }

  const knownPages = ["about", "career", "projects", "reflection", "contact"];
  if (knownPages.includes(hash)) return { page: hash, target: null };
  return { page: "home", target: null };
}

pageLinks.forEach(link => {
  link.addEventListener("click", event => {
    const pageName = link.dataset.page;
    if (!pageName) return;
    event.preventDefault();
    const targetId = link.getAttribute("href")?.startsWith("#") ? link.getAttribute("href").slice(1) : null;
    showPage(pageName, targetId === pageName ? null : targetId);
  });
});

window.addEventListener("popstate", () => {
  const state = history.state;
  if (state?.pageName) showPage(state.pageName, state.targetId || null, false);
  else {
    const route = resolvePageFromHash();
    showPage(route.page, route.target, false);
  }
});

// Reveal animation for the currently visible panel and its contents
function revealVisibleItems(root = document) {
  const items = root.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(item => item.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  items.forEach(item => {
    if (!item.classList.contains("visible")) observer.observe(item);
  });
}

// Scroll progress and active navigation
function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (progressBar) progressBar.style.width = `${progress}%`;
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("resize", updateScrollUI);

// Copy email
const copyEmailButton = document.getElementById("copy-email");
copyEmailButton?.addEventListener("click", async () => {
  const email = "dawiahahah@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    showToast("Email copied to clipboard!");
  } catch (error) {
    window.location.href = `mailto:${email}`;
    showToast("Opening your email app...");
  }
});

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2500);
}

const yearElement = document.getElementById("current-year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Initial route
panels.forEach(panel => {
  const active = panel.dataset.panel === "home";
  panel.classList.toggle("is-active", active);
  panel.setAttribute("aria-hidden", String(!active));
});
const initialRoute = resolvePageFromHash();
showPage(initialRoute.page, initialRoute.target, false);
revealVisibleItems();
