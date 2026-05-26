/**
 * Katakumi Portfolio — Vanilla JS application state & UI
 */

// ---------------------------------------------------------------------------
// Initial data (rendered dynamically to DOM)
// ---------------------------------------------------------------------------

const INITIAL_STATS = [
  { value: 3, suffix: "+", label: "Projects Completed" },
];

const CAPABILITIES = [
  {
    id: "html",
    icon: "fa-brands fa-html5",
    title: "HTML",
    description:
      "Structuring semantic, accessible pages with clean markup that forms the foundation of every web project.",
    wide: false,
  },
  {
    id: "css",
    icon: "fa-brands fa-css3-alt",
    title: "CSS",
    description:
      "Styling responsive layouts, animations, and polished interfaces with flexbox, grid, and modern CSS.",
    wide: false,
  },
  {
    id: "python",
    icon: "fa-brands fa-python",
    title: "PYTHON",
    description:
      "Building scripts and applications for automation, data handling, and backend logic with readable code.",
    wide: false,
  },
  {
    id: "java",
    icon: "fa-brands fa-java",
    title: "JAVA",
    description:
      "Developing object-oriented programs with strong typing, clean architecture, and cross-platform portability.",
    wide: false,
  },
  {
    id: "php",
    icon: "fa-brands fa-php",
    title: "PHP",
    description:
      "Building dynamic server-side pages, handling forms, and connecting web apps to databases with PHP.",
    wide: false,
  },
];

const PROJECTS = [
  {
    id: "hjy-trucking",
    title: "HJY Trucking Services",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "web",
    image: "images/login neg.png",
    description:
      "A trucking company website with a secure login flow, service pages, and a clean interface for customers to learn about fleet services and get in touch.",
    repoUrl: "https://github.com/katakumidesu/HJY-Trucking-Services",
  },
  {
    id: "purrfect-paws",
    title: "Purrfect Paws",
    tags: ["PHP", "CSS", "JavaScript"],
    category: "web",
    image: "images/dashboard.png",
    description:
      "A pet-care admin dashboard with charts, activity tracking, and a dark UI built to manage stocks",
    repoUrl: "https://github.com/katakumidesu/Purrfect-Paws",
  },
  {
    id: "t-quest",
    title: "T-Quest",
    tags: ["Laravel"],
    category: "app",
    image: "images/mobile.png",
    description:
      "A task marketplace where users can post jobs or find work to do, with separate flows for posting and browsing tasks on mobile-friendly screens.",
    repoUrl: "https://github.com/katakumidesu/mobileeeee",
  },
];

const CREDENTIALS = [
  { title: "Java Fundamentals", issuer: "Computer Programming 2 - SY 23-24", date: "2024" }
];

const SOCIAL_LINKS = [
  { id: "facebook", icon: "fa-brands fa-facebook", label: "Facebook", href: "https://facebook.com/alec.jaraula" },
  { id: "instagram", icon: "fa-brands fa-instagram", label: "Instagram", href: "https://instagram.com/katakumidesu" },
  { id: "github", icon: "fa-brands fa-github", label: "GitHub", href: "https://github.com/katakumidesu" },
  { id: "linkedin", icon: "fa-brands fa-linkedin-in", label: "LinkedIn", href: "https://www.linkedin.com/in/alec-jude-jaraula-9607b4368/" },
  { id: "dribbble", icon: "fa-brands fa-dribbble", label: "Dribbble", href: "https://dribbble.com/Katakumi" },
];

const FOOTER_NAV = [
  { label: "About Me", section: "about" },
  { label: "Project Portfolio", section: "projects" },
  { label: "Technical Skills", section: "skills" },
  { label: "Certifications", section: "credentials" },
];

const PORTFOLIO_FILTERS = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "app", label: "App" },
];

const SECTIONS = ["hero", "about", "skills", "projects", "credentials", "contact"];

// ---------------------------------------------------------------------------
// Application state (in-memory + optional localStorage for messages)
// ---------------------------------------------------------------------------

const STORAGE_KEY = "katakumi_messages";

const state = {
  /** 'scroll' = full page sections | 'single' = one section visible */
  navMode: "scroll",
  activeSection: "hero",
  portfolioFilter: "all",
  projectsPageSize: 4,
  projectsVisibleCount: 4,
  menuOpen: false,
  modalProjectId: null,
  messages: loadMessages(),
  statsAnimated: false,
};

function loadMessages() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveMessages() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.messages));
  } catch {
    /* ignore quota errors */
  }
}

