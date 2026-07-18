/* =========================================================
   Nimbus — main.js
   Vanilla JS modules (IIFE):
     - LoadingScreen
     - StickyHeader
     - MobileMenu
     - SmoothScroll
     - ActiveNavHighlight
     - ScrollProgress
     - BackToTop
     - ScrollReveal
     - Counters
     - ContactForm
     - NewsletterForm
     - FooterYear
   ========================================================= */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ---------- Loading screen ---------- */
const LoadingScreen = (() => {
  const loader = $("#loader");
  if (!loader) return;
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("is-hidden");
      loader.setAttribute("aria-hidden", "true");
    }, 500);
  });
})();

/* ---------- Sticky header ---------- */
const StickyHeader = (() => {
  const header = $("#header");
  if (!header) return;
  const ON_SCROLL = 24;
  const update = () => header.classList.toggle("is-scrolled", window.scrollY > ON_SCROLL);
  update();
  window.addEventListener("scroll", update, { passive: true });
})();

/* ---------- Mobile menu ---------- */
const MobileMenu = (() => {
  const btn = $("#hamburger");
  const nav = $("#nav");
  if (!btn || !nav) return;

  const close = () => {
    nav.classList.remove("is-open");
    btn.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
  };

  const open = () => {
    nav.classList.add("is-open");
    btn.classList.add("is-open");
    btn.setAttribute("aria-expanded", "true");
    btn.setAttribute("aria-label", "Close menu");
  };

  const toggle = () => {
    const isOpen = nav.classList.contains("is-open");
    if (isOpen) close();
    else open();
  };

  btn.addEventListener("click", toggle);

  // Close on link click
  $$(".nav__link", nav).forEach((link) =>
    link.addEventListener("click", close)
  );

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      close();
      btn.focus();
    }
  });

  // Reset on resize to desktop
  const desktopMQ = window.matchMedia("(min-width: 768px)");
  desktopMQ.addEventListener("change", (e) => { if (e.matches) close(); });

  return { close };
})();

/* ---------- Smooth scroll (anchor links) ---------- */
const SmoothScroll = (() => {
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      // Move focus for a11y without jumping the view
      setTimeout(() => {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }, 600);
    });
  });
})();

/* ---------- Active nav highlight ---------- */
const ActiveNavHighlight = (() => {
  const links = $$(".nav__link");
  if (!links.length) return;
  const sections = links
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  const setActive = (id) => {
    links.forEach((l) =>
      l.classList.toggle(
        "is-active",
        l.getAttribute("href") === `#${id}`
      )
    );
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));
})();

/* ---------- Scroll progress bar ---------- */
const ScrollProgress = (() => {
  const bar = $("#scrollProgress");
  if (!bar) return;
  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = `${pct}%`;
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
})();

/* ---------- Back to top ---------- */
const BackToTop = (() => {
  const btn = $("#toTop");
  if (!btn) return;
  const SHOW_AT = 600;
  const update = () =>
    btn.classList.toggle("is-visible", window.scrollY > SHOW_AT);
  update();
  window.addEventListener("scroll", update, { passive: true });
  btn.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );
})();

/* ---------- Scroll reveal (Intersection Observer) ---------- */
const ScrollReveal = (() => {
  const items = $$(".reveal");
  if (!items.length) return;

  // Apply staggered delay within a grid
  $$(".features__grid, .services__grid, .work__grid, .testimonials__grid, .stats, .hero__stats")
    .forEach((grid) => {
      [...grid.children].forEach((child, i) => {
        if (child.classList.contains("reveal")) {
          child.setAttribute("data-delay", String(Math.min(i + 1, 6)));
        }
      });
    });

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  items.forEach((el) => observer.observe(el));
})();

/* ---------- Animated counters ---------- */
const Counters = (() => {
  const nums = $$("[data-count]");
  if (!nums.length) return;

  const animate = (el) => {
    const target = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || "";
    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3);
      const value = Math.round(target * eased);
      el.textContent = `${value}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = `${target}${suffix}`;
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );

  nums.forEach((n) => observer.observe(n));
})();

/* ---------- Contact form validation ---------- */
const ContactForm = (() => {
  const form = $("#contactForm");
  if (!form) return;

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validators = {
    name: (v) => (v.trim().length >= 2 ? "" : "Please enter your name."),
    email: (v) => (emailRe.test(v.trim()) ? "" : "Enter a valid email address."),
    budget: (v) => (v ? "" : "Please select a budget range."),
    message: (v) =>
      v.trim().length >= 10 ? "" : "Tell us a bit more (10+ characters).",
  };

  const showError = (field, msg) => {
    const wrap = field.closest(".field");
    const errorEl = wrap?.querySelector(".field__error");
    if (errorEl) errorEl.textContent = msg;
    wrap?.classList.toggle("field--invalid", Boolean(msg));
    field.setAttribute("aria-invalid", Boolean(msg).toString());
  };

  const validateField = (field) => {
    const fn = validators[field.name];
    if (!fn) return true;
    const msg = fn(field.value);
    showError(field, msg);
    return !msg;
  };

  // Validate on blur + clear errors on input
  $$("input, select, textarea", form).forEach((field) => {
    if (!validators[field.name]) return;
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.closest(".field")?.classList.contains("field--invalid")) {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    Object.keys(validators).forEach((name) => {
      const field = form.elements[name];
      if (field && !validateField(field)) valid = false;
    });

    const success = $("#formSuccess");
    if (!valid) {
      const firstInvalid = form.querySelector(".field--invalid input, .field--invalid select, .field--invalid textarea");
      firstInvalid?.focus();
      return;
    }

    // Simulate async submit
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = "Sending…";
    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = original;
      form.reset();
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => (success.hidden = true), 5000);
      }
    }, 900);
  });
})();

/* ---------- Newsletter form ---------- */
const NewsletterForm = (() => {
  const form = $("#newsForm");
  if (!form) return;
  const email = $("#news-email");
  const errorEl = $("#news-error");
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!emailRe.test(email.value.trim())) {
      errorEl.textContent = "Enter a valid email address.";
      email.setAttribute("aria-invalid", "true");
      email.focus();
      return;
    }
    errorEl.textContent = "";
    email.setAttribute("aria-invalid", "false");
    const btn = form.querySelector("button");
    const original = btn.innerHTML;
    btn.innerHTML = "✓";
    email.value = "";
    setTimeout(() => (btn.innerHTML = original), 1800);
  });
})();

/* ---------- Footer year ---------- */
const FooterYear = (() => {
  const el = $("#year");
  if (el) el.textContent = new Date().getFullYear();
})();
