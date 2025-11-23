document.addEventListener("DOMContentLoaded", () => {
  // Dynamic year in footer
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Navbar toggle (mobile)
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    // Close nav when clicking a link (mobile UX)
    navLinks.addEventListener("click", (e) => {
      if (e.target.tagName.toLowerCase() === "a") {
        navLinks.classList.remove("open");
      }
    });
  }

  // Theme toggle (dark / light)
  const body = document.body;
  const themeToggle = document.querySelector(".theme-toggle");
  const themeIcon = document.querySelector(".theme-icon");

  const setTheme = (mode) => {
    if (!body) return;
    if (mode === "light") {
      body.classList.add("theme-light");
      body.classList.remove("theme-dark");
      if (themeIcon) themeIcon.textContent = "🌙"; // show moon (go back to dark)
    } else {
      body.classList.add("theme-dark");
      body.classList.remove("theme-light");
      if (themeIcon) themeIcon.textContent = "☀️"; // show sun (go to light)
    }
    try {
      localStorage.setItem("ek-theme", mode);
    } catch {
      // ignore if storage not available
    }
  };

  // Load stored theme or default to dark
  let storedTheme = null;
  try {
    storedTheme = localStorage.getItem("ek-theme");
  } catch {
    storedTheme = null;
  }
  setTheme(storedTheme === "light" ? "light" : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = body.classList.contains("theme-light");
      setTheme(isLight ? "dark" : "light");
    });
  }

  // Portfolio filter logic with smooth transitions
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".portfolio-card");

  const animateFilter = (filter) => {
    cards.forEach((card) => {
      const category = card.dataset.category;
      const shouldShow = filter === "all" || filter === category;

      if (shouldShow) {
        card.style.display = "block";
        // force reflow so transition works after display change
        void card.offsetWidth;
        card.classList.remove("filter-hide");
        card.classList.add("filter-show");
      } else {
        card.classList.remove("filter-show");
        card.classList.add("filter-hide");
        // after animation, remove from layout
        setTimeout(() => {
          if (card.classList.contains("filter-hide")) {
            card.style.display = "none";
          }
        }, 220);
      }
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      // Active state
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Animate cards
      animateFilter(filter);
    });
  });

  // Initial state
  animateFilter("all");

  // Video modal logic
  const modal = document.getElementById("videoModal");
  const iframe = document.getElementById("videoFrame");
  const playButtons = document.querySelectorAll(".play-btn");

  const openModal = (videoUrl) => {
    if (!modal || !iframe) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    iframe.src = `${videoUrl}?autoplay=1`;
  };

  const closeModal = () => {
    if (!modal || !iframe) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    iframe.src = "";
  };

  playButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const video = btn.dataset.video;
      if (video) {
        openModal(video);
      }
    });
  });

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-close-modal")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });
  }

  // Scroll reveal animations
  const revealSelector =
    ".hero-content, .hero-card, .section-header, .portfolio-card, .about-content, .contact-content";
  const revealElements = document.querySelectorAll(revealSelector);

  // Add base reveal class
  revealElements.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    // Fallback: show everything if IntersectionObserver not supported
    revealElements.forEach((el) => el.classList.add("visible"));
  }
});