// ---------------------------------------------------------------------------
// DOM references
// ---------------------------------------------------------------------------

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const els = {
  header: $("#header"),
  mainNav: $("#main-nav"),
  navOverlay: $("#nav-overlay"),
  menuToggle: $("#menu-toggle"),
  aboutStats: $("#about-stats"),
  capabilitiesGrid: $("#capabilities-grid"),
  portfolioFilters: $("#portfolio-filters"),
  projectsGrid: $("#projects-grid"),
  loadMoreBtn: $("#load-more-btn"),
  credentialsGrid: $("#credentials-grid"),
  heroSocials: $("#hero-socials"),
  contactSocials: $("#contact-socials"),
  footerSocials: $("#footer-socials"),
  footerNavLinks: $("#footer-nav-links"),
  contactForm: $("#contact-form"),
  copyEmailBtn: $("#copy-email-btn"),
  emailPill: $("#email-pill"),
  projectModal: $("#project-modal"),
  modalContent: $("#modal-content"),
  toast: $("#toast"),
};

// ---------------------------------------------------------------------------
// Render functions
// ---------------------------------------------------------------------------

function renderStats() {
  els.aboutStats.innerHTML = INITIAL_STATS.map(
    (s) => `
    <div class="stat" data-stat-value="${s.value}" data-stat-suffix="${s.suffix}">
      <div class="stat__value" aria-live="polite">0${s.suffix}</div>
      <div class="stat__label">${s.label}</div>
    </div>
  `
  ).join("");
}

function renderCapabilities() {
  els.capabilitiesGrid.innerHTML = CAPABILITIES.map(
    (cap) => `
    <article class="capability-card${cap.wide ? " capability-card--wide" : ""}" role="listitem">
      <i class="${cap.icon} capability-card__icon" aria-hidden="true"></i>
      <i class="${cap.icon} capability-card__watermark" aria-hidden="true"></i>
      <h3 class="capability-card__title">${cap.title}</h3>
      <p class="capability-card__desc">${cap.description}</p>
    </article>
  `
  ).join("");
}

function renderPortfolioFilters() {
  els.portfolioFilters.innerHTML = PORTFOLIO_FILTERS.map(
    (f) => `
    <button
      type="button"
      class="filter-tab${state.portfolioFilter === f.id ? " filter-tab--active" : ""}"
      data-filter="${f.id}"
      role="tab"
      aria-selected="${state.portfolioFilter === f.id}"
    >${f.label}</button>
  `
  ).join("");
}

function getFilteredProjects() {
  if (state.portfolioFilter === "all") return PROJECTS;
  return PROJECTS.filter((p) => p.category === state.portfolioFilter);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getVisibleProjects() {
  return getFilteredProjects().slice(0, state.projectsVisibleCount);
}

function renderProjectSourceLink(project, className = "project-card__source") {
  if (!project.repoUrl) return "";
  return `
    <a
      href="${escapeHtml(project.repoUrl)}"
      class="${className}"
      target="_blank"
      rel="noopener noreferrer"
    >
      <i class="fa-brands fa-github" aria-hidden="true"></i>
      View Source
    </a>
  `;
}

function renderProjects() {
  const filtered = getFilteredProjects();
  const visible = getVisibleProjects();

  els.projectsGrid.innerHTML = visible
    .map(
      (p) => `
    <article class="project-card" role="listitem" data-project-id="${escapeHtml(p.id)}">
      <button type="button" class="project-card__media" data-open-project="${escapeHtml(p.id)}" aria-label="View ${escapeHtml(p.title)} details">
        <img class="project-card__image" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} preview" loading="lazy" />
      </button>
      <div class="project-card__body">
        <div class="project-card__tags">
          ${p.tags.map((t) => `<span class="project-card__tag">${escapeHtml(t)}</span>`).join("")}
        </div>
        <h3 class="project-card__title">${escapeHtml(p.title)}</h3>
        <p class="project-card__desc">${escapeHtml(p.description || "")}</p>
        <div class="project-card__footer">
          ${renderProjectSourceLink(p)}
        </div>
      </div>
    </article>
  `
    )
    .join("");

  const hasMore = visible.length < filtered.length;
  els.loadMoreBtn.classList.toggle("hidden", !hasMore);
}

function renderCredentials() {
  els.credentialsGrid.innerHTML = CREDENTIALS.map(
    (c) => `
    <article class="credential-card" role="listitem">
      <div class="credential-card__badge" aria-hidden="true">
        <i class="fa-solid fa-award"></i>
      </div>
      <div>
        <h3 class="credential-card__title">${c.title}</h3>
        <p class="credential-card__subtitle">${c.issuer} • ${c.date}</p>
      </div>
    </article>
  `
  ).join("");
}

function renderSocialLinks(container, includeAll = true) {
  const links = includeAll ? SOCIAL_LINKS : SOCIAL_LINKS;
  container.innerHTML = links
    .map(
      (s) => `
    <a href="${s.href}" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="${s.label}">
      <i class="${s.icon}" aria-hidden="true"></i>
    </a>
  `
    )
    .join("");
}

function renderFooterNav() {
  els.footerNavLinks.innerHTML = FOOTER_NAV.map(
    (item) => `
    <li><a href="#${item.section}" data-nav="${item.section}">${item.label}</a></li>
  `
  ).join("");
}

function renderModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  els.modalContent.innerHTML = `
    <img class="modal__image" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" />
    <div class="modal__tags">
      ${project.tags.map((t) => `<span class="project-card__tag">${escapeHtml(t)}</span>`).join("")}
    </div>
    <h2 class="modal__title" id="modal-title">${escapeHtml(project.title)}</h2>
    <p class="modal__desc">${escapeHtml(project.description || "")}</p>
    <div class="modal__actions">
      ${renderProjectSourceLink(project, "btn btn--outline modal__source")}
    </div>
  `;
}

