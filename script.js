/* ============================================
   K Vimalraj Portfolio — script.js
   ============================================ */

"use strict";

/* ── 1. LOADER ──────────────────────────────── */
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => loader.classList.add("hidden"), 800);
});

/* ── 2. CUSTOM CURSOR ───────────────────────── */
const cursor         = document.getElementById("cursor");
const cursorFollower = document.getElementById("cursorFollower");
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + "px";
  cursor.style.top  = mouseY + "px";
});

// Smooth follower using rAF
(function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + "px";
  cursorFollower.style.top  = followerY + "px";
  requestAnimationFrame(animateFollower);
})();

// Hover effect on interactive elements
document.querySelectorAll("a, button, .project-card, .skill-card, .strength, .cert-card, .contact__item").forEach(el => {
  el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
  el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
});

/* ── 3. NAVBAR ──────────────────────────────── */
const navbar    = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("navLinks");
const navLinkEls = document.querySelectorAll(".nav__link");

// Scroll → sticky
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
  updateActiveLink();
  toggleBackToTop();
});

// Mobile menu toggle
hamburger.addEventListener("click", () => {
  const isOpen = hamburger.classList.toggle("open");
  navLinks.classList.toggle("open", isOpen);
  document.body.style.overflow = isOpen ? "hidden" : "";
});

// Close menu on link click
navLinkEls.forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
    document.body.style.overflow = "";
  });
});

// Active nav link based on scroll
function updateActiveLink() {
  const sections = document.querySelectorAll("section[id]");
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute("id");
  });
  navLinkEls.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

/* ── 4. THEME TOGGLE ────────────────────────── */
const themeToggle = document.getElementById("themeToggle");
const themeIcon   = document.getElementById("themeIcon");
const html        = document.documentElement;

// Persist preference
const savedTheme = localStorage.getItem("theme") || "dark";
html.setAttribute("data-theme", savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  const next    = current === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === "dark" ? "fas fa-moon" : "fas fa-sun";
}

/* ── 5. TYPING EFFECT ───────────────────────── */
const roles  = ["Java Developer", "Full Stack Fresher", "Spring Boot Dev", "React Developer", "Problem Solver"];
let roleIdx  = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById("typedText");

function typeEffect() {
  const current = roles[roleIdx];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeEffect, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx  = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeEffect, deleting ? 60 : 100);
}
typeEffect();

/* ── 6. SCROLL REVEAL ───────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

/* ── 7. SKILL BARS ──────────────────────────── */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target.querySelector(".skill-bar__fill");
      if (fill) {
        fill.style.width = fill.dataset.width + "%";
      }
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll(".skill-card").forEach(card => barObserver.observe(card));

/* ── 8. CONTACT FORM ────────────────────────── */
const form       = document.getElementById("contactForm");
const submitBtn  = document.getElementById("submitBtn");
const btnText    = submitBtn.querySelector(".btn-text");
const btnLoading = submitBtn.querySelector(".btn-loading");
const formSuccess = document.getElementById("formSuccess");

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function showError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}
function clearErrors() {
  ["nameError", "emailError", "messageError"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = "";
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();
  formSuccess.classList.add("hidden");

  const name    = document.getElementById("name").value.trim();
  const email   = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  let valid     = true;

  if (!name)             { showError("nameError",    "Name is required.");          valid = false; }
  if (!email)            { showError("emailError",   "Email is required.");         valid = false; }
  else if (!validateEmail(email)) { showError("emailError", "Enter a valid email."); valid = false; }
  if (!message)          { showError("messageError", "Message cannot be empty.");   valid = false; }
  if (!valid) return;

  // Simulate send
  btnText.classList.add("hidden");
  btnLoading.classList.remove("hidden");
  submitBtn.disabled = true;

  setTimeout(() => {
    btnText.classList.remove("hidden");
    btnLoading.classList.add("hidden");
    submitBtn.disabled = false;
    formSuccess.classList.remove("hidden");
    form.reset();
  }, 1800);
});

/* ── 9. RESUME DOWNLOAD ─────────────────────── */
["downloadResume", "downloadResume2"].forEach(id => {
  const btn = document.getElementById(id);
  if (btn) btn.addEventListener("click", (e) => {
    e.preventDefault();
    // Replace with actual resume file path when ready
    alert("https://drive.google.com/file/d/11RguHgvTXtLVxNaaAttuhGw5rPAFsRev/view?usp=drivesdk");
  });
});

/* ── 10. BACK TO TOP ────────────────────────── */
const backToTop = document.getElementById("backToTop");
function toggleBackToTop() {
  backToTop.classList.toggle("visible", window.scrollY > 400);
}
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ── 11. PARALLAX GLOW ──────────────────────── */
document.addEventListener("mousemove", (e) => {
  const glow1 = document.querySelector(".hero__glow--1");
  const glow2 = document.querySelector(".hero__glow--2");
  if (!glow1 || !glow2) return;
  const xFraction = e.clientX / window.innerWidth;
  const yFraction = e.clientY / window.innerHeight;
  glow1.style.transform = `translate(${xFraction * 30}px, ${yFraction * 30}px)`;
  glow2.style.transform = `translate(${-xFraction * 20}px, ${-yFraction * 20}px)`;
});

/* ── 12. SMOOTH SECTION SCROLL ──────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

/* ── 13. STAGGER GRID ITEMS ─────────────────── */
document.querySelectorAll(".skills__grid .skill-card, .projects__grid .project-card, .certs__grid .cert-card").forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.08}s`;
});

/* ── 14. SECTION ENTRANCE COUNTER ANIMATION ─── */
function animateNumber(el, target) {
  let current = 0;
  const step  = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = current + (el.dataset.suffix || "+");
  }, 40);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".stat__num").forEach(el => {
        const match = el.textContent.match(/\d+/);
        if (match) {
          el.dataset.suffix = el.textContent.replace(/\d+/, "").trim();
          animateNumber(el, parseInt(match[0]));
        }
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector(".hero__stats");
if (statsEl) statsObserver.observe(statsEl);

/* ── 15. NAV SHRINK ─────────────────────────── */
// Already handled in scroll listener above.

console.log("%c K Vimalraj | Portfolio ", "background: #00d4ff; color: #000; font-size: 14px; padding: 6px 16px; border-radius: 4px;");
console.log("%c Java Developer | Full Stack Fresher", "color: #7c3aed; font-size: 12px;");