"use strict";

const projectData = {
  greenply: {
    type: "WEB PLATFORM / ANGULAR SSR",
    title: "Greenply Corporate Platform",
    image: "assets/images/project-greenply.svg",
    summary: "A production corporate website focused on fast discovery, search visibility and stable server-side rendering across dynamic routes.",
    challenge: "The platform needed reliable SSR output, route-aware metadata, structured content and predictable behavior for both users and search crawlers.",
    solution: "Implemented Angular Universal patterns, dynamic title and meta handling, canonical links, JSON-LD injection, route-aware 404 behavior and performance-conscious frontend components.",
    contributions: ["Built and maintained reusable Angular components", "Improved SSR and SEO behavior for dynamic pages", "Integrated forms, OTP flows and analytics events", "Supported production debugging and deployment fixes"],
    tech: ["Angular", "TypeScript", "SSR", "SEO", "Express", "GA4"]
  },
  afeias: {
    type: "LEARNING PLATFORM / FULL STACK",
    title: "AFEIAS Learning Platform",
    image: "assets/images/project-lms.svg",
    summary: "A learning ecosystem with public experiences, student test flows, administrative management and protected data exchange.",
    challenge: "The application required multiple role-based workflows, complex API integration, reusable UI states and an additional layer of payload protection.",
    solution: "Developed Angular modules, token-based request interception, encrypted request and response handling, pagination and admin-facing management workflows.",
    contributions: ["Implemented public and admin modules", "Integrated authentication and protected API communication", "Built test, pagination and reporting experiences", "Created reusable forms, tables and validation patterns"],
    tech: ["Angular", "TypeScript", "Node.js", "AES", "REST API", "Admin UI"]
  },
  interviewer: {
    type: "AI WORKFLOW / REALTIME EXPERIENCE",
    title: "Interactive Interview Platform",
    image: "assets/images/project-ai-interview.svg",
    summary: "A guided interview system that coordinates question generation, speech interaction, candidate state and structured feedback.",
    challenge: "The experience had to feel conversational while keeping session state, one-question-at-a-time flow, speech input, timing and feedback synchronized.",
    solution: "Designed clear backend session objects and mobile states, integrated FastAPI endpoints, device TTS/STT, interview phases and structured final reporting.",
    contributions: ["Defined the end-to-end interview state model", "Connected mobile screens with backend session APIs", "Integrated speech recognition and device text-to-speech", "Designed preparation, call and result screen flows"],
    tech: ["KMP", "Compose", "FastAPI", "Groq", "TTS", "STT"]
  },
  security: {
    type: "API SECURITY / RESEARCH",
    title: "REST API Threat Mitigation",
    image: "assets/images/project-security.svg",
    summary: "A middleware-oriented security study demonstrating attacks, protection logic and before-versus-after test results.",
    challenge: "Common API threats needed to be demonstrated safely and linked to clear, repeatable middleware controls and measurable outcomes.",
    solution: "Created vulnerable demonstrations, protection layers and payload test sets for SQL injection, XSS, brute force, IDOR and path traversal scenarios.",
    contributions: ["Built attack demonstration projects", "Implemented middleware-based protection patterns", "Prepared repeatable payload test cases", "Compared unprotected and protected outcomes"],
    tech: ["Node.js", "Express", "Security", "Middleware", "Testing", "REST"]
  },
  dews: {
    type: "ASSESSMENT PORTAL / WEB",
    title: "DEWS Scholarship Portal",
    image: "assets/images/project-scholarship.svg",
    summary: "A structured digital journey for scholarship applicants and the teams managing examination and candidate workflows.",
    challenge: "The portal needed clear user progression, strict field validation, assessment-oriented states and reliable administrative visibility.",
    solution: "Delivered responsive forms, API-driven candidate flows, reusable validation, status feedback and admin-friendly data views.",
    contributions: ["Created candidate registration and exam interfaces", "Integrated backend validation and error handling", "Implemented responsive layouts across devices", "Supported admin and reporting workflows"],
    tech: ["Angular", "TypeScript", "REST API", "Forms", "Admin", "Responsive UI"]
  },
  kmp: {
    type: "MOBILE / KOTLIN MULTIPLATFORM",
    title: "KMP Interview Application",
    image: "assets/images/project-kmp.svg",
    summary: "A cross-platform mobile application covering onboarding, interview setup, call preparation, voice interaction and final result presentation.",
    challenge: "The UI required consistent shared Compose code while still using Android capabilities such as file picking, speech recognition and text-to-speech.",
    solution: "Built shared navigation and reusable Compose screens with expect/actual integrations for platform-specific services and backend connectivity.",
    contributions: ["Created shared Compose navigation and screen architecture", "Implemented category and dependent subcategory setup", "Integrated PDF selection, TTS and STT", "Designed animated preparation and result states"],
    tech: ["Kotlin", "KMP", "Compose", "Android", "REST API", "Speech"]
  },
  ummeed: {
    type: "SOCIAL IMPACT / ANGULAR SSR",
    title: "Ummeed NGO Website",
    image: "assets/images/project-ngo.svg",
    summary: "A clear, accessible and responsive website designed to communicate social initiatives and help visitors discover relevant content.",
    challenge: "The content needed to stay approachable across devices while supporting discoverability and straightforward navigation.",
    solution: "Built responsive page sections, reusable content components and SEO-friendly server-rendered routes.",
    contributions: ["Implemented responsive Angular components", "Improved content hierarchy and navigation", "Supported SSR-friendly pages", "Maintained visual consistency across sections"],
    tech: ["Angular", "SSR", "SCSS", "SEO", "Responsive", "CMS"]
  },
  admin: {
    type: "OPERATIONS / ADMIN DASHBOARD",
    title: "Commerce Admin Dashboard",
    image: "assets/images/project-admin.svg",
    summary: "An administrative workspace for managing operational records, filtering data and monitoring business activity.",
    challenge: "Daily workflows required dense data to remain understandable, searchable and efficient for non-technical users.",
    solution: "Designed reusable data views, filters, form patterns and API-integrated administrative actions with consistent feedback states.",
    contributions: ["Built reusable dashboard and table components", "Integrated filters, pagination and CRUD APIs", "Improved validation and loading states", "Resolved production workflow issues"],
    tech: ["Angular", "TypeScript", "REST API", "Dashboard", "Analytics", "Forms"]
  }
};