// ---------------------------------------------------------------------------
// Navigation & view switching
// ---------------------------------------------------------------------------

function setActiveNav(sectionId) {
  state.activeSection = sectionId;
  $$(".nav__link").forEach((link) => {
    link.classList.toggle("nav__link--active", link.dataset.nav === sectionId);
  });
}

function navigateToSection(sectionId, { smooth = true } = {}) {
  if (!SECTIONS.includes(sectionId)) return;

  setActiveNav(sectionId);
  closeMobileMenu();

  if (state.navMode === "single") {
    $$(".view-section").forEach((sec) => {
      const isActive = sec.dataset.section === sectionId;
      sec.classList.toggle("view-section--active", isActive);
      sec.classList.toggle("hidden", !isActive);
    });
    window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    return;
  }

  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
  }
}

function initNavMode() {
  /* Default: scroll layout (matches Visily mockup). Toggle body class for single-view mode. */
  document.body.classList.add("view-mode--scroll");

  if (state.navMode === "single") {
    document.body.classList.remove("view-mode--scroll");
    document.body.classList.add("view-mode--single");
    $$(".view-section").forEach((sec) => {
      const isHero = sec.dataset.section === "hero";
      sec.classList.toggle("view-section--active", isHero);
      if (!isHero) sec.classList.add("hidden");
    });
  }
}

function setupScrollSpy() {
  if (state.navMode !== "scroll") return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.dataset.section);
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );

  $$(".view-section").forEach((sec) => observer.observe(sec));
}

