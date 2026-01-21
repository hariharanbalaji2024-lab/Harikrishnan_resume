// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// Global variables
let currentSection = "home";
let isAnimating = false;
let sections = ["home", "experience", "skills", "projects", "contact"];
let currentSectionIndex = 0;

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  console.log("Cinematic Portfolio Loaded!");

  initializePage();
  createCurrencyAnimation();
  setupEventListeners();
  setupScrollNavigation();
  animateHeroSection();
  setupSkillAnimations();
});

// Initialize page state
function initializePage() {
  // Show home section
  document.getElementById("home").classList.add("active");

  // Update progress indicator
  updateProgressIndicator();

  // Set initial background
  document.body.style.backgroundColor = document
    .getElementById("home")
    .getAttribute("data-bg-color");
}

// Create floating currency animation
function createCurrencyAnimation() {
  const container = document.querySelector(".currency-flow");
  if (!container) return;

  const currencies = ["$", "¥", "€", "£", "₩", "₹", "TWD", "KRW"];

  for (let i = 0; i < 20; i++) {
    const symbol = document.createElement("div");
    symbol.className = "currency-symbol";
    symbol.textContent =
      currencies[Math.floor(Math.random() * currencies.length)];
    symbol.style.position = "absolute";
    symbol.style.left = `${Math.random() * 100}%`;
    symbol.style.top = `${Math.random() * 100}%`;
    symbol.style.fontSize = `${Math.random() * 24 + 16}px`;
    symbol.style.opacity = Math.random() * 0.5 + 0.3;
    symbol.style.color = "#00b4d8";
    symbol.style.fontWeight = "bold";
    symbol.style.zIndex = "1";
    container.appendChild(symbol);

    // Animate symbol
    gsap.to(symbol, {
      duration: Math.random() * 10 + 10,
      x: `+=${Math.random() * 200 - 100}`,
      y: `+=${Math.random() * 200 - 100}`,
      rotation: Math.random() * 360,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }
}

// Setup all event listeners
function setupEventListeners() {
  // Menu toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const navOverlay = document.querySelector(".nav-overlay");
  const closeNav = document.querySelector(".close-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      openNavigation();
    });
  }

  if (closeNav) {
    closeNav.addEventListener("click", function () {
      closeNavigation();
    });
  }

  // Navigation links
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = this.getAttribute("data-target");
      navigateToSection(target);
      closeNavigation();
    });
  });

  // Header scroll effect
  window.addEventListener("scroll", function () {
    const header = document.querySelector(".main-header");
    if (window.scrollY > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Form submission
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      showNotification("Message sent successfully!");
      contactForm.reset();
    });
  }
}

// Open navigation overlay
function openNavigation() {
  const navOverlay = document.querySelector(".nav-overlay");
  const navItems = document.querySelectorAll(".nav-item");

  navOverlay.classList.add("active");
  document.body.style.overflow = "hidden";

  // Animate nav items
  gsap.to(navOverlay, {
    duration: 0.6,
    opacity: 1,
    ease: "power2.out",
  });

  navItems.forEach((item, index) => {
    gsap.to(item, {
      duration: 0.8,
      delay: index * 0.1,
      opacity: 1,
      y: 0,
      ease: "power3.out",
    });
  });
}

// Close navigation overlay
function closeNavigation() {
  const navOverlay = document.querySelector(".nav-overlay");
  const navItems = document.querySelectorAll(".nav-item");

  navItems.forEach((item) => {
    gsap.to(item, {
      duration: 0.3,
      opacity: 0,
      y: 20,
      ease: "power2.in",
    });
  });

  gsap.to(navOverlay, {
    duration: 0.4,
    delay: 0.2,
    opacity: 0,
    ease: "power2.in",
    onComplete: () => {
      navOverlay.classList.remove("active");
      document.body.style.overflow = "auto";
    },
  });
}

