
// ========================================
// ADDA'S PORTFOLIO - JAVASCRIPT
// ========================================

const body = document.body;

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const themeText = document.querySelector(".theme-text");

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

const progressBar = document.getElementById("scroll-progress");
const toast = document.getElementById("toast");

// ========================================
// 1. DARK AND LIGHT MODE
// ========================================

const savedTheme = localStorage.getItem("adda-portfolio-theme");

if (savedTheme === "light") {
  body.classList.add("light-theme");
}

updateThemeButton();

themeToggle?.addEventListener("click", () => {

  body.classList.toggle("light-theme");

  const currentTheme = body.classList.contains("light-theme")
    ? "light"
    : "dark";

  localStorage.setItem("adda-portfolio-theme", currentTheme);

  updateThemeButton();

});

function updateThemeButton() {

  const isLight = body.classList.contains("light-theme");

  if (themeIcon) {
    themeIcon.textContent = isLight ? "☾" : "☼";
  }

  if (themeText) {
    themeText.textContent = isLight ? "Dark mode" : "Light mode";
  }

  themeToggle?.setAttribute(
    "aria-label",
    isLight ? "Switch to dark theme" : "Switch to light theme"
  );

}

// ========================================
// 2. MOBILE NAVIGATION
// ========================================

menuToggle?.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

});

navLinks?.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    menuToggle?.setAttribute("aria-expanded", "false");

    menuToggle?.setAttribute("aria-label", "Open navigation");

  });

});

// ========================================
// 3. PROJECT CATEGORY FILTER
// ========================================

const filterButtons = document.querySelectorAll(".filter-button");

const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    const filter = button.dataset.filter;

    // Update active filter button
    filterButtons.forEach(item => {

      item.classList.toggle("active", item === button);

    });

    // Show matching project cards
    projectCards.forEach(card => {

      const category = card.dataset.category;

      if (filter === "all" || category === filter) {

        card.hidden = false;

      } else {

        card.hidden = true;

      }

    });

  });

});

// ========================================
// 4. SCROLL REVEAL ANIMATION
// ========================================

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealItems.forEach(item => {

    revealObserver.observe(item);

  });

} else {

  revealItems.forEach(item => {

    item.classList.add("visible");

  });

}

// ========================================
// 5. SCROLL PROGRESS BAR
// 6. ACTIVE NAVIGATION
// ========================================

const sections = document.querySelectorAll("main section[id]");

function updateScrollUI() {

  // Calculate reading progress
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;

  if (progressBar) {

    progressBar.style.width = `${progress}%`;

  }

  // Detect current section
  let currentSection = "home";

  sections.forEach(section => {

    if (window.scrollY >= section.offsetTop - 150) {

      currentSection = section.id;

    }

  });

  // Highlight navigation link
  document.querySelectorAll(".nav-link").forEach(link => {

    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSection}`
    );

  });

}

window.addEventListener("scroll", updateScrollUI, {
  passive: true
});

window.addEventListener("resize", updateScrollUI);

updateScrollUI();

// ========================================
// 7. COPY EMAIL ADDRESS
// ========================================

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

// ========================================
// 8. TOAST NOTIFICATION
// ========================================

function showToast(message) {

  if (!toast) return;

  toast.textContent = message;

  toast.classList.add("show");

  window.setTimeout(() => {

    toast.classList.remove("show");

  }, 2500);

}

// ========================================
// 9. AUTOMATIC FOOTER YEAR
// ========================================

const yearElement = document.getElementById("current-year");

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}