function setupHeaderScroll() {
  const onScroll = () => {
    els.header.classList.toggle("header--scrolled", window.scrollY > 20);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// ---------------------------------------------------------------------------
// Mobile menu
// ---------------------------------------------------------------------------

function openMobileMenu() {
  state.menuOpen = true;
  els.mainNav.classList.add("nav--open");
  els.menuToggle.classList.add("hamburger--open");
  els.menuToggle.setAttribute("aria-expanded", "true");
  els.navOverlay.classList.remove("hidden");
  els.navOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeMobileMenu() {
  state.menuOpen = false;
  els.mainNav.classList.remove("nav--open");
  els.menuToggle.classList.remove("hamburger--open");
  els.menuToggle.setAttribute("aria-expanded", "false");
  els.navOverlay.classList.add("hidden");
  els.navOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function toggleMobileMenu() {
  if (state.menuOpen) closeMobileMenu();
  else openMobileMenu();
}

// ---------------------------------------------------------------------------
// Stats count-up animation
// ---------------------------------------------------------------------------

function animateStats() {
  if (state.statsAnimated) return;
  state.statsAnimated = true;

  $$(".stat", els.aboutStats).forEach((statEl) => {
    const target = parseInt(statEl.dataset.statValue, 10);
    const suffix = statEl.dataset.statSuffix || "";
    const valueEl = $(".stat__value", statEl);
    const duration = 1200;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      valueEl.textContent = `${current}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  });
}

function setupStatsObserver() {
  const aboutSection = $("#about");
  if (!aboutSection) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) animateStats();
    },
    { threshold: 0.3 }
  );
  observer.observe(aboutSection);
}

// ---------------------------------------------------------------------------
// Portfolio filter & load more
// ---------------------------------------------------------------------------

function setPortfolioFilter(filterId) {
  state.portfolioFilter = filterId;
  state.projectsVisibleCount = state.projectsPageSize;
  renderPortfolioFilters();
  renderProjects();
}

function loadMoreProjects() {
  state.projectsVisibleCount += state.projectsPageSize;
  renderProjects();
}

// ---------------------------------------------------------------------------
// Modal
// ---------------------------------------------------------------------------

function openModal(projectId) {
  state.modalProjectId = projectId;
  renderModal(projectId);
  els.projectModal.classList.remove("hidden");
  els.projectModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  state.modalProjectId = null;
  els.projectModal.classList.add("hidden");
  els.projectModal.setAttribute("aria-hidden", "true");
  if (!state.menuOpen) document.body.style.overflow = "";
}

// ---------------------------------------------------------------------------
// Toast
// ---------------------------------------------------------------------------

let toastTimer = null;

function showToast(message, duration = 3500) {
  els.toast.textContent = message;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.add("hidden");
  }, duration);
}

// ---------------------------------------------------------------------------
// Contact form validation & submit
// ---------------------------------------------------------------------------

const validators = {
  fullName: (v) => (v.trim().length >= 2 ? "" : "Please enter your full name."),
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Please enter a valid email address.",
  subject: (v) => (v.trim().length >= 3 ? "" : "Please enter a subject."),
  message: (v) => (v.trim().length >= 10 ? "" : "Message must be at least 10 characters."),
};

function validateField(name, value) {
  const fn = validators[name];
  return fn ? fn(value) : "";
}

function setFieldError(name, message) {
  const input = els.contactForm.elements[name];
  const errorEl = $(`[data-error="${name}"]`, els.contactForm);
  if (!input || !errorEl) return;

  if (message) {
    input.classList.add("invalid");
    errorEl.textContent = message;
    errorEl.classList.remove("hidden");
  } else {
    input.classList.remove("invalid");
    errorEl.classList.add("hidden");
  }
}

function validateForm(formData) {
  let valid = true;
  Object.keys(validators).forEach((name) => {
    const msg = validateField(name, formData.get(name) || "");
    setFieldError(name, msg);
    if (msg) valid = false;
  });
  return valid;
}

function handleContactSubmit(e) {
  e.preventDefault();
  const formData = new FormData(els.contactForm);

  if (!validateForm(formData)) return;

  const entry = {
    id: `msg-${Date.now()}`,
    fullName: formData.get("fullName").trim(),
    email: formData.get("email").trim(),
    subject: formData.get("subject").trim(),
    message: formData.get("message").trim(),
    submittedAt: new Date().toISOString(),
  };

  state.messages.push(entry);
  saveMessages();
  els.contactForm.reset();
  Object.keys(validators).forEach((name) => setFieldError(name, ""));
  showToast("Message sent! I'll get back to you within 24 hours.");
}

// ---------------------------------------------------------------------------
// Copy email
// ---------------------------------------------------------------------------

async function copyEmail() {
  const email = "alec321x@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    els.emailPill.classList.add("email-pill--copied");
    showToast("Email copied to clipboard!");
    setTimeout(() => els.emailPill.classList.remove("email-pill--copied"), 2000);
  } catch {
    showToast(email);
  }
}

// ---------------------------------------------------------------------------
// Event delegation & bindings
// ---------------------------------------------------------------------------

function bindEvents() {
  document.addEventListener("click", (e) => {
    const navTarget = e.target.closest("[data-nav]");
    if (navTarget) {
      e.preventDefault();
      navigateToSection(navTarget.dataset.nav);
      return;
    }

    const filterBtn = e.target.closest("[data-filter]");
    if (filterBtn) {
      setPortfolioFilter(filterBtn.dataset.filter);
      return;
    }

    if (e.target.closest(".project-card__source")) {
      return;
    }

    const openProjectBtn = e.target.closest("[data-open-project]");
    if (openProjectBtn) {
      openModal(openProjectBtn.dataset.openProject);
      return;
    }

    if (e.target.closest("[data-close-modal]")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeMobileMenu();
    }

    const openProjectBtn = e.target.closest("[data-open-project]");
    if (openProjectBtn && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openModal(openProjectBtn.dataset.openProject);
    }
  });

  els.menuToggle.addEventListener("click", toggleMobileMenu);
  els.navOverlay.addEventListener("click", closeMobileMenu);
  els.loadMoreBtn.addEventListener("click", loadMoreProjects);
  els.contactForm.addEventListener("submit", handleContactSubmit);
  els.copyEmailBtn.addEventListener("click", copyEmail);

  els.contactForm.addEventListener(
    "blur",
    (e) => {
      if (!e.target.name || !validators[e.target.name]) return;
      const msg = validateField(e.target.name, e.target.value);
      setFieldError(e.target.name, msg);
    },
    true
  );

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && state.menuOpen) closeMobileMenu();
  });
}

// ---------------------------------------------------------------------------
// Initialize
// ---------------------------------------------------------------------------

function init() {
  renderStats();
  renderCapabilities();
  renderPortfolioFilters();
  renderProjects();
  renderCredentials();
  renderSocialLinks(els.heroSocials);
  renderSocialLinks(els.contactSocials);
  renderSocialLinks(els.footerSocials);
  renderFooterNav();

  initNavMode();
  setupScrollSpy();
  setupHeaderScroll();
  setupStatsObserver();
  bindEvents();

  setActiveNav("hero");
}

init();