// Navigate to specific section
function navigateToSection(sectionId) {
  if (isAnimating || currentSection === sectionId) return;

  isAnimating = true;
  const currentIndex = sections.indexOf(currentSection);
  const targetIndex = sections.indexOf(sectionId);

  // Page transition animation
  const transition = document.querySelector(".page-transition");
  const tl = gsap.timeline({
    onComplete: () => {
      switchSection(sectionId);
      isAnimating = false;
    },
  });

  tl.to(transition, {
    duration: 0.3,
    opacity: 1,
    ease: "power2.in",
  }).to(transition, {
    duration: 0.3,
    delay: 0.1,
    opacity: 0,
    ease: "power2.out",
  });

  // Update current section
  currentSection = sectionId;
  currentSectionIndex = targetIndex;
}

// Switch sections with animation
function switchSection(sectionId) {
  // Hide all sections
  document.querySelectorAll(".section").forEach((section) => {
    section.classList.remove("active");
    gsap.to(section, {
      duration: 0.3,
      opacity: 0,
      y: 20,
      ease: "power2.in",
    });
  });

  // Show target section
  const targetSection = document.getElementById(sectionId);
  targetSection.classList.add("active");

  // Animate in
  gsap.fromTo(
    targetSection,
    { opacity: 0, y: 20 },
    {
      duration: 0.8,
      delay: 0.2,
      opacity: 1,
      y: 0,
      ease: "power3.out",
    },
  );

  // Update background color
  const bgColor = targetSection.getAttribute("data-bg-color");
  gsap.to("body", {
    duration: 0.8,
    backgroundColor: bgColor,
    ease: "power2.inOut",
  });

  // Update progress indicator
  updateProgressIndicator();

  // Animate section content
  animateSectionContent(sectionId);
}

// Setup scroll-based navigation
function setupScrollNavigation() {
  let scrollTimeout;

  window.addEventListener(
    "wheel",
    function (e) {
      if (isAnimating) return;

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(function () {
        if (e.deltaY > 0) {
          // Scroll down - go to next section
          if (currentSectionIndex < sections.length - 1) {
            navigateToSection(sections[currentSectionIndex + 1]);
          }
        } else {
          // Scroll up - go to previous section
          if (currentSectionIndex > 0) {
            navigateToSection(sections[currentSectionIndex - 1]);
          }
        }
      }, 100);
    },
    { passive: true },
  );

  // Touch events for mobile
  let touchStartY = 0;

  document.addEventListener(
    "touchstart",
    function (e) {
      touchStartY = e.touches[0].clientY;
    },
    { passive: true },
  );

  document.addEventListener(
    "touchend",
    function (e) {
      if (isAnimating) return;

      const touchEndY = e.changedTouches[0].clientY;
      const diff = touchStartY - touchEndY;

      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          // Swipe up - next section
          if (currentSectionIndex < sections.length - 1) {
            navigateToSection(sections[currentSectionIndex + 1]);
          }
        } else {
          // Swipe down - previous section
          if (currentSectionIndex > 0) {
            navigateToSection(sections[currentSectionIndex - 1]);
          }
        }
      }
    },
    { passive: true },
  );
}

// Animate hero section content
function animateHeroSection() {
  const heroLines = document.querySelectorAll(".hero-title .line");
  const heroSubtitle = document.querySelector(".hero-subtitle");
  const heroStats = document.querySelectorAll(".stat");

  // Animate hero lines
  heroLines.forEach((line, index) => {
    gsap.fromTo(
      line,
      { opacity: 0, y: 30 },
      {
        duration: 1,
        delay: index * 0.2,
        opacity: 1,
        y: 0,
        ease: "power3.out",
      },
    );
  });

  // Animate subtitle
  gsap.fromTo(
    heroSubtitle,
    { opacity: 0, y: 20 },
    {
      duration: 0.8,
      delay: 0.8,
      opacity: 1,
      y: 0,
      ease: "power2.out",
    },
  );

  // Animate stats
  heroStats.forEach((stat, index) => {
    gsap.fromTo(
      stat,
      { opacity: 0, scale: 0.8 },
      {
        duration: 0.6,
        delay: 1.2 + index * 0.1,
        opacity: 1,
        scale: 1,
        ease: "back.out(1.7)",
      },
    );
  });

  // Animate stat numbers
  heroStats.forEach((stat) => {
    const numberElement = stat.querySelector(".stat-number");
    const target = parseFloat(numberElement.getAttribute("data-target"));

    gsap.to(numberElement, {
      duration: 2,
      delay: 1.5,
      innerText: target,
      snap: { innerText: 0.1 },
      ease: "power2.out",
      modifiers: {
        innerText: (value) => {
          if (target === 99.9) {
            return parseFloat(value).toFixed(1) + "%";
          } else {
            return Math.floor(value) + (target === 50 ? "+" : "%");
          }
        },
      },
    });
  });
}