const root = document.documentElement;
const header = document.querySelector(".site-header");
const themeToggle = document.getElementById("theme-toggle");
const menuButton = document.getElementById("menu-button");
const mobileMenu = document.getElementById("mobile-menu");
const backToTop = document.getElementById("back-to-top");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
}

const storedTheme = localStorage.getItem("portfolio-theme");
const preferredTheme = "dark";
setTheme(storedTheme || preferredTheme);

themeToggle.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

function closeMobileMenu() {
  menuButton.classList.remove("active");
  mobileMenu.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

menuButton.addEventListener("click", () => {
  const willOpen = !mobileMenu.classList.contains("open");
  menuButton.classList.toggle("active", willOpen);
  mobileMenu.classList.toggle("open", willOpen);
  menuButton.setAttribute("aria-expanded", String(willOpen));
  document.body.classList.toggle("menu-open", willOpen);
});

mobileMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMobileMenu));
window.addEventListener("resize", () => { if (window.innerWidth > 1024) closeMobileMenu(); });

function handleScroll() {
  const scrollY = window.scrollY;
  header.classList.toggle("scrolled", scrollY > 30);
  backToTop.classList.toggle("visible", scrollY > 600);

  let current = "home";
  sections.forEach(section => {
    if (scrollY >= section.offsetTop - 160) current = section.id;
  });
  navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -45px" });
  revealElements.forEach(element => revealObserver.observe(element));
} else {
  revealElements.forEach(element => element.classList.add("revealed"));
}

const counters = document.querySelectorAll("[data-count]");
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const element = entry.target;
    const target = Number(element.dataset.count);
    const suffix = element.dataset.suffix || "";
    const duration = 1200;
    const start = performance.now();
    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(element);
  });
}, { threshold: .5 });
counters.forEach(counter => counterObserver.observe(counter));

const roles = ["Angular applications", "secure REST APIs", "Kotlin Multiplatform apps", "SSR and SEO performance", "production-ready systems"];
const typedRole = document.getElementById("typed-role");
let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = true;

