/* ==========================================================================
   Lumen Studio — script.js
   Vanilla JS · no dependencies
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /* ------------------------------------------------------------------ *
   * 1. Header + mobile navigation
   * ------------------------------------------------------------------ */
  const header = $("#site-header");
  const menuToggle = $("#menu-toggle");
  const nav = $("#primary-nav");

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const closeMenu = () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("menu-open");
  };

  const openMenu = () => {
    nav.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
    document.body.classList.add("menu-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    isOpen ? closeMenu() : openMenu();
  });

  $$("a", nav).forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("click", (event) => {
    if (nav.classList.contains("is-open") && !nav.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });

  /* ------------------------------------------------------------------ *
   * 2. Reveal on scroll
   * ------------------------------------------------------------------ */
  const revealElements = $$(".reveal");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------ *
   * 3. Animated stat counters
   * ------------------------------------------------------------------ */
  const counters = $$("[data-count]");

  const animateCounter = (el) => {
    const target = Number(el.dataset.count) || 0;
    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => counterObserver.observe(el));
  } else {
    counters.forEach(animateCounter);
  }

  /* ------------------------------------------------------------------ *
   * 4. Hero stage parallax
   * ------------------------------------------------------------------ */
  const stage = $("#hero-stage");

  if (stage && !prefersReducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    stage.addEventListener("pointermove", (event) => {
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      stage.style.setProperty("--mx", `${(x * 30).toFixed(1)}px`);
      stage.style.setProperty("--my", `${(y * 30).toFixed(1)}px`);
    });

    stage.addEventListener("pointerleave", () => {
      stage.style.setProperty("--mx", "0px");
      stage.style.setProperty("--my", "0px");
    });
  }

  /* ------------------------------------------------------------------ *
   * 5. Project filtering
   * ------------------------------------------------------------------ */
  const filterButtons = $$(".filter-btn");
  const projectCards = $$(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);

        if (matches && !prefersReducedMotion && typeof card.animate === "function") {
          card.animate(
            [
              { opacity: 0, transform: "translateY(18px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 420, easing: "cubic-bezier(0.22, 0.75, 0.2, 1)" }
          );
        }
      });
    });
  });

  /* ------------------------------------------------------------------ *
   * 6. Project case-study dialog
   * ------------------------------------------------------------------ */
  const projects = {
    onda: {
      title: "Onda",
      meta: "Brand identity · 2026",
      desc: "Onda makes sparkling water with real fruit and nothing to hide. We rebuilt the brand around the feeling of the first sip on a hot afternoon — a bright, wobbly wordmark, a sun-drenched palette and cans designed to be lined up on a table, not hidden in a fridge. Packaging, tone of voice and a launch campaign followed.",
      results: [
        ["+38%", "Retail sell-through in 12 weeks"],
        ["3 wks", "From first workshop to shelf-ready"],
        ["11", "SKUs rolled out across Europe"],
        ["2", "Design awards shortlisted"],
      ],
      tags: ["Strategy", "Identity", "Packaging", "Art direction"],
    },
    nightbloom: {
      title: "Nightbloom",
      meta: "Digital flagship · 2025",
      desc: "A rare-houseplant shop with a cult following and a website that didn't do it justice. We designed and built a moonlit digital flagship: slow, editorial product pages, a care-finder that matches plants to light and lifestyle, and a checkout that stays out of the way. Dark, lush and quietly dramatic.",
      results: [
        ["+64%", "Conversion rate year on year"],
        ["−41%", "Checkout drop-off"],
        ["2.3×", "Average session length"],
        ["0.9s", "Largest contentful paint"],
      ],
      tags: ["UX / UI", "Art direction", "E-commerce", "Design system"],
    },
    kinetic: {
      title: "Kinetic",
      meta: "Motion identity · 2026",
      desc: "Kinetic is a three-day festival where sound, light and movement share a stage. We built an identity that refuses to sit still: a striped, pulsing wordmark, a generative poster system that changes every hour, and broadcast idents that bend between sets. Every touchpoint moves — because the brand does too.",
      results: [
        ["180+", "Unique poster permutations"],
        ["42", "Screen & stage assets"],
        ["4.6M", "Social impressions in launch week"],
        ["100%", "Ticket sell-out in year one"],
      ],
      tags: ["Motion system", "Generative design", "Campaign", "Sound"],
    },
    atlas: {
      title: "Atlas Coffee",
      meta: "Brand & packaging · 2025",
      desc: "Atlas roasts single-origin coffee in small batches, with a map on every bag and a story behind every farm. We created a warm, confident identity that feels like a well-travelled notebook: a custom serif wordmark, colour-coded origins and packaging that tells you exactly where your morning came from.",
      results: [
        ["+52%", "Subscription sign-ups"],
        ["9", "Origin collections designed"],
        ["+27%", "Gift-set revenue"],
        ["18%", "Higher repeat purchase"],
      ],
      tags: ["Naming", "Identity", "Packaging", "Voice"],
    },
    fieldnote: {
      title: "Fieldnote",
      meta: "Product design · 2026",
      desc: "Fieldnote is a pocket journal for collecting places: trails, cafés, swimming spots, detours. We designed the full product experience — from a map-first home screen to a one-thumb note composer and a shareable year-in-places recap — with an interface calm enough to use outdoors in bright sun.",
      results: [
        ["4.8★", "App Store rating at launch"],
        ["68%", "Week-four retention"],
        ["120k", "Notes written in first quarter"],
        ["5", "Platforms & contexts tested"],
      ],
      tags: ["Product strategy", "UX / UI", "Prototyping", "Design system"],
    },
    vela: {
      title: "Vela",
      meta: "Title sequence · 2024",
      desc: "Vela is a six-part documentary about the people who work the sea after dark. We designed and animated the main titles: a giant, shifting serif that catches light like a sail, drifting over a horizon line that resets every episode. Paired with an original score and a restrained, cinematic palette.",
      results: [
        ["6", "Episodes titled & animated"],
        ["2", "International festival selections"],
        ["1", "Title-design nomination"],
        ["4 wks", "Full design & production"],
      ],
      tags: ["Title design", "3D & 2D motion", "Compositing", "Sound"],
    },
  };

  const dialog = $("#project-dialog");
  const dialogArt = $("#dialog-art");
  const dialogMeta = $("#dialog-meta");
  const dialogTitle = $("#dialog-title");
  const dialogDesc = $("#dialog-desc");
  const dialogResults = $("#dialog-results");
  const dialogTags = $("#dialog-tags");
  const dialogClose = $("#dialog-close");
  let lastFocusedCard = null;

  const openProject = (card) => {
    const data = projects[card.dataset.project];
    if (!data || !dialog) return;

    lastFocusedCard = card;
    const art = $(".project-art", card);

    dialogArt.innerHTML = art ? art.innerHTML : "";
    dialogMeta.textContent = data.meta;
    dialogTitle.textContent = data.title;
    dialogDesc.textContent = data.desc;

    dialogResults.innerHTML = data.results
      .map(
        ([value, label]) =>
          `<div class="dialog-result"><strong>${value}</strong><span>${label}</span></div>`
      )
      .join("");

    dialogTags.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join("");

    document.body.classList.add("modal-open");
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    dialogClose.focus();
  };

  const closeProject = () => {
    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      document.body.classList.remove("modal-open");
    }
  };

  projectCards.forEach((card) => {
    card.addEventListener("click", () => openProject(card));
  });

  dialogClose.addEventListener("click", closeProject);

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeProject();
  });

  dialog.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    if (lastFocusedCard) lastFocusedCard.focus();
  });

  /* ------------------------------------------------------------------ *
   * 7. Testimonial slider
   * ------------------------------------------------------------------ */
  const quoteSlides = $$(".quote-slide");
  const quoteCount = $("#quote-count");
  const quotePrev = $("#quote-prev");
  const quoteNext = $("#quote-next");
  const quoteStage = $("#quote-stage");
  let quoteIndex = 0;
  let quoteTimer = null;

  const showQuote = (index) => {
    quoteIndex = (index + quoteSlides.length) % quoteSlides.length;

    quoteSlides.forEach((slide, i) => {
      const active = i === quoteIndex;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });

    quoteCount.textContent = `${String(quoteIndex + 1).padStart(2, "0")} / ${String(quoteSlides.length).padStart(2, "0")}`;
  };

  const stopQuotes = () => {
    if (quoteTimer) {
      window.clearInterval(quoteTimer);
      quoteTimer = null;
    }
  };

  const startQuotes = () => {
    if (prefersReducedMotion || quoteSlides.length < 2) return;
    stopQuotes();
    quoteTimer = window.setInterval(() => showQuote(quoteIndex + 1), 7000);
  };

  if (quoteSlides.length) {
    showQuote(0);
    startQuotes();

    quotePrev.addEventListener("click", () => {
      showQuote(quoteIndex - 1);
      startQuotes();
    });

    quoteNext.addEventListener("click", () => {
      showQuote(quoteIndex + 1);
      startQuotes();
    });

    if (quoteStage) {
      quoteStage.addEventListener("mouseenter", stopQuotes);
      quoteStage.addEventListener("mouseleave", startQuotes);
      quoteStage.addEventListener("focusin", stopQuotes);
      quoteStage.addEventListener("focusout", startQuotes);
    }
  }

  /* ------------------------------------------------------------------ *
   * 8. Contact form validation
   * ------------------------------------------------------------------ */
  const form = $("#contact-form");
  const submitBtn = $("#submit-btn");
  const submitLabel = $(".btn-label", submitBtn);
  const formStatus = $("#form-status");

  const fields = {
    name: {
      el: $("#name"),
      validate: (value) => {
        if (!value.trim()) return "Please tell us your name.";
        if (value.trim().length < 2) return "That name looks a little short.";
        return "";
      },
    },
    email: {
      el: $("#email"),
      validate: (value) => {
        if (!value.trim()) return "We need an email to reply.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) return "That email doesn't look quite right.";
        return "";
      },
    },
    projectType: {
      el: $("#project-type"),
      validate: (value) => (value ? "" : "Pick the service that fits best."),
    },
    budget: {
      el: $("#budget"),
      validate: (value) => (value ? "" : "Choose a ballpark range."),
    },
    message: {
      el: $("#message"),
      validate: (value) => {
        if (!value.trim()) return "A sentence or two is plenty.";
        if (value.trim().length < 10) return "Tell us a little more (10+ characters).";
        return "";
      },
    },
  };

  const setFieldError = (key, message) => {
    const field = fields[key];
    const wrapper = field.el.closest(".field");
    const errorEl = $(`#${field.el.id}-error`);

    wrapper.classList.toggle("has-error", Boolean(message));
    if (errorEl) errorEl.textContent = message || "";
    field.el.setAttribute("aria-invalid", String(Boolean(message)));
  };

  const validateField = (key) => {
    const field = fields[key];
    const message = field.validate(field.el.value);
    setFieldError(key, message);
    return !message;
  };

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    const eventName = field.el.tagName === "SELECT" ? "change" : "input";
    field.el.addEventListener(eventName, () => {
      if (field.el.closest(".field").classList.contains("has-error")) {
        validateField(key);
      }
    });
    field.el.addEventListener("blur", () => validateField(key));
  });

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      formStatus.textContent = "";

      const keys = Object.keys(fields);
      const results = keys.map((key) => validateField(key));
      const firstInvalid = keys.find((_, index) => !results[index]);

      if (firstInvalid) {
        fields[firstInvalid].el.focus();
        return;
      }

      const firstName = fields.name.el.value.trim().split(/\s+/)[0];
      const originalLabel = submitLabel.textContent;

      submitBtn.disabled = true;
      submitLabel.textContent = "Sending…";
      formStatus.textContent = "";

      window.setTimeout(() => {
        submitBtn.disabled = false;
        submitLabel.textContent = originalLabel;
        form.reset();
        keys.forEach((key) => setFieldError(key, ""));
        formStatus.textContent = `Thanks, ${firstName}! Your note is ready — this demo doesn't send email, so reach us directly at hello@lumen.studio.`;
      }, 900);
    });
  }

  /* ------------------------------------------------------------------ *
   * 9. Studio local time + footer year
   * ------------------------------------------------------------------ */
  const timeEl = $("#studio-time");
  const yearEl = $("#year");

  const updateTime = () => {
    if (!timeEl) return;
    try {
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Madrid",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZoneName: "short",
      }).format(new Date());
      timeEl.textContent = formatted.replace("GMT+1", "CET").replace("GMT+2", "CEST");
      timeEl.setAttribute("datetime", new Date().toISOString());
    } catch {
      timeEl.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }
  };

  updateTime();
  window.setInterval(updateTime, 20000);

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