// Setup skill animations
function setupSkillAnimations() {
  const skillItems = document.querySelectorAll(".skill-item");

  skillItems.forEach((item) => {
    const level = item.getAttribute("data-level");
    const skillBar = item.querySelector(".skill-level");

    // Set skill bar width
    skillBar.style.width = level + "%";

    // Animate on scroll
    ScrollTrigger.create({
      trigger: item,
      start: "top 80%",
      onEnter: () => {
        gsap.fromTo(
          skillBar,
          { width: 0 },
          {
            duration: 1.5,
            width: level + "%",
            ease: "power2.out",
          },
        );
      },
    });
  });
}

// Animate section content on entry
function animateSectionContent(sectionId) {
  const section = document.getElementById(sectionId);

  switch (sectionId) {
    case "experience":
      animateExperienceCards();
      break;
    case "skills":
      setupSkillAnimations();
      animateSkillCategories();
      break;
    case "projects":
      animateProjectCards();
      break;
    case "contact":
      animateContactItems();
      break;
  }
}

// Animate experience cards
function animateExperienceCards() {
  const cards = document.querySelectorAll(".experience-card");

  cards.forEach((card, index) => {
    gsap.fromTo(
      card,
      { opacity: 0, y: 30 },
      {
        duration: 0.8,
        delay: index * 0.2,
        opacity: 1,
        y: 0,
        ease: "power3.out",
      },
    );
  });
}

// Animate skill categories
function animateSkillCategories() {
  const categories = document.querySelectorAll(".skill-category");

  categories.forEach((category, index) => {
    gsap.fromTo(
      category,
      { opacity: 0, x: -30 },
      {
        duration: 0.8,
        delay: index * 0.2,
        opacity: 1,
        x: 0,
        ease: "power3.out",
      },
    );
  });
}

// Animate project cards
function animateProjectCards() {
  const cards = document.querySelectorAll(".project-card");

  cards.forEach((card, index) => {
    gsap.fromTo(
      card,
      { opacity: 0, y: 30 },
      {
        duration: 0.8,
        delay: index * 0.15,
        opacity: 1,
        y: 0,
        ease: "power3.out",
      },
    );
  });
}

// Animate contact items
function animateContactItems() {
  const items = document.querySelectorAll(".contact-item");

  items.forEach((item, index) => {
    gsap.fromTo(
      item,
      { opacity: 0, x: -30 },
      {
        duration: 0.6,
        delay: index * 0.1,
        opacity: 1,
        x: 0,
        ease: "power3.out",
      },
    );
  });
}

// Update progress indicator
function updateProgressIndicator() {
  const progressFill = document.querySelector(".progress-fill");
  const currentPage = document.querySelector(".current-page");

  if (progressFill && currentPage) {
    const progress = ((currentSectionIndex + 1) / sections.length) * 100;

    gsap.to(progressFill, {
      duration: 0.5,
      height: progress + "%",
      ease: "power2.out",
    });

    currentPage.textContent = (currentSectionIndex + 1)
      .toString()
      .padStart(2, "0");
  }
}

// Show notification
function showNotification(message) {
  const notification = document.createElement("div");
  notification.className = "notification";
  notification.textContent = message;
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #00b4d8;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease forwards";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Add CSS for notification animation
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Keyboard navigation
document.addEventListener("keydown", function (e) {
  if (isAnimating) return;

  switch (e.key) {
    case "ArrowDown":
      e.preventDefault();
      if (currentSectionIndex < sections.length - 1) {
        navigateToSection(sections[currentSectionIndex + 1]);
      }
      break;
    case "ArrowUp":
      e.preventDefault();
      if (currentSectionIndex > 0) {
        navigateToSection(sections[currentSectionIndex - 1]);
      }
      break;
    case "Home":
      e.preventDefault();
      navigateToSection("home");
      break;
    case "End":
      e.preventDefault();
      navigateToSection("contact");
      break;
  }
});
