const body = document.body;
const navList = document.querySelector(".nav-list");
const navToggle = document.querySelector(".nav-toggle");
const themeToggle = document.querySelector(".theme-toggle");
const cursorGlow = document.querySelector(".cursor-glow");
const revealEls = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll("[data-nav-link]");

function restoreThemePreference() {
  const stored = window.localStorage.getItem("theme");
  if (stored === "light") {
    body.classList.remove("theme-dark");
    body.classList.add("theme-light");
  } else {
    body.classList.remove("theme-light");
    body.classList.add("theme-dark");
  }
}

restoreThemePreference();

function toggleTheme() {
  const isDark = body.classList.contains("theme-dark");
  if (isDark) {
    body.classList.remove("theme-dark");
    body.classList.add("theme-light");
    window.localStorage.setItem("theme", "light");
  } else {
    body.classList.remove("theme-light");
    body.classList.add("theme-dark");
    window.localStorage.setItem("theme", "dark");
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", toggleTheme);
}

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navList.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (cursorGlow) {
  let glowVisible = false;

  window.addEventListener("mousemove", (event) => {
    const { clientX, clientY } = event;
    cursorGlow.style.left = `${clientX}px`;
    cursorGlow.style.top = `${clientY}px`;
    if (!glowVisible) {
      cursorGlow.style.opacity = "1";
      glowVisible = true;
    }
  });

  window.addEventListener("mouseleave", () => {
    cursorGlow.style.opacity = "0";
    glowVisible = false;
  });
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

const sections = document.querySelectorAll("main section[id]");

function updateActiveNav() {
  let currentId = null;

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const offset = window.innerHeight * 0.25;
    if (rect.top <= offset && rect.bottom >= offset) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    const id = href && href.startsWith("#") ? href.slice(1) : "";
    link.classList.toggle("is-active", id === currentId);
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
window.addEventListener("load", updateActiveNav);

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

const copyButtons = document.querySelectorAll(".contact-copy");

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const value = button.getAttribute("data-copy");
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      const originalText = button.querySelector("span")?.textContent ?? "";
      const labelEl = button.querySelector("span");
      if (!labelEl) return;
      labelEl.textContent = "Copied!";
      setTimeout(() => {
        labelEl.textContent = originalText;
      }, 1300);
    } catch {
      // fail silently
    }
  });
});

const projectButtons = document.querySelectorAll(".project-link");

projectButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("This project link is a placeholder. Replace with your live project URL.");
  });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    const top =
      window.scrollY +
      target.getBoundingClientRect().top -
      (parseInt(getComputedStyle(document.documentElement).getPropertyValue("--nav-height")) ||
        76) -
      16;
    window.scrollTo({
      top,
      behavior: "smooth",
    });
  });
});

