document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      const isOpen = navLinks.classList.contains("active");
      hamburger.setAttribute("aria-expanded", isOpen);
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }

  const navbar = document.querySelector(".navbar");
  if (navbar) {
    const onScroll = () => {
      if (window.scrollY > 10) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
});

/* === FLOATING BACK-TO-TOP BUTTON & GLOBAL TOAST NOTIFICATION === */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Floating Back-to-Top Button
  const topBtn = document.createElement("button");
  topBtn.id = "back-to-top-btn";
  topBtn.innerHTML = "&#8593;";
  topBtn.title = "Back to Top";
  document.body.appendChild(topBtn);

  window.addEventListener("scroll", () => {
    if (window.scrollY > 280) {
      topBtn.classList.add("show");
    } else {
      topBtn.classList.remove("show");
    }
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 2. Global Toast Notification Helper
  const toast = document.createElement("div");
  toast.id = "ee-toast-box";
  document.body.appendChild(toast);

  window.showToast = function (msg, type = "success") {
    toast.textContent = msg;
    toast.className = type === "error" ? "error show" : "show";
    setTimeout(() => {
      toast.classList.remove("show");
    }, 3200);
  };
});

/* === SCROLL REVEAL OBSERVER === */
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll(
    ".category-card, .event-card, .step, .faq-item, .cta-banner, .section-title, .section-subtitle, .contact-card, .booking-card"
  );

  targets.forEach((el, index) => {
    el.classList.add("reveal-item");
    // Cards ko thora staggered (baari-baari) delay dene ke liye
    el.style.transitionDelay = `${(index % 4) * 90}ms`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
});