function typeRole() {
  const word = roles[roleIndex];
  if (deleting) {
    charIndex--;
    typedRole.textContent = word.slice(0, Math.max(charIndex, 0));
    if (charIndex <= 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 250);
      return;
    }
    setTimeout(typeRole, 35);
  } else {
    const nextWord = roles[roleIndex];
    charIndex++;
    typedRole.textContent = nextWord.slice(0, charIndex);
    if (charIndex >= nextWord.length) {
      deleting = true;
      setTimeout(typeRole, 1500);
      return;
    }
    setTimeout(typeRole, 65);
  }
}
setTimeout(typeRole, 1500);

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const projectCount = document.getElementById("project-count");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    let visible = 0;
    projectCards.forEach(card => {
      const categories = card.dataset.category.split(" ");
      const show = filter === "all" || categories.includes(filter);
      card.classList.toggle("hidden", !show);
      if (show) visible++;
    });
    projectCount.textContent = `${visible} project${visible === 1 ? "" : "s"}`;
  });
});

const dialog = document.getElementById("project-dialog");
const dialogClose = document.getElementById("dialog-close");
const dialogBack = document.getElementById("dialog-back");
const dialogContact = document.getElementById("dialog-contact");
const dialogImage = document.getElementById("dialog-image");
const dialogType = document.getElementById("dialog-type");
const dialogTitle = document.getElementById("dialog-title");
const dialogSummary = document.getElementById("dialog-summary");
const dialogChallenge = document.getElementById("dialog-challenge");
const dialogSolution = document.getElementById("dialog-solution");
const dialogContributions = document.getElementById("dialog-contributions");
const dialogTech = document.getElementById("dialog-tech");

function closeProjectDialog() { dialog.close(); }
function openProjectDialog(key) {
  const project = projectData[key];
  if (!project) return;
  dialogImage.src = project.image;
  dialogImage.alt = `${project.title} project preview`;
  dialogType.textContent = project.type;
  dialogTitle.textContent = project.title;
  dialogSummary.textContent = project.summary;
  dialogChallenge.textContent = project.challenge;
  dialogSolution.textContent = project.solution;
  dialogContributions.replaceChildren(...project.contributions.map(item => {
    const li = document.createElement("li"); li.textContent = item; return li;
  }));
  dialogTech.replaceChildren(...project.tech.map(item => {
    const span = document.createElement("span"); span.textContent = item; return span;
  }));
  dialog.showModal();
}

document.querySelectorAll(".project-open").forEach(button => button.addEventListener("click", event => {
  openProjectDialog(event.currentTarget.closest(".project-card").dataset.project);
}));
dialogClose.addEventListener("click", closeProjectDialog);
dialogBack.addEventListener("click", closeProjectDialog);
dialogContact.addEventListener("click", closeProjectDialog);
dialog.addEventListener("click", event => { if (event.target === dialog) closeProjectDialog(); });

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const errorMessages = {
  valueMissing: "This field is required.",
  typeMismatch: "Please enter a valid email address.",
  tooShort: "Please provide a little more detail."
};

function validateField(field) {
  const error = field.parentElement.querySelector(".field-error");
  field.classList.remove("invalid");
  error.textContent = "";
  if (field.validity.valid) return true;
  field.classList.add("invalid");
  const key = Object.keys(errorMessages).find(name => field.validity[name]);
  error.textContent = errorMessages[key] || "Please check this field.";
  return false;
}

contactForm.querySelectorAll("input, textarea").forEach(field => {
  field.addEventListener("blur", () => validateField(field));
  field.addEventListener("input", () => { if (field.classList.contains("invalid")) validateField(field); });
});

contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const fields = [...contactForm.querySelectorAll("input, textarea")];
  const valid = fields.map(validateField).every(Boolean);
  if (!valid) {
    formStatus.textContent = "Please correct the highlighted fields.";
    formStatus.style.color = "var(--danger)";
    fields.find(field => !field.validity.valid)?.focus();
    return;
  }
  const formData = new FormData(contactForm);
  const subject = encodeURIComponent(formData.get("subject"));
  const body = encodeURIComponent(`Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`);
  formStatus.textContent = "Opening your email application…";
  formStatus.style.color = "var(--accent)";
  window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
});

document.getElementById("current-year").textContent = new Date().getFullYear();
