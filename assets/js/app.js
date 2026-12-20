/**
 * RootUp.dev - Interactive & Motion Controller (Bilingual ID / EN)
 * Eloqwnt-inspired editorial choreography: scroll progress bar, masked split-word
 * reveals, kinetic rolling-text magnetic buttons, sliding hero tab indicator,
 * pauseable marquee ticker, interactive editorial solutions list, pointer-tracked
 * showcase hover pills, smooth parallax frames, and grid-animated FAQ accordion.
 */

(function () {
  "use strict";

  const DATA = window.ROOTUP_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "rootup_lang";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  let currentLang = getInitialLang();
  let currentFilter = null;
  let homeDemoCategory = null;
  let activeHeroTab = "company-profile";
  let activeSolutionIdx = 0;
  let marqueePaused = prefersReducedMotion;
  let heroAutoTimer = null;
  let heroUserInteracted = false;

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "id" || urlLang === "en") return urlLang;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") return saved;
    } catch (_) {}
    return "id";
  }

  function setLang(lang) {
    if (lang !== "id" && lang !== "en") return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
    document.documentElement.lang = lang;
    applyTranslations();
    renderDynamicPageSections();
    updateLangButtons();
    updateWhatsAppLinks();
    enhanceMotionPrimitives();
  }

  function t(path) {
    const parts = path.split(".");
    let obj = DATA.i18n[currentLang];
    for (let i = 0; i < parts.length; i++) {
      if (obj && Object.prototype.hasOwnProperty.call(obj, parts[i])) {
        obj = obj[parts[i]];
      } else {
        return "";
      }
    }
    return obj;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildWhatsAppUrl(customText) {
    const msg = customText || t("whatsappPrefill");
    return "https://wa.me/" + DATA.config.whatsappNumber + "?text=" + encodeURIComponent(msg);
  }

  function updateWhatsAppLinks() {
    const url = buildWhatsAppUrl();
    document.querySelectorAll("[data-wa-link]").forEach(function (el) {
      el.setAttribute("href", url);
    });
  }

  function updateLangButtons() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      const btnLang = btn.getAttribute("data-lang-btn");
      btn.setAttribute("aria-pressed", btnLang === currentLang ? "true" : "false");
    });
  }

  function updateSeoMeta(opts) {
    if (!opts) return;
    if (opts.title) document.title = opts.title;

    var setMeta = function (selector, value) {
      if (!value) return;
      var el = document.querySelector(selector);
      if (el) el.setAttribute("content", value);
    };

    setMeta('meta[name="description"]', opts.description);
    setMeta('meta[property="og:title"]', opts.title);
    setMeta('meta[property="og:description"]', opts.description);
    setMeta('meta[name="twitter:title"]', opts.title);
    setMeta('meta[name="twitter:description"]', opts.description);
    setMeta('meta[property="og:locale"]', currentLang === "en" ? "en_US" : "id_ID");

    if (opts.canonical) {
      var canonicalEl = document.querySelector('link[rel="canonical"]');
      if (canonicalEl) canonicalEl.setAttribute("href", opts.canonical);
      setMeta('meta[property="og:url"]', opts.canonical);
    }

    if (opts.image) {
      setMeta('meta[property="og:image"]', opts.image);
      setMeta('meta[name="twitter:image"]', opts.image);
    }
  }

  function applyTranslations() {
    const pageKey = document.body.getAttribute("data-page") || "home";
    const metaTitle = t("meta." + pageKey + "Title");
    const metaDesc = t("meta." + pageKey + "Desc");
    updateSeoMeta({ title: metaTitle, description: metaDesc });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (typeof val === "string" && val.length > 0) {
        // Store raw label before kinetic/split enhancements touch innerHTML
        el.removeAttribute("data-split-done");
        el.removeAttribute("data-roll-done");
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = t(key);
      if (typeof val === "string" && val.length > 0) {
        el.setAttribute("placeholder", val);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      const val = t(key);
      if (typeof val === "string" && val.length > 0) {
        el.setAttribute("aria-label", val);
      }
    });

    const footerTagline = document.getElementById("footer-tagline-text");
    if (footerTagline) {
      footerTagline.textContent = DATA.config.tagline[currentLang];
    }
  }

  /* ========================================================================
     Shared Header, Scroll Progress Bar, Footer & Floating WhatsApp CTA
     ======================================================================== */
  function renderChrome() {
    const pageKey = document.body.getAttribute("data-page") || "home";
    const headerMount = document.getElementById("site-header-mount");
    const footerMount = document.getElementById("site-footer-mount");

    const useCleanUrls =
      window.location.protocol !== "file:" &&
      window.location.hostname !== "127.0.0.1" &&
      window.location.hostname !== "localhost";

    const CLEAN_PAGE_MAP = {
      "index.html": "/",
      "projects.html": "/demo",
      "services.html": "/pricelist",
      "about.html": "/tim",
      "contact.html": "/kontak",
      "project-detail.html": "/demo-detail"
    };

    const pageHref = function (file) {
      if (!useCleanUrls) return file;
      return CLEAN_PAGE_MAP[file.toLowerCase()] || "/" + file.replace(/\.html$/i, "");
    };

    const navItems = [
      { key: "home", mobileKey: "mobileHome", href: pageHref("index.html") },
      { key: "projects", mobileKey: "mobileProjects", href: pageHref("projects.html") },
      { key: "services", mobileKey: "mobileServices", href: pageHref("services.html") },
      { key: "about", mobileKey: "mobileAbout", href: pageHref("about.html") },
      { key: "contact", mobileKey: "mobileContact", href: pageHref("contact.html") }
    ];

    const desktopNavItems = navItems.filter(function (item) {
      return item.key !== "contact";
    });

    const bottomIcons = {
      home:
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5"/><path d="M9.5 21v-6h5v6"/>' +
        "</svg>",
      projects:
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="M10.2 8.2l4.3 2.5-4.3 2.5V8.2z"/>' +
        "</svg>",
      services:
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 12l10 5 10-5"/><path d="M2 17l10 5 10-5"/>' +
        "</svg>",
      about:
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="3.5"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.5a3.5 3.5 0 0 1 0 6.8"/>' +
        "</svg>",
      contact:
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>' +
        "</svg>"
    };

    const monogramSvg =
      '<svg class="brand-monogram" viewBox="0 0 58 69" fill="none" aria-hidden="true">' +
      '<rect x="0" y="10" width="13" height="59" fill="currentColor"/>' +
      '<path d="M18 0H58V37H45V13H18V0Z" fill="currentColor"/>' +
      '<path d="M18 26H33L58 54V64H45L18 33V26Z" fill="currentColor"/>' +
      '<rect x="18" y="51" width="11" height="11" fill="currentColor"/>' +
      "</svg>";

    const waIconSvg =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>' +
      "</svg>";

    if (headerMount) {
      const desktopLinks = desktopNavItems
        .map(function (item) {
          const isCurrent =
            pageKey === item.key || (pageKey === "detail" && item.key === "projects");
          return (
            '<li><a class="nav-link" href="' +
            item.href +
            '"' +
            (isCurrent ? ' aria-current="page"' : "") +
            ' data-i18n="nav.' +
            item.key +
            '"></a></li>'
          );
        })
        .join("");

      const mobileDrawerLinks = navItems
        .map(function (item) {
          const isCurrent =
            pageKey === item.key || (pageKey === "detail" && item.key === "projects");
          return (
            '<li><a class="mobile-nav-link" href="' +
            item.href +
            '"' +
            (isCurrent ? ' aria-current="page"' : "") +
            '><span data-i18n="nav.' +
            item.key +
            '"></span><span class="mobile-nav-arrow" aria-hidden="true">&#8599;</span></a></li>'
          );
        })
        .join("");

      const hamburgerSvg =
        '<svg class="nav-toggle-icon nav-toggle-icon--menu" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
        '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>' +
        "</svg>" +
        '<svg class="nav-toggle-icon nav-toggle-icon--close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
        '<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>' +
        "</svg>";

      headerMount.innerHTML =
        '<div class="scroll-progress" aria-hidden="true"><div class="scroll-progress-bar" id="scroll-progress-bar"></div></div>' +
        '<a class="skip-link" href="#main-content" data-i18n="nav.skip"></a>' +
        '<header class="site-header" id="site-header">' +
        '  <div class="wrap nav-inner">' +
        '    <a class="brand-mark" href="' + pageHref("index.html") + '" aria-label="RootUp.dev Home">' +
        monogramSvg +
        '      <span class="brand-text">' +
        '        <span class="brand-name">' +
        escapeHtml(DATA.config.brandName) +
        '<span class="brand-suffix">' +
        escapeHtml(DATA.config.brandSuffix || "") +
        "</span></span>" +
        "      </span>" +
        "    </a>" +
        '    <div class="nav-right">' +
        '      <nav aria-label="Primary">' +
        '        <ul class="nav-links">' +
        desktopLinks +
        "        </ul>" +
        "      </nav>" +
        '      <div class="nav-actions">' +
        '        <a class="nav-cta" href="#" target="_blank" rel="noopener noreferrer" data-wa-link>' +
        waIconSvg +
        '          <span class="nav-cta-desktop" data-i18n="nav.cta"></span>' +
        '          <span class="nav-cta-mobile" data-i18n="nav.ctaShort"></span>' +
        "        </a>" +
        '        <button type="button" class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Buka menu navigasi">' +
        hamburgerSvg +
        "        </button>" +
        "      </div>" +
        "    </div>" +
        "  </div>" +
        "</header>" +
        '<div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">' +
        '  <nav aria-label="Navigasi mobile">' +
        '    <ul class="mobile-nav-list">' +
        mobileDrawerLinks +
        "    </ul>" +
        "  </nav>" +
        '  <div class="mobile-drawer-footer">' +
        '    <a class="btn btn-primary" style="width:100%;" href="#" target="_blank" rel="noopener noreferrer" data-wa-link data-i18n="ctaBand.whatsappBtn"></a>' +
        "  </div>" +
        "</div>";
    }

    if (footerMount) {
      const footerLinks = navItems
        .map(function (item) {
          return (
            '<li><a href="' +
            item.href +
            '" data-i18n="nav.' +
            item.key +
            '"></a></li>'
          );
        })
        .join("");

      const socialLinks = DATA.config.socials
        .map(function (s) {
          if (s.href) {
            return (
              '<li><a href="' +
              escapeHtml(s.href) +
              '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(s.label) +
              "</a></li>"
            );
          }
          return '<li style="font-size:var(--text-small);color:var(--ink-on-dark-muted);">' + escapeHtml(s.label) + "</li>";
        })
        .join("");

      footerMount.innerHTML =
        '<footer class="site-footer">' +
        '  <div class="wrap">' +
        '    <div class="footer-grid">' +
        "      <div>" +
        '        <div class="footer-brand-name">' +
        monogramSvg +
        "<span>" +
        escapeHtml(DATA.config.brandName) +
        '<span class="brand-suffix">' +
        escapeHtml(DATA.config.brandSuffix || "") +
        "</span></span></div>" +
        '        <p class="footer-tagline" id="footer-tagline-text">' +
        escapeHtml(DATA.config.tagline[currentLang]) +
        "</p>" +
        '        <p class="footer-tagline">' +
        escapeHtml(DATA.config.location) +
        "</p>" +
        "      </div>" +
        "      <div>" +
        '        <h2 class="footer-heading" data-i18n="footer.navHeading"></h2>' +
        '        <ul class="footer-links">' +
        footerLinks +
        "        </ul>" +
        "      </div>" +
        "      <div>" +
        '        <h2 class="footer-heading" data-i18n="footer.contactHeading"></h2>' +
        '        <ul class="footer-links">' +
        '          <li><a href="#" target="_blank" rel="noopener noreferrer" data-wa-link style="display:inline-flex;align-items:center;gap:0.45rem;">' +
        waIconSvg +
        "<span>WhatsApp</span></a></li>" +
        '          <li><a href="mailto:' +
        escapeHtml(DATA.config.email) +
        '">' +
        escapeHtml(DATA.config.email) +
        "</a></li>" +
        socialLinks +
        "        </ul>" +
        "      </div>" +
        "    </div>" +
        '    <div class="footer-bottom">' +
        "      <span>&copy; " +
        new Date().getFullYear() +
        " " +
        escapeHtml(DATA.config.brandName) +
        escapeHtml(DATA.config.brandSuffix || "") +
        '. <span data-i18n="footer.rights"></span></span>' +
        '      <div class="footer-bottom-meta">' +
        '        <span data-i18n="footer.builtNote"></span>' +
        '        <div class="lang-switch lang-switch-footer" role="group" aria-label="Language Switcher">' +
        '          <button type="button" class="lang-btn" data-lang-btn="id" aria-pressed="true">ID</button>' +
        '          <span class="lang-sep" aria-hidden="true">/</span>' +
        '          <button type="button" class="lang-btn" data-lang-btn="en" aria-pressed="false">EN</button>' +
        "        </div>" +
        "      </div>" +
        "    </div>" +
        "  </div>" +
        "</footer>" +
        '<a class="wa-float" href="#" target="_blank" rel="noopener noreferrer" data-wa-link aria-label="Chat via WhatsApp">' +
        waIconSvg +
        '<span data-i18n="footer.floatWa"></span>' +
        "</a>";
    }

    bindChromeEvents();
  }

  function bindChromeEvents() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-lang-btn"));
      });
    });

    const header = document.getElementById("site-header");
    const progressBar = document.getElementById("scroll-progress-bar");
    let ticking = false;
    let lastScrollY = Math.max(0, window.scrollY || window.pageYOffset || 0);

    if (header) {
      header.addEventListener("focusin", function () {
        header.classList.remove("is-hidden");
      });
    }

    const updateScrollEffects = function () {
      const scrollY = Math.max(0, window.scrollY || window.pageYOffset || 0);
      const drawerOpen = document.body.classList.contains("drawer-open");
      if (header) {
        header.classList.toggle("is-scrolled", scrollY > 18);
        const hasFocusInside = header.contains(document.activeElement);
        if (scrollY <= 100 || drawerOpen || hasFocusInside) {
          header.classList.remove("is-hidden");
        } else if (scrollY - lastScrollY > 6) {
          header.classList.add("is-hidden");
        } else if (lastScrollY - scrollY > 6) {
          header.classList.remove("is-hidden");
        }
      }
      lastScrollY = scrollY;
      const waFloat = document.querySelector(".wa-float");
      if (waFloat) {
        const isHome = document.body.getAttribute("data-page") === "home";
        const pastHero = !isHome || scrollY > 360;
        const ctaEl = document.querySelector(".cta-band");
        const footerEl = document.querySelector(".site-footer");
        const vh = window.innerHeight;
        const nearCta = Boolean(ctaEl && ctaEl.getBoundingClientRect().top < vh - 32);
        const nearFooter = Boolean(footerEl && footerEl.getBoundingClientRect().top < vh - 16);
        waFloat.classList.toggle("is-visible", pastHero && !nearCta && !nearFooter && !drawerOpen);
      }
      if (progressBar) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(1, Math.max(0, scrollY / docH)) : 0;
        progressBar.style.transform = "scaleX(" + pct.toFixed(4) + ")";
      }
      if (!prefersReducedMotion && window.innerWidth > 767) {
        const vh = window.innerHeight;
        document.querySelectorAll(".project-media-inner").forEach(function (el) {
          const rect = el.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < vh) {
            const centerRatio = (rect.top + rect.height / 2 - vh / 2) / vh;
            const shift = Math.max(-12, Math.min(12, centerRatio * -18));
            el.style.setProperty("--parallax-y", shift.toFixed(1) + "px");
          }
        });
        const wm = document.getElementById("kinetic-watermark");
        if (wm) {
          const sec = wm.parentElement;
          const rect = sec.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < vh) {
            const progress = (vh - rect.top) / (vh + rect.height);
            const xShift = -220 * progress;
            wm.style.setProperty("--wm-x", xShift.toFixed(1) + "px");
          }
        }
      }
      ticking = false;
    };

    const onScroll = function () {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollEffects);
        ticking = true;
      }
    };

    updateScrollEffects();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const toggleBtn = document.getElementById("nav-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (toggleBtn && drawer) {
      const setDrawer = function (open) {
        drawer.classList.toggle("is-open", open);
        drawer.setAttribute("aria-hidden", open ? "false" : "true");
        toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
        toggleBtn.setAttribute("aria-label", open ? t("nav.menuClose") : t("nav.menuOpen"));
        document.body.classList.toggle("drawer-open", open);
        document.body.style.overflow = open ? "hidden" : "";
        updateScrollEffects();
      };

      toggleBtn.addEventListener("click", function () {
        const isOpen = drawer.classList.contains("is-open");
        setDrawer(!isOpen);
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) {
          setDrawer(false);
          toggleBtn.focus();
        }
      });

      drawer.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          setDrawer(false);
        });
      });
    }
  }

  /* ========================================================================
     Eloqwnt Motion Primitives: Split-Word Reveal, Kinetic Rolling Buttons,
     Magnetic Pull, and Showcase Pointer Pill
     ======================================================================== */
  function enhanceSplitHeadings() {
    const isMobileLite = window.matchMedia && window.matchMedia("(max-width: 767px)").matches;
    document.querySelectorAll("[data-split-reveal]").forEach(function (el) {
      if (el.getAttribute("data-split-done") === "true") return;
      const text = el.textContent.trim();
      if (!text) return;

      if (prefersReducedMotion || isMobileLite) {
        el.setAttribute("data-split-done", "true");
        el.classList.add("is-inview");
        return;
      }

      const words = text.split(/\s+/);
      el.innerHTML = words
        .map(function (word, idx) {
          return (
            '<span class="split-word-mask"><span class="split-word-inner" style="--word-i:' +
            idx +
            '">' +
            escapeHtml(word) +
            "</span></span>"
          );
        })
        .join(" ");
      el.setAttribute("data-split-done", "true");
    });

    if (!prefersReducedMotion && !isMobileLite && "IntersectionObserver" in window) {
      const headingObs = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
              entry.target.classList.add("is-inview");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
      );
      document.querySelectorAll("[data-split-reveal]:not(.is-inview)").forEach(function (el) {
        // Hero headline reveal is synchronized with the preloader curtain exit via .hero-ready
        if (el.closest(".hero-cinema, .hero-editorial")) return;
        headingObs.observe(el);
      });
    } else {
      document.querySelectorAll("[data-split-reveal]").forEach(function (el) {
        el.classList.add("is-inview");
      });
    }
  }

  function enhanceKineticButtons() {
    if (!isFinePointer || prefersReducedMotion) return;
    document.querySelectorAll(".btn").forEach(function (btn) {
      if (btn.getAttribute("data-roll-done") === "true") return;
      if (btn.querySelector("svg")) return; // keep icon buttons clean
      const label = btn.textContent.trim();
      if (!label) return;

      btn.innerHTML =
        '<span class="btn-roll-wrap">' +
        '  <span class="btn-roll-primary">' + escapeHtml(label) + "</span>" +
        '  <span class="btn-roll-clone" aria-hidden="true">' + escapeHtml(label) + "</span>" +
        "</span>";
      btn.setAttribute("data-roll-done", "true");

      if (isFinePointer && !prefersReducedMotion && !btn.hasAttribute("data-mag-bound")) {
        btn.setAttribute("data-mag-bound", "true");
        btn.addEventListener("pointermove", function (e) {
          const rect = btn.getBoundingClientRect();
          const relX = (e.clientX - rect.left - rect.width / 2) / rect.width;
          const relY = (e.clientY - rect.top - rect.height / 2) / rect.height;
          btn.style.setProperty("--mx", (relX * 7).toFixed(1) + "px");
          btn.style.setProperty("--my", (relY * 5).toFixed(1) + "px");
        });
        btn.addEventListener("pointerleave", function () {
          btn.style.setProperty("--mx", "0px");
          btn.style.setProperty("--my", "0px");
        });
      }
    });
  }

  function bindShowcaseCursorPills() {
    if (!isFinePointer || prefersReducedMotion) return;
    document.querySelectorAll(".project-media").forEach(function (media) {
      if (media.hasAttribute("data-pill-bound")) return;
      media.setAttribute("data-pill-bound", "true");
      media.addEventListener("pointermove", function (e) {
        const rect = media.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        media.style.setProperty("--cx", x.toFixed(0) + "px");
        media.style.setProperty("--cy", y.toFixed(0) + "px");
        media.classList.add("is-hovering");
      });
      media.addEventListener("pointerleave", function () {
        media.classList.remove("is-hovering");
      });
    });
  }

  function initShowcaseVideos() {
    const wraps = document.querySelectorAll(".project-media-wrap");
    if (!wraps.length) return;

    const pauseTxt = currentLang === "id" ? "Jeda" : "Pause";
    const playTxt = currentLang === "id" ? "Putar" : "Play";

    wraps.forEach(function (wrap) {
      const video = wrap.querySelector("video.project-video");
      const btn = wrap.querySelector("[data-video-toggle]");
      if (!video || !btn) return;

      const syncBtn = function () {
        const isPaused = video.paused;
        btn.setAttribute("aria-pressed", isPaused ? "true" : "false");
        btn.textContent = isPaused ? playTxt : pauseTxt;
      };

      if (prefersReducedMotion) {
        video.pause();
        video.setAttribute("data-user-paused", "true");
      }
      syncBtn();

      if (!btn.hasAttribute("data-vid-bound")) {
        btn.setAttribute("data-vid-bound", "true");
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          if (video.paused) {
            video.removeAttribute("data-user-paused");
            video.play().catch(function () {});
          } else {
            video.setAttribute("data-user-paused", "true");
            video.pause();
          }
          syncBtn();
        });
        video.addEventListener("play", syncBtn);
        video.addEventListener("pause", syncBtn);
      }
    });

    const isMobileLite = window.matchMedia && window.matchMedia("(max-width: 767px)").matches;
    if (isMobileLite) {
      wraps.forEach(function (wrap) {
        const video = wrap.querySelector("video.project-video");
        if (video) {
          video.pause();
          video.setAttribute("preload", "none");
          video.setAttribute("data-user-paused", "true");
        }
      });
    }

    if (!prefersReducedMotion && !isMobileLite && "IntersectionObserver" in window) {
      const vidObs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            const vid = entry.target;
            if (entry.isIntersecting) {
              if (vid.getAttribute("data-user-paused") !== "true") {
                vid.play().catch(function () {});
              }
            } else if (!vid.paused) {
              vid.pause();
            }
          });
        },
        { threshold: 0.2 }
      );
      document.querySelectorAll("video.project-video").forEach(function (v) {
        vidObs.observe(v);
      });
    }
  }

  function initSmoothImages() {
    document.querySelectorAll("img.smooth-img").forEach(function (img) {
      const markDone = function () {
        img.classList.add("is-loaded");
        const frame = img.closest(".smooth-media-frame, .team-member-frame, .home-demo-media, .project-media");
        if (frame) frame.classList.add("is-img-ready");
      };
      if (img.complete && img.naturalWidth > 0) {
        markDone();
        return;
      }
      if (!img.hasAttribute("data-smooth-bound")) {
        img.setAttribute("data-smooth-bound", "true");
        img.addEventListener("load", markDone, { once: true });
        img.addEventListener("error", markDone, { once: true });
      }
    });
  }

  function enhanceMotionPrimitives() {
    enhanceSplitHeadings();
    enhanceKineticButtons();
    bindShowcaseCursorPills();
    initShowcaseVideos();
    initSmoothImages();
    initRevealObserver();
  }

  /* ========================================================================
     Crisp Live-Rendered UI Preview Frames
     ======================================================================== */
  function renderPreviewUi(type) {
    const isId = currentLang === "id";

    if (type === "pos") {
      return (
        '<div class="ui-frame ui-theme-pos" aria-label="Kedai Morva POS interface preview">' +
        '  <div class="ui-bar">' +
        '    <span class="ui-dots" aria-hidden="true"><span></span><span></span><span></span></span>' +
        '    <span class="ui-url">kasir.kedaimorva.demo</span>' +
        '    <span class="ui-pill">POS · QRIS</span>' +
        "  </div>" +
        '  <div class="ui-canvas">' +
        '    <div class="pos-stats">' +
        '      <div class="pos-stat"><span>' + (isId ? "Omzet Hari Ini" : "Today's Sales") + '</span><strong class="tabular">Rp 4.850.000</strong></div>' +
        '      <div class="pos-stat"><span>' + (isId ? "Transaksi" : "Orders") + '</span><strong class="tabular">68 ' + (isId ? "Nota" : "Bills") + "</strong></div>" +
        '      <div class="pos-stat is-alert"><span>' + (isId ? "Stok Menipis" : "Low Stock") + '</span><strong>2 ' + (isId ? "Item" : "Items") + "</strong></div>" +
        "    </div>" +
        '    <div class="pos-split">' +
        '      <div class="pos-items">' +
        '        <div class="pos-item is-active"><div class="pos-mini-img"><img src="demos/kopi-sanna-pos/images/kopi-aren.jpg" alt="Ilustrasi Es Kopi Susu" width="320" height="180" loading="lazy"></div><span class="pos-item-name">Es Kopi Susu</span><span class="pos-item-price tabular">Rp 24.000</span></div>' +
        '        <div class="pos-item is-active"><div class="pos-mini-img"><img src="demos/kopi-sanna-pos/images/pastry-bakery.jpg" alt="Ilustrasi Butter Croissant" width="320" height="180" loading="lazy"></div><span class="pos-item-name">Butter Croissant</span><span class="pos-item-price tabular">Rp 28.000</span></div>' +
        '        <div class="pos-item"><div class="pos-mini-img"><img src="demos/kopi-sanna-pos/images/matcha-latte.jpg" alt="Ilustrasi Matcha Oat Latte" width="320" height="180" loading="lazy"></div><span class="pos-item-name">Matcha Oat Latte</span><span class="pos-item-price tabular">Rp 32.000</span></div>' +
        '        <div class="pos-item"><div class="pos-mini-img"><img src="demos/kopi-sanna-pos/images/coffee-beans.jpg" alt="Ilustrasi Biji Kopi" width="320" height="180" loading="lazy"></div><span class="pos-item-name">Biji Kopi 250g</span><span class="pos-item-price tabular">Rp 95.000</span></div>' +
        "      </div>" +
        '      <div class="pos-receipt">' +
        "        <div>" +
        '          <div class="pos-receipt-title">' + (isId ? "Nota #069 · Kasir 1" : "Bill #069 · Desk 1") + "</div>" +
        '          <div class="pos-receipt-rows" style="margin-top:0.45rem;">' +
        '            <div class="pos-receipt-row"><span>2x Es Kopi Susu</span><span class="tabular">48.000</span></div>' +
        '            <div class="pos-receipt-row"><span>1x Croissant</span><span class="tabular">28.000</span></div>' +
        "          </div>" +
        "        </div>" +
        "        <div>" +
        '          <div class="pos-receipt-total"><span>Total</span><span class="tabular">Rp 76.000</span></div>' +
        '          <div class="pos-pay-pill" style="margin-top:0.45rem;">' + (isId ? "Bayar Tunai / QRIS · Cetak Struk" : "Cash / QRIS · Print Receipt") + "</div>" +
        "        </div>" +
        "      </div>" +
        "    </div>" +
        "  </div>" +
        "</div>"
      );
    }

    if (type === "company-profile") {
      return (
        '<div class="ui-frame ui-theme-interior" aria-label="Teras Vora Interior interface preview">' +
        '  <div class="ui-bar">' +
        '    <span class="ui-dots" aria-hidden="true"><span></span><span></span><span></span></span>' +
        '    <span class="ui-url">terasvora.demo</span>' +
        '    <span class="ui-pill">' + (isId ? "Profil & Booking" : "Profile & Booking") + "</span>" +
        "  </div>" +
        '  <div class="ui-canvas">' +
        '    <div class="cp-banner">' +
        "      <div>" +
        '        <div class="cp-banner-kicker">Teras Vora Interior · Custom Furniture</div>' +
        '        <div class="cp-banner-title">' + (isId ? "Desain Interior & Kitchen Set Rapi, Transparan dari Survei hingga Pasang." : "Custom Interior & Cabinetry with Transparent Milestones.") + "</div>" +
        "      </div>" +
        '      <span class="cp-cta-mini">' + (isId ? "Jadwalkan Survei" : "Book Survey") + "</span>" +
        "    </div>" +
        '    <div class="cp-cards">' +
        '      <div class="cp-card"><div class="cp-mini-img"><img src="demos/ruang-karya-interior/images/kitchen-lshape.jpg" alt="Ilustrasi Kitchen Set" width="320" height="180" loading="lazy"></div><strong>Kitchen Set</strong><span>' + (isId ? "HPL · 14 hari" : "HPL · 14 days") + "</span></div>" +
        '      <div class="cp-card"><div class="cp-mini-img"><img src="demos/ruang-karya-interior/images/cafe-bar.jpg" alt="Ilustrasi Interior Kafe" width="320" height="180" loading="lazy"></div><strong>Interior Kafe</strong><span>' + (isId ? "Desain 3D + bar" : "3D layout + bar") + "</span></div>" +
        '      <div class="cp-card"><div class="cp-mini-img"><img src="demos/ruang-karya-interior/images/living-backdrop.jpg" alt="Ilustrasi Ruang Keluarga" width="320" height="180" loading="lazy"></div><strong>Backdrop TV</strong><span>' + (isId ? "Fluted oak panel" : "Fluted oak panel") + "</span></div>" +
        "    </div>" +
        '    <div class="cp-booking-bar">' +
        "      <span>" + (isId ? "Booking jadwal survei otomatis masuk ke WhatsApp admin" : "Structured site-visit booking routed to WhatsApp") + "</span>" +
        "      <span>Google Maps · 4.9</span>" +
        "    </div>" +
        "  </div>" +
        "</div>"
      );
    }

    if (type === "custom-system") {
      return (
        '<div class="ui-frame ui-theme-custom" aria-label="Veralis Booking & Queue custom system preview">' +
        '  <div class="ui-bar">' +
        '    <span class="ui-dots" aria-hidden="true"><span></span><span></span><span></span></span>' +
        '    <span class="ui-url">booking.veralis.demo</span>' +
        '    <span class="ui-pill">' + (isId ? "Sesuai Alur Usaha" : "Tailored System") + "</span>" +
        "  </div>" +
        '  <div class="ui-canvas">' +
        '    <div class="cs-head">' +
        '      <span class="cs-title">Veralis Booking &amp; Antrean</span>' +
        '      <span class="cs-live">' + (isId ? "Aktif: #VRL-012" : "Serving: #VRL-012") + "</span>" +
        "    </div>" +
        '    <div class="cs-slots">' +
        '      <div class="cs-slot is-full">09:00 · ' + (isId ? "Penuh" : "Full") + "</div>" +
        '      <div class="cs-slot is-full">10:00 · ' + (isId ? "Penuh" : "Full") + "</div>" +
        '      <div class="cs-slot is-picked">11:00 · ' + (isId ? "Dipilih" : "Picked") + "</div>" +
        '      <div class="cs-slot">13:00 · ' + (isId ? "Kosong" : "Open") + "</div>" +
        "    </div>" +
        '    <div class="cs-queue-list">' +
        '      <div class="cs-qrow"><span><span class="cs-qcode">#VRL-012</span> · Rizky F. (Scaling)</span><span class="cs-qst">' + (isId ? "Dilayani" : "Serving") + "</span></div>" +
        '      <div class="cs-qrow"><span><span class="cs-qcode">#VRL-013</span> · Dewi L. (Konsultasi)</span><span class="cs-qst is-wait">' + (isId ? "Menunggu" : "Waiting") + "</span></div>" +
        "    </div>" +
        '    <div class="cs-foot">' +
        "      <span>" + (isId ? "Slot anti-bentrok + pengingat WA otomatis" : "Conflict-free slots + automated WA reminders") + "</span>" +
        '      <span class="cs-foot-btn">' + (isId ? "Panel Live" : "Live Panel") + "</span>" +
        "    </div>" +
        "  </div>" +
        "</div>"
      );
    }

    return (
      '<div class="ui-frame ui-theme-ecom" aria-label="Nuvra Goods online store interface preview">' +
      '  <div class="ui-bar">' +
      '    <span class="ui-dots" aria-hidden="true"><span></span><span></span><span></span></span>' +
      '    <span class="ui-url">shop.nuvragoods.demo</span>' +
      '    <span class="ui-pill">E-Commerce</span>' +
      "  </div>" +
      '  <div class="ui-canvas">' +
      '    <div class="ec-head">' +
      '      <span class="ec-brand">NUVRA GOODS</span>' +
      '      <div class="ec-chips">' +
      '        <span class="ec-chip is-on">' + (isId ? "Semua" : "All") + "</span>" +
      '        <span class="ec-chip">Hampers</span>' +
      '        <span class="ec-chip">Apparel</span>' +
      "      </div>" +
      "    </div>" +
      '    <div class="ec-products">' +
      '      <div class="ec-prod">' +
      '        <div class="ec-swatch"><img src="demos/karsa-goods/images/linen-sage.jpg" alt="Ilustrasi Kemeja Linen Sage" width="320" height="240" loading="lazy"><span class="ec-swatch-tag">Stok: 14</span></div>' +
      '        <span class="ec-prod-title">Kemeja Linen Sage</span>' +
      '        <span class="ec-prod-price tabular">Rp 249.000</span>' +
      "      </div>" +
      '      <div class="ec-prod">' +
      '        <div class="ec-swatch"><img src="demos/karsa-goods/images/hampers-kopi.jpg" alt="Ilustrasi Hampers Kopi" width="320" height="240" loading="lazy"><span class="ec-swatch-tag">Stok: 8</span></div>' +
      '        <span class="ec-prod-title">Hampers Kopi & Kue</span>' +
      '        <span class="ec-prod-price tabular">Rp 185.000</span>' +
      "      </div>" +
      '      <div class="ec-prod">' +
      '        <div class="ec-swatch"><img src="demos/karsa-goods/images/tote-kanvas.jpg" alt="Ilustrasi Tote Bag Kanvas" width="320" height="240" loading="lazy"><span class="ec-swatch-tag">Stok: 22</span></div>' +
      '        <span class="ec-prod-title">Tote Bag Kanvas</span>' +
      '        <span class="ec-prod-price tabular">Rp 129.000</span>' +
      "      </div>" +
      "    </div>" +
      '    <div class="ec-cart-bar">' +
      '      <span class="tabular">' + (isId ? "Keranjang (2 item) · Rp 434.000 · Voucher HEMAT10" : "Cart (2 items) · Rp 434.000 · Promo HEMAT10") + "</span>" +
      '      <span class="ec-cart-btn">Checkout / WA</span>' +
      "    </div>" +
      "  </div>" +
      "</div>"
    );
  }

  /* ========================================================================
     Card & Section Builders
     ======================================================================== */
  function getCategoryLabel(catId) {
    const found = DATA.categories.find(function (c) {
      return c.id === catId;
    });
    return found ? found.label[currentLang] : catId;
  }

  function getProjectCategoryLabel(project) {
    if (project && project.categoryLabel) {
      return typeof project.categoryLabel === "string"
        ? project.categoryLabel
        : project.categoryLabel[currentLang] || project.categoryLabel.id || "";
    }
    return getCategoryLabel(project ? project.category : "");
  }

  function getProjectName(project) {
    if (!project || !project.name) return "";
    return typeof project.name === "string" ? project.name : project.name[currentLang] || project.name.id || "";
  }

  function renderCustomOfferBlueprint() {
    const isId = currentLang === "id";
    const modules = isId
      ? [
          { num: "01", title: "Tracking Nota Realtime", note: "Cek status servis, konveksi & cetak" },
          { num: "02", title: "Panel Khusus Admin", note: "Pantau order & rekap tanpa chat berulang" },
          { num: "03", title: "Portal Member & Stok", note: "Data pelanggan, reseller & inventori" },
          { num: "04", title: "Alur Sesuai Budget", note: "Mulai dari Fase 1, tambah fitur kapan saja" }
        ]
      : [
          { num: "01", title: "Real-Time Order Tracking", note: "Live repair, production & print status" },
          { num: "02", title: "Dedicated Admin Panel", note: "Manage orders without endless chat logs" },
          { num: "03", title: "Member & Stock Portal", note: "Customer records, resellers & inventory" },
          { num: "04", title: "Phased to Your Budget", note: "Ship Phase 1 first, expand anytime" }
        ];
    return (
      '<div class="custom-blueprint" aria-hidden="true">' +
      '  <div class="custom-blueprint-head">' +
      '    <span class="custom-bp-brand">RootUp<span class="custom-bp-suffix">.dev</span></span>' +
      '    <span class="custom-bp-tag">' + (isId ? "Dibuat Sesuai Cara Kerja Usaha" : "Built Around Your Workflow") + "</span>" +
      "  </div>" +
      '  <div class="custom-bp-grid">' +
      modules
        .map(function (m) {
          return (
            '<div class="custom-bp-item">' +
            '  <span class="custom-bp-num">' + m.num + "</span>" +
            '  <strong class="custom-bp-title">' + escapeHtml(m.title) + "</strong>" +
            '  <span class="custom-bp-note">' + escapeHtml(m.note) + "</span>" +
            "</div>"
          );
        })
        .join("") +
      "  </div>" +
      "</div>"
    );
  }

  function renderProjectVideoMarkup(project, isLinkWrapped, mediaHref, pillLabel) {
    const pName = getProjectName(project);
    const thumbEl = project.isCustomOffer
      ? renderCustomOfferBlueprint()
      : project.poster
        ? '<img class="project-video smooth-img" src="' +
          escapeHtml(project.poster) +
          '" alt="Pratinjau ' +
          escapeHtml(pName) +
          '" width="960" height="600" loading="lazy" decoding="async">'
        : renderPreviewUi(project.previewType);

    if (!isLinkWrapped) {
      return (
        '<div class="project-media-wrap" style="border-bottom:none;">' +
        thumbEl +
        "</div>"
      );
    }

    return (
      '<div class="project-media-wrap">' +
      '  <a class="project-media" href="' +
      escapeHtml(mediaHref) +
      '" aria-label="' +
      escapeHtml(pName) +
      '">' +
      '    <span class="project-cursor-pill" aria-hidden="true">' +
      escapeHtml(pillLabel) +
      "</span>" +
      '    <div class="project-media-inner">' +
      thumbEl +
      "    </div>" +
      "  </a>" +
      "</div>"
    );
  }

  function renderProjectCard(project, allowFeatured, idx) {
    const pName = getProjectName(project);
    const statusInfo = DATA.statusTypes[project.status] || DATA.statusTypes.demo;
    const isFeatured = allowFeatured && project.featured;
    const techHtml = project.techStack
      .slice(0, 4)
      .map(function (tech) {
        return '<span class="tech-tag">' + escapeHtml(tech) + "</span>";
      })
      .join("");

    const mediaHref = project.liveUrl ? project.liveUrl : "project-detail.html?slug=" + encodeURIComponent(project.slug);
    const pillLabel = project.liveUrl
      ? t("projectsSection.openDemo")
      : project.isCustomOffer
        ? t("projectsSection.discussCustom")
        : t("projectsSection.readCase");
    const detailLink =
      '<a class="text-link" href="project-detail.html?slug=' +
      encodeURIComponent(project.slug) +
      '">' +
      escapeHtml(t("projectsSection.readCase")) +
      "</a>";
    const actionHtml = project.liveUrl
      ? '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.85rem;">' +
        detailLink +
        '<a class="btn btn-primary" style="min-height:44px;padding:0.5rem 1.05rem;font-size:var(--text-small);" href="' +
        escapeHtml(project.liveUrl) +
        '">' +
        escapeHtml(t("projectsSection.openDemo")) +
        "</a></div>"
      : project.isCustomOffer
        ? '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.85rem;">' +
          detailLink +
          '<a class="btn btn-primary" style="min-height:44px;padding:0.5rem 1.05rem;font-size:var(--text-small);" href="' +
          escapeHtml(buildWhatsAppUrl()) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(t("projectsSection.discussCustom")) +
          "</a></div>"
        : detailLink;

    const metricsHtml = project.metrics
      ? '<div class="project-metrics" aria-label="Kecepatan dan kemudahan ditemukan">' +
        '  <span class="project-metric-item">' +
        escapeHtml(currentLang === "id" ? "Cepat dibuka di HP" : "Fast on mobile") +
        "</span>" +
        '  <span class="project-metric-sep" aria-hidden="true">&middot;</span>' +
        '  <span class="project-metric-item">' +
        escapeHtml(currentLang === "id" ? "Mudah dicari di Google" : "Easy to find on Google") +
        "</span>" +
        "</div>"
      : "";

    return (
      '<article class="project-card stagger-item' +
      (isFeatured ? " is-featured" : "") +
      '" style="--stagger:' +
      (idx || 0) +
      '">' +
      renderProjectVideoMarkup(project, true, mediaHref, pillLabel) +
      '  <div class="project-body">' +
      "    <div>" +
      '      <div class="project-meta">' +
      '        <span class="project-category">' +
      escapeHtml(getProjectCategoryLabel(project)) +
      "</span>" +
      '        <span class="status-badge ' +
      escapeHtml(statusInfo.className) +
      '">' +
      escapeHtml(statusInfo.label[currentLang]) +
      "</span>" +
      "      </div>" +
      '      <h3 class="project-title"><a href="project-detail.html?slug=' +
      encodeURIComponent(project.slug) +
      '">' +
      escapeHtml(pName) +
      "</a></h3>" +
      '      <p class="project-summary">' +
      escapeHtml(project.summary[currentLang]) +
      "</p>" +
      metricsHtml +
      '      <div class="project-tech">' +
      techHtml +
      "</div>" +
      "    </div>" +
      '    <div class="project-footer">' +
      '      <span class="project-role">' +
      escapeHtml(project.clientType[currentLang]) +
      "</span>" +
      actionHtml +
      "    </div>" +
      "  </div>" +
      "</article>"
    );
  }

  function renderTeamCards(container) {
    if (!container) return;
    const members = DATA.teamMembers || [];

    const portraitsHtml = members
      .map(function (person, idx) {
        return (
          '<figure class="team-member-card stagger-item" style="--stagger:' +
          idx +
          ';margin:0;">' +
          '  <div class="team-member-frame smooth-media-frame">' +
          '    <img class="smooth-img" src="' +
          escapeHtml(person.photo) +
          '" alt="' +
          escapeHtml(person.name + ", " + person.role[currentLang] + " RootUp") +
          '" width="' +
          person.width +
          '" height="' +
          person.height +
          '" loading="eager" decoding="async">' +
          "  </div>" +
          '  <figcaption class="team-member-meta">' +
          '    <h3 class="team-member-name">' +
          escapeHtml(person.name) +
          "</h3>" +
          '    <span class="team-member-role">' +
          escapeHtml(person.role[currentLang]) +
          "</span>" +
          "  </figcaption>" +
          "</figure>"
        );
      })
      .join("");

    const rolesHtml = DATA.team
      .map(function (member, idx) {
        const skillsHtml = member.skills
          .map(function (s) {
            return '<span class="tech-tag">' + escapeHtml(s) + "</span>";
          })
          .join("");

        return (
          '<article class="team-card stagger-item" style="--stagger:' +
          (idx + 1) +
          '">' +
          '  <div class="team-card-body">' +
          '    <div class="team-card-top">' +
          '      <h3 class="team-name">' +
          escapeHtml(member.name[currentLang]) +
          "</h3>" +
          '      <span class="team-role">' +
          escapeHtml(member.num) +
          " · " +
          escapeHtml(member.role[currentLang]) +
          "</span>" +
          "    </div>" +
          '    <p class="team-bio">' +
          escapeHtml(member.bio[currentLang]) +
          "</p>" +
          '    <div class="team-skills">' +
          skillsHtml +
          "    </div>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");

    container.className = "team-showcase";
    container.innerHTML =
      '<div class="team-members-grid">' +
      portraitsHtml +
      "</div>" +
      '<div class="team-roles-grid">' +
      rolesHtml +
      "</div>";
  }

  /* ========================================================================
     Page-Specific Dynamic Rendering
     ======================================================================== */
  function renderDynamicPageSections() {
    const pageKey = document.body.getAttribute("data-page") || "home";

    if (pageKey === "home") {
      renderHomeSections();
    } else if (pageKey === "about") {
      renderAboutPage();
    } else if (pageKey === "services") {
      renderServicesPage();
    } else if (pageKey === "projects") {
      renderProjectsPage();
    } else if (pageKey === "detail") {
      renderCaseStudyDetail();
    } else if (pageKey === "contact") {
      renderContactOptions();
    }
    normalizeTopLevelLinks();
  }

  function renderHeroPreview(animateStage) {
    const tabsEl = document.getElementById("hero-preview-tabs");
    const backdropEl = document.getElementById("hero-backdrop");
    if (!tabsEl || !backdropEl) return;

    const tabs = t("hero.tabs") || [];
    if (!tabs.length) return;

    // Mount remaining backdrop layers lazily while preserving the pre-rendered LCP first slide
    if (!backdropEl.hasAttribute("data-slides-mounted")) {
      backdropEl.setAttribute("data-slides-mounted", "true");
      tabs.forEach(function (tab, idx) {
        const existing = backdropEl.querySelector('[data-hero-slide="' + tab.id + '"]');
        const isActive = tab.id === activeHeroTab;
        if (existing) {
          existing.classList.toggle("is-active", isActive);
          return;
        }
        const slide = document.createElement("div");
        slide.className = "hero-slide" + (isActive ? " is-active" : "");
        slide.setAttribute("data-hero-slide", tab.id);
        const img = document.createElement("img");
        img.src = tab.image;
        img.alt = "";
        img.width = 1920;
        img.height = 1080;
        img.decoding = "async";
        if (idx === 0 || isActive) {
          img.setAttribute("fetchpriority", "high");
        } else {
          img.loading = "lazy";
        }
        img.style.objectPosition = tab.pos || "center center";
        slide.appendChild(img);
        backdropEl.appendChild(slide);
      });
    } else {
      backdropEl.querySelectorAll("[data-hero-slide]").forEach(function (slide) {
        const match = slide.getAttribute("data-hero-slide") === activeHeroTab;
        slide.classList.toggle("is-active", match);
        if (match) {
          const slideImg = slide.querySelector("img");
          if (slideImg && slideImg.loading === "lazy") {
            slideImg.loading = "eager";
          }
        }
      });
    }

    const activeScene =
      tabs.find(function (tb) {
        return tb.id === activeHeroTab;
      }) || tabs[0];

    const sceneLabelEl = document.getElementById("hero-scene-label");
    if (sceneLabelEl && activeScene) {
      sceneLabelEl.textContent = activeScene.caption || activeScene.label;
    }

    const heroDemoLink = document.getElementById("hero-open-demo");
    const cleanUrl = activeScene && activeScene.liveUrl ? mapCleanDemoHref(activeScene.liveUrl) : "";
    if (heroDemoLink && cleanUrl) {
      heroDemoLink.setAttribute("href", cleanUrl);
    }

    if (activeScene) {
      const cardTitleEl = document.getElementById("hero-card-title");
      const cardBadgeEl = document.getElementById("hero-card-badge");
      if (cardTitleEl) cardTitleEl.textContent = activeScene.demoName || activeScene.label;
      if (cardBadgeEl) cardBadgeEl.textContent = activeScene.badge || "";
    }

    tabsEl.innerHTML = tabs
      .map(function (tab) {
        const isSelected = activeHeroTab === tab.id;
        return (
          '<button type="button" class="hero-thumb-btn' +
          (isSelected ? " is-active" : "") +
          (!heroUserInteracted && !prefersReducedMotion && isSelected ? " is-auto" : "") +
          '" role="tab" data-hero-tab="' +
          escapeHtml(tab.id) +
          '" aria-selected="' +
          (isSelected ? "true" : "false") +
          '">' +
          '<span class="hero-thumb-pic" aria-hidden="true"><img src="' +
          escapeHtml(tab.image) +
          '" alt="" width="80" height="52" loading="lazy"></span>' +
          '<span class="hero-thumb-copy">' +
          '<span class="hero-thumb-num">' +
          escapeHtml(tab.num || "") +
          "</span>" +
          '<span class="hero-thumb-label">' +
          escapeHtml(tab.label) +
          "</span>" +
          "</span>" +
          '<span class="hero-thumb-bar" aria-hidden="true"></span>' +
          "</button>"
        );
      })
      .join("");

    tabsEl.querySelectorAll("[data-hero-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        heroUserInteracted = true;
        if (heroAutoTimer) {
          window.clearInterval(heroAutoTimer);
          heroAutoTimer = null;
        }
        const nextTab = btn.getAttribute("data-hero-tab");
        if (nextTab === activeHeroTab) return;
        activeHeroTab = nextTab;
        renderHeroPreview(true);
      });
    });

    const heroSection = document.getElementById("hero-cinema");
    if (heroSection && !heroSection.hasAttribute("data-cycle-bound")) {
      heroSection.setAttribute("data-cycle-bound", "true");
      if (!prefersReducedMotion && !heroUserInteracted && !heroAutoTimer) {
        heroAutoTimer = window.setInterval(function () {
          if (heroUserInteracted) return;
          const allTabs = t("hero.tabs") || [];
          if (!allTabs.length) return;
          const curIdx = allTabs.findIndex(function (tb) {
            return tb.id === activeHeroTab;
          });
          activeHeroTab = allTabs[(curIdx + 1) % allTabs.length].id;
          renderHeroPreview(true);
        }, 7000);
      }
    }
  }

  function renderMarquee() {
    const bandEl = document.getElementById("capabilities-marquee");
    const trackEl = document.getElementById("marquee-track");
    const toggleEl = document.getElementById("marquee-toggle");
    if (!bandEl || !trackEl || !toggleEl) return;

    const items = t("marquee.items") || [];
    const groupHtml =
      '<div class="marquee-group">' +
      items
        .map(function (item) {
          return '<span class="marquee-item">' + escapeHtml(item) + "</span>";
        })
        .join("") +
      "</div>";

    trackEl.innerHTML = groupHtml + '<div class="marquee-group" aria-hidden="true">' +
      items
        .map(function (item) {
          return '<span class="marquee-item">' + escapeHtml(item) + "</span>";
        })
        .join("") +
      "</div>";

    const syncToggle = function () {
      bandEl.classList.toggle("is-paused", marqueePaused);
      toggleEl.setAttribute("aria-pressed", marqueePaused ? "true" : "false");
      toggleEl.textContent = marqueePaused ? t("marquee.playLabel") : t("marquee.pauseLabel");
    };

    syncToggle();

    if (!toggleEl.hasAttribute("data-marquee-bound")) {
      toggleEl.setAttribute("data-marquee-bound", "true");
      toggleEl.addEventListener("click", function () {
        marqueePaused = !marqueePaused;
        syncToggle();
      });
    }
  }

  function renderEditorialSolutions() {
    const solutionsEl = document.getElementById("home-solutions-list");
    if (!solutionsEl) return;

    const cards = t("solutionsSection.cards") || [];
    solutionsEl.innerHTML = cards
      .map(function (card, idx) {
        return (
          '<article class="home-service-card stagger-item" style="--stagger:' +
          idx +
          '">' +
          '  <div class="home-service-top">' +
          '    <span class="home-service-num">' +
          escapeHtml(card.num) +
          "</span>" +
          '    <div class="home-service-price">' +
          '      <strong>' +
          escapeHtml(card.price) +
          "</strong>" +
          '      <span>' +
          escapeHtml(card.priceNote) +
          "</span>" +
          "    </div>" +
          "  </div>" +
          '  <h3 class="home-service-title">' +
          escapeHtml(card.title) +
          "</h3>" +
          '  <p class="home-service-desc">' +
          escapeHtml(card.desc) +
          "</p>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderHomeSections() {
    renderHeroPreview(false);
    renderMarquee();
    renderEditorialSolutions();

    // Selected Projects / Showcases (2-Level Category Hub → Sub-Demos)
    renderHomeDemoHub(false);

    // Why Custom Pillars
    const whyEl = document.getElementById("home-why-pillars");
    if (whyEl) {
      const items = t("whySection.items") || [];
      whyEl.innerHTML = items
        .map(function (item, idx) {
          return (
            '<article class="pillar-item stagger-item" style="--stagger:' +
            idx +
            '">' +
            '  <span class="pillar-num">' +
            escapeHtml(item.num) +
            "</span>" +
            "  <div>" +
            "    <h3>" +
            escapeHtml(item.title) +
            "</h3>" +
            "    <p>" +
            escapeHtml(item.desc) +
            "</p>" +
            "  </div>" +
            "</article>"
          );
        })
        .join("");
    }

    // Safe Workflow Steps
    const wfEl = document.getElementById("home-workflow-track");
    if (wfEl) {
      const steps = t("workflowSection.steps") || [];
      wfEl.innerHTML = steps
        .map(function (st, idx) {
          return (
            '<article class="workflow-step stagger-item" style="--stagger:' +
            idx +
            '">' +
            '  <div class="workflow-num">' +
            escapeHtml(st.num) +
            "</div>" +
            "  <h3>" +
            escapeHtml(st.title) +
            "</h3>" +
            "  <p>" +
            escapeHtml(st.desc) +
            "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    // Team
    renderTeamCards(document.getElementById("home-team-grid"));
    const teamLocEl = document.getElementById("team-location-text");
    if (teamLocEl) {
      teamLocEl.textContent =
        DATA.config.location + " · " + DATA.config.serviceArea[currentLang];
    }

    // Smooth Grid-Animated FAQ Accordion
    const faqEl = document.getElementById("home-faq-list");
    if (faqEl) {
      const faqs = t("faqSection.items") || [];
      faqEl.innerHTML = faqs
        .map(function (item, idx) {
          const panelId = "faq-panel-" + idx;
          const isOpen = idx === 0;
          return (
            '<div class="faq-item stagger-item' +
            (isOpen ? " is-open" : "") +
            '" style="--stagger:' +
            idx +
            '">' +
            '  <button type="button" class="faq-trigger" aria-expanded="' +
            (isOpen ? "true" : "false") +
            '" aria-controls="' +
            panelId +
            '">' +
            "    <span>" +
            escapeHtml(item.q) +
            "</span>" +
            '    <span class="faq-icon" aria-hidden="true">+</span>' +
            "  </button>" +
            '  <div class="faq-panel-wrap" id="' +
            panelId +
            '">' +
            '    <div class="faq-panel-clip">' +
            '      <div class="faq-panel">' +
            escapeHtml(item.a) +
            "      </div>" +
            "    </div>" +
            "  </div>" +
            "</div>"
          );
        })
        .join("");

      faqEl.querySelectorAll(".faq-trigger").forEach(function (trigger) {
        trigger.addEventListener("click", function () {
          const itemEl = trigger.closest(".faq-item");
          const expanded = trigger.getAttribute("aria-expanded") === "true";
          trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
          if (itemEl) itemEl.classList.toggle("is-open", !expanded);
        });
      });
    }
  }

  function renderAboutPage() {
    const valuesEl = document.getElementById("about-values-grid");
    if (valuesEl) {
      const values = t("aboutPage.values") || [];
      valuesEl.innerHTML = values
        .map(function (v, idx) {
          return (
            '<article class="pillar-item stagger-item" style="--stagger:' +
            idx +
            '">' +
            '  <span class="pillar-num">' +
            escapeHtml(v.num) +
            "</span>" +
            "  <div>" +
            "    <h3>" +
            escapeHtml(v.title) +
            "</h3>" +
            "    <p>" +
            escapeHtml(v.desc) +
            "</p>" +
            "  </div>" +
            "</article>"
          );
        })
        .join("");
    }
    renderTeamCards(document.getElementById("about-team-grid"));
  }

  let activePricingSystemId = "company-profile";

  function renderPricingSection() {
    const mount = document.getElementById("services-pricelist-mount");
    const aiMount = document.getElementById("services-ai-mount");
    if (!mount || !DATA.pricing) return;

    const p = DATA.pricing;
    const copy = p.copy[currentLang] || p.copy.id;
    const policies = p.policies ? p.policies[currentLang] || p.policies.id : null;
    const tierStandards = p.tierStandards || {};
    const promoOn = Boolean(p.promoActive);
    const detailsOpenAttr = window.innerWidth > 900 ? " open" : "";

    const activeSystem =
      p.systems.find(function (s) {
        return s.id === activePricingSystemId;
      }) || p.systems[0];
    activePricingSystemId = activeSystem.id;

    const tabsHtml = p.systems
      .map(function (sys, idx) {
        const isActive = sys.id === activeSystem.id;
        return (
          '<button type="button" role="tab" class="pricing-tab' +
          (isActive ? " is-active" : "") +
          '" aria-selected="' +
          (isActive ? "true" : "false") +
          '" data-pricing-tab="' +
          escapeHtml(sys.id) +
          '">' +
          '<span class="pricing-tab-num">0' +
          (idx + 1) +
          "</span> " +
          escapeHtml(sys.tabLabel[currentLang]) +
          "</button>"
        );
      })
      .join("");

    const cardsHtml = activeSystem.tiers
      .map(function (tier, idx) {
        const isFeatured = Boolean(tier.featured);
        const colClass =
          idx === 0
            ? " pricing-col--ridge"
            : isFeatured
            ? " pricing-col--summit"
            : " pricing-col--zenith";
        const std = tierStandards[tier.id] || null;
        const colIndex = std ? std.index : "0" + (idx + 1);
        const colTag =
          std && std.tag
            ? std.tag[currentLang]
            : idx === 0
            ? currentLang === "id"
              ? "Untuk Mulai"
              : "Starter"
            : isFeatured
            ? copy.featuredBadge
            : currentLang === "id"
            ? "Skala Penuh"
            : "Full Scale";
        const ctaBtnClass = isFeatured
          ? "pricing-btn--summit"
          : idx === 2
          ? "pricing-btn--zenith"
          : "pricing-btn--ridge";

        const waMsg =
          currentLang === "id"
            ? "Halo tim RootUp, saya tertarik dengan sistem " +
              activeSystem.tabLabel.id +
              " paket " +
              tier.name +
              " (" +
              (promoOn ? "Promo " + tier.promoPrice : tier.normalPrice) +
              "). Boleh diskusi dulu soal penyesuaian fitur & domainnya?"
            : "Hi RootUp team, I'm interested in the " +
              activeSystem.tabLabel.en +
              " (" +
              tier.name +
              " tier, " +
              (promoOn ? "Promo " + tier.promoPrice : tier.normalPrice) +
              "). Can we discuss scope & domain options?";

        const specsList = std && std.specs ? std.specs[currentLang] || [] : [];
        const specsHtml = specsList
          .map(function (s) {
            return "<li>" + escapeHtml(s) + "</li>";
          })
          .join("");

        const featuresHtml = (tier.features[currentLang] || [])
          .map(function (f) {
            return "<li>" + escapeHtml(f) + "</li>";
          })
          .join("");

        const benefitsHtml = (tier.benefits[currentLang] || [])
          .map(function (b) {
            return "<li>" + escapeHtml(b) + "</li>";
          })
          .join("");

        const limitsHtml = (tier.limitations[currentLang] || [])
          .map(function (l) {
            return "<li>" + escapeHtml(l) + "</li>";
          })
          .join("");

        const priceBlock = promoOn
          ? '<div class="pricing-price-meta">' +
            '  <span class="pricing-price-normal">' +
            escapeHtml(tier.normalPrice) +
            "</span>" +
            '  <span class="pricing-price-sep" aria-hidden="true">/</span>' +
            '  <span class="pricing-save-text">' +
            escapeHtml(tier.savings[currentLang]) +
            "</span>" +
            "</div>" +
            '<div class="pricing-price-main">' +
            escapeHtml(tier.promoPrice) +
            "</div>"
          : '<div class="pricing-price-main">' +
            escapeHtml(tier.normalPrice) +
            "</div>";

        return (
          '<article class="pricing-col' +
          colClass +
          '">' +
          '  <header class="pricing-col-head">' +
          '    <div class="pricing-col-index">' +
          '      <span class="pricing-index-num">' +
          escapeHtml(colIndex) +
          "</span>" +
          '      <span class="pricing-index-slash" aria-hidden="true">/</span>' +
          '      <span class="pricing-index-tag">' +
          escapeHtml(colTag) +
          "</span>" +
          "    </div>" +
          '    <h3 class="pricing-tier-name">' +
          escapeHtml(tier.name) +
          "</h3>" +
          '    <p class="pricing-tier-stage">' +
          escapeHtml(tier.name + " · " + colTag) +
          "</p>" +
          '    <p class="pricing-tier-level">' +
          escapeHtml(tier.level[currentLang]) +
          "</p>" +
          '    <div class="pricing-price-box">' +
          priceBlock +
          '      <span class="pricing-estimate">' +
          escapeHtml(copy.estimateLabel) +
          ": " +
          escapeHtml(tier.estimate[currentLang]) +
          "</span>" +
          "    </div>" +
          "  </header>" +
          (specsHtml
            ? '  <div class="pricing-section pricing-section--standards">' +
              '    <p class="pricing-section-label">' +
              escapeHtml(copy.standardsLabel) +
              "</p>" +
              '    <ul class="pricing-list pricing-list--specs">' +
              specsHtml +
              "    </ul>" +
              "  </div>"
            : "") +
          '  <div class="pricing-section">' +
          '    <p class="pricing-section-label">' +
          escapeHtml(copy.featuresLabel) +
          "</p>" +
          '    <ul class="pricing-list pricing-list--features">' +
          featuresHtml +
          "    </ul>" +
          "  </div>" +
          '  <details class="pricing-details"' +
          detailsOpenAttr +
          ">" +
          '    <summary class="pricing-details-summary">' +
          '      <span>' +
          escapeHtml(copy.detailsToggleLabel || "Lihat manfaat & keterbatasan") +
          "</span>" +
          '      <span class="pricing-details-icon" aria-hidden="true"></span>' +
          "    </summary>" +
          '    <div class="pricing-section">' +
          '      <p class="pricing-section-label">' +
          escapeHtml(copy.benefitsLabel) +
          "</p>" +
          '      <ul class="pricing-list pricing-list--benefits">' +
          benefitsHtml +
          "      </ul>" +
          "    </div>" +
          '    <div class="pricing-section pricing-section--limits">' +
          '      <p class="pricing-section-label">' +
          escapeHtml(copy.limitationsLabel) +
          "</p>" +
          '      <ul class="pricing-list pricing-list--limits">' +
          limitsHtml +
          "      </ul>" +
          "    </div>" +
          "  </details>" +
          '  <footer class="pricing-col-foot">' +
          '    <a class="pricing-btn ' +
          ctaBtnClass +
          '" href="' +
          escapeHtml(buildWhatsAppUrl(waMsg)) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(isFeatured ? copy.ctaFeaturedLabel : copy.ctaLabel) +
          "</a>" +
          "  </footer>" +
          "</article>"
        );
      })
      .join("");

    const demoPrompt =
      currentLang === "id"
        ? "Coba Live Demo: " + activeSystem.demoName
        : "Try Live Demo: " + activeSystem.demoName;

    let policiesHtml = "";
    if (policies) {
      const extraRevRows = (policies.extraRevRates || [])
        .map(function (row) {
          return (
            '<div class="policy-rate-row">' +
            '  <div class="policy-rate-head">' +
            '    <span class="policy-rate-tier">' +
            escapeHtml(row.tier) +
            "</span>" +
            '    <span class="policy-rate-price">' +
            escapeHtml(row.price) +
            "</span>" +
            "  </div>" +
            '  <p class="policy-rate-desc">' +
            escapeHtml(row.desc) +
            "</p>" +
            "</div>"
          );
        })
        .join("");

      const maintRows = (policies.maintRates || [])
        .map(function (row) {
          return (
            '<div class="policy-rate-row">' +
            '  <div class="policy-rate-head">' +
            '    <span class="policy-rate-tier">' +
            escapeHtml(row.tier) +
            "</span>" +
            '    <span class="policy-rate-price">' +
            escapeHtml(row.price) +
            "</span>" +
            "  </div>" +
            '  <p class="policy-rate-desc">' +
            escapeHtml(row.desc) +
            "</p>" +
            "</div>"
          );
        })
        .join("");

      const payItems = (policies.paymentPoints || [])
        .map(function (pt) {
          return "<li>" + escapeHtml(pt) + "</li>";
        })
        .join("");

      policiesHtml =
        '<div class="pricing-policies">' +
        '  <details class="pricing-policies-details"' +
        detailsOpenAttr +
        ">" +
        '    <summary class="pricing-policies-head">' +
        '      <div class="pricing-policies-head-text">' +
        '        <h3 class="pricing-policies-title">' +
        escapeHtml(policies.title) +
        "</h3>" +
        '        <p class="pricing-policies-lead">' +
        escapeHtml(policies.lead) +
        "</p>" +
        "      </div>" +
        '      <span class="pricing-policies-toggle" aria-hidden="true">' +
        escapeHtml(copy.policiesToggleHint || "Lihat rincian tarif") +
        "</span>" +
        "    </summary>" +
        '    <div class="pricing-policies-grid">' +
        '    <section class="policy-cell">' +
        '      <p class="policy-cell-index">01 / ' +
        escapeHtml(policies.extraRevTitle) +
        "</p>" +
        '      <p class="policy-cell-note">' +
        escapeHtml(policies.extraRevNote) +
        "</p>" +
        '      <div class="policy-rate-list">' +
        extraRevRows +
        "      </div>" +
        "    </section>" +
        '    <section class="policy-cell">' +
        '      <p class="policy-cell-index">02 / ' +
        escapeHtml(policies.maintTitle) +
        "</p>" +
        '      <p class="policy-cell-note">' +
        escapeHtml(policies.maintNote) +
        "</p>" +
        '      <div class="policy-rate-list">' +
        maintRows +
        "      </div>" +
        "    </section>" +
        '    <section class="policy-cell policy-cell--payment">' +
        '      <p class="policy-cell-index">03 / ' +
        escapeHtml(policies.paymentTitle) +
        "</p>" +
        '      <ul class="policy-points">' +
        payItems +
        "      </ul>" +
        '      <div class="policy-flex-box">' +
        '        <p class="policy-flex-title">' +
        escapeHtml(copy.flexTitle) +
        "</p>" +
        '        <p class="policy-flex-body">' +
        escapeHtml(copy.flexBody) +
        "</p>" +
        '        <div class="policy-flex-actions">' +
        '          <a class="pricing-btn pricing-btn--dark" href="' +
        escapeHtml(buildWhatsAppUrl()) +
        '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(copy.flexBtn) +
        "</a>" +
        '          <a class="pricing-btn pricing-btn--ridge" href="' +
        escapeHtml(p.pdfUrl) +
        '" download="RootUp-Pricelist-2026.pdf" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(copy.pdfBtn) +
        "</a>" +
        "        </div>" +
        "      </div>" +
        "    </section>" +
        "    </div>" +
        "  </details>" +
        "</div>";
    }

    mount.innerHTML =
      '<div class="pricing-header-plate">' +
      '  <div class="pricing-head">' +
      '    <div class="pricing-head-copy">' +
      '      <h2 class="section-title" id="pricelist-heading">' +
      escapeHtml(copy.title) +
      "</h2>" +
      '      <p class="lead-text" style="margin-top:0.85rem;">' +
      escapeHtml(copy.lead) +
      "</p>" +
      "    </div>" +
      '    <div class="pricing-head-actions">' +
      '      <a class="pricing-btn pricing-btn--dark" href="' +
      escapeHtml(p.pdfUrl) +
      '" download="RootUp-Pricelist-2026.pdf" target="_blank" rel="noopener noreferrer">' +
      escapeHtml(copy.pdfBtn) +
      "</a>" +
      "    </div>" +
      "  </div>" +
      (promoOn
        ? '  <div class="pricing-promo-bar" role="status">' +
          '    <strong class="pricing-promo-label">' +
          escapeHtml(copy.promoBadge) +
          "</strong>" +
          '    <span class="pricing-promo-note">' +
          escapeHtml(copy.promoNote) +
          "</span>" +
          "  </div>"
        : "") +
      '  <div class="pricing-tabs" role="tablist" aria-label="' +
      escapeHtml(copy.title) +
      '">' +
      tabsHtml +
      "  </div>" +
      '  <div class="pricing-system-bar">' +
      '    <p class="pricing-system-summary">' +
      escapeHtml(activeSystem.summary[currentLang]) +
      "</p>" +
      '    <a class="text-link" href="' +
      escapeHtml(activeSystem.demoUrl) +
      '" target="_blank" rel="noopener noreferrer">' +
      escapeHtml(demoPrompt) +
      "</a>" +
      "  </div>" +
      "</div>" +
      '<div class="pricing-ledger" role="tabpanel">' +
      cardsHtml +
      "</div>" +
      policiesHtml;

    mount.querySelectorAll("[data-pricing-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activePricingSystemId = btn.getAttribute("data-pricing-tab");
        renderPricingSection();
      });
    });

    if (aiMount && Array.isArray(p.aiAddons)) {
      const aiCardsHtml = p.aiAddons
        .map(function (ai, idx) {
          const isFeatured = Boolean(ai.featured);
          const colClass =
            idx === 0
              ? " pricing-col--ridge"
              : isFeatured
              ? " pricing-col--summit"
              : " pricing-col--zenith";
          const colIndex = "0" + (idx + 1);
          const colTag =
            idx === 0
              ? currentLang === "id"
                ? "Untuk Mulai"
                : "Starter"
              : isFeatured
              ? copy.featuredBadge
              : currentLang === "id"
              ? "Skala Penuh"
              : "Full Scale";
          const ctaBtnClass = isFeatured
            ? "pricing-btn--summit"
            : idx === 2
            ? "pricing-btn--zenith"
            : "pricing-btn--ridge";
          const waMsg =
            currentLang === "id"
              ? "Halo tim RootUp, saya tertarik menambahkan AI Boost paket " +
                ai.name +
                " (" +
                (promoOn ? "Promo " + ai.promoPrice : ai.normalPrice) +
                ") ke website usaha saya. Boleh diskusi?"
              : "Hi RootUp team, I'm interested in adding the " +
                ai.name +
                " AI Boost (" +
                (promoOn ? "Promo " + ai.promoPrice : ai.normalPrice) +
                ") to our system. Can we discuss?";

          const featuresHtml = (ai.features[currentLang] || [])
            .map(function (f) {
              return "<li>" + escapeHtml(f) + "</li>";
            })
            .join("");

          const benefitsHtml = (ai.benefits[currentLang] || [])
            .map(function (b) {
              return "<li>" + escapeHtml(b) + "</li>";
            })
            .join("");

          const limitsHtml = (ai.limitations[currentLang] || [])
            .map(function (l) {
              return "<li>" + escapeHtml(l) + "</li>";
            })
            .join("");

          const priceBlock = promoOn
            ? '<div class="pricing-price-meta">' +
              '  <span class="pricing-price-normal">' +
              escapeHtml(ai.normalPrice) +
              "</span>" +
              '  <span class="pricing-price-sep" aria-hidden="true">/</span>' +
              '  <span class="pricing-save-text">' +
              escapeHtml(ai.savings[currentLang]) +
              "</span>" +
              "</div>" +
              '<div class="pricing-price-main">' +
              escapeHtml(ai.promoPrice) +
              "</div>"
            : '<div class="pricing-price-main">' +
              escapeHtml(ai.normalPrice) +
              "</div>";

          return (
            '<article class="pricing-col' +
            colClass +
            '">' +
            '  <header class="pricing-col-head">' +
            '    <div class="pricing-col-index">' +
            '      <span class="pricing-index-num">' +
            escapeHtml(colIndex) +
            "</span>" +
            '      <span class="pricing-index-slash" aria-hidden="true">/</span>' +
            '      <span class="pricing-index-tag">' +
            escapeHtml(colTag) +
            "</span>" +
            "    </div>" +
            '    <h3 class="pricing-tier-name">' +
            escapeHtml(ai.name) +
            "</h3>" +
            '    <p class="pricing-tier-level">' +
            escapeHtml(ai.level[currentLang]) +
            "</p>" +
            '    <div class="pricing-price-box">' +
            priceBlock +
            "    </div>" +
            "  </header>" +
            '  <div class="pricing-section">' +
            '    <p class="pricing-section-label">' +
            escapeHtml(copy.featuresLabel) +
            "</p>" +
            '    <ul class="pricing-list pricing-list--features">' +
            featuresHtml +
            "    </ul>" +
            "  </div>" +
            '  <details class="pricing-details"' +
            detailsOpenAttr +
            ">" +
            '    <summary class="pricing-details-summary">' +
            '      <span>' +
            escapeHtml(copy.detailsToggleLabel || "Lihat manfaat & keterbatasan") +
            "</span>" +
            '      <span class="pricing-details-icon" aria-hidden="true"></span>' +
            "    </summary>" +
            '    <div class="pricing-section">' +
            '      <p class="pricing-section-label">' +
            escapeHtml(copy.benefitsLabel) +
            "</p>" +
            '      <ul class="pricing-list pricing-list--benefits">' +
            benefitsHtml +
            "      </ul>" +
            "    </div>" +
            '    <div class="pricing-section pricing-section--limits">' +
            '      <p class="pricing-section-label">' +
            escapeHtml(copy.limitationsLabel) +
            "</p>" +
            '      <ul class="pricing-list pricing-list--limits">' +
            limitsHtml +
            "      </ul>" +
            "    </div>" +
            "  </details>" +
            '  <footer class="pricing-col-foot">' +
            '    <a class="pricing-btn ' +
            ctaBtnClass +
            '" href="' +
            escapeHtml(buildWhatsAppUrl(waMsg)) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(copy.aiCtaLabel) +
            "</a>" +
            "  </footer>" +
            "</article>"
          );
        })
        .join("");

      aiMount.innerHTML =
        '<div class="pricing-head">' +
        '  <div class="pricing-head-copy">' +
        '    <h2 class="section-title" id="ai-boost-heading">' +
        escapeHtml(copy.aiTitle) +
        "</h2>" +
        '    <p class="lead-text" style="margin-top:0.85rem;">' +
        escapeHtml(copy.aiLead) +
        "</p>" +
        "  </div>" +
        '  <div class="pricing-head-actions">' +
        '    <span class="pricing-ai-meta">' +
        escapeHtml(copy.aiBadge) +
        "</span>" +
        "  </div>" +
        "</div>" +
        '<div class="pricing-ledger">' +
        aiCardsHtml +
        "</div>" +
        '<div class="pricing-api-note">' +
        "  <strong>" +
        escapeHtml(copy.aiApiNoteTitle) +
        "</strong> " +
        escapeHtml(copy.aiApiNoteBody) +
        "</div>";
    }
  }

  function renderServicesPage() {
    renderPricingSection();

    const grid = document.getElementById("services-detail-grid");
    if (!grid) return;

    const delivLabel = t("servicesPage.deliverablesLabel");
    const targetLabel = t("servicesPage.targetLabel");
    const estLabel = t("servicesPage.estimateLabel");
    const consultLabel = t("servicesPage.consultCta");

    grid.innerHTML = DATA.services
      .map(function (srv, idx) {
        const listHtml = srv.deliverables[currentLang]
          .map(function (d) {
            return "<li>" + escapeHtml(d) + "</li>";
          })
          .join("");
        return (
          '<article class="service-detail-card stagger-item" style="--stagger:' +
          idx +
          '" id="' +
          escapeHtml(srv.id) +
          '">' +
          '  <div class="solution-top">' +
          '    <span class="solution-num">' +
          escapeHtml(srv.num) +
          " · " +
          escapeHtml(srv.stage[currentLang]) +
          "</span>" +
          '    <span class="solution-stage">' +
          escapeHtml(estLabel) +
          ": " +
          escapeHtml(srv.estimate[currentLang]) +
          "</span>" +
          "  </div>" +
          "  <h2>" +
          escapeHtml(srv.title[currentLang]) +
          "</h2>" +
          '  <p class="muted-text">' +
          escapeHtml(srv.desc[currentLang]) +
          "</p>" +
          '  <div class="service-benefit"><strong>' +
          escapeHtml(t("solutionsSection.benefitLabel")) +
          "</strong>" +
          escapeHtml(srv.benefit[currentLang]) +
          "</div>" +
          "  <div>" +
          '    <p class="hero-fact-label">' +
          escapeHtml(targetLabel) +
          "</p>" +
          '    <p class="service-desc">' +
          escapeHtml(srv.target[currentLang]) +
          "</p>" +
          "  </div>" +
          "  <div>" +
          '    <p class="hero-fact-label">' +
          escapeHtml(delivLabel) +
          "</p>" +
          '    <ul class="service-deliverables">' +
          listHtml +
          "</ul>" +
          "  </div>" +
          '  <div style="margin-top:auto;padding-top:0.75rem;">' +
          '    <a class="text-link" href="contact.html?service=' +
          encodeURIComponent(srv.id) +
          '">' +
          escapeHtml(consultLabel) +
          "</a>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");
  }

  function getDemoGroupIcon(groupId) {
    if (groupId === "company-profile") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>';
    }
    if (groupId === "booking") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/></svg>';
    }
    if (groupId === "katering-po") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6"/><path d="M9 16h4"/></svg>';
    }
    if (groupId === "live-tracking") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/><path d="M12 3v1"/><path d="M21 12h-1"/></svg>';
    }
    if (groupId === "ecommerce") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
    }
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h4"/></svg>';
  }

  function getDemoGroupProjects(group) {
    if (!group || !Array.isArray(group.projectSlugs)) return [];
    return group.projectSlugs
      .map(function (slug) {
        return DATA.projects.find(function (p) {
          return p.slug === slug;
        });
      })
      .filter(Boolean);
  }

  function renderDemoCategoryExplorer(container, options) {
    if (!container || !Array.isArray(DATA.demoGroups)) return;
    const opts = options || {};
    const activeGroupId = opts.activeGroupId || null;
    const isFlatAll = activeGroupId === "all";
    const isDark = Boolean(opts.isDark);
    const onSelectGroup = opts.onSelectGroup;

    const arrowSvg =
      '<svg class="demo-cat-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
    const backArrowSvg =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>';

    if (!activeGroupId) {
      const cardsHtml = DATA.demoGroups
        .map(function (group, idx) {
          const groupProjects = getDemoGroupProjects(group);
          const liveCount = groupProjects.filter(function (p) {
            return Boolean(p.liveUrl);
          }).length;
          const hasCustom = groupProjects.some(function (p) {
            return Boolean(p.isCustomOffer);
          });
          const countText =
            liveCount +
            " " +
            (liveCount === 1 && currentLang === "en" ? "Live Demo" : t("demoHub.demoCountSuffix")) +
            (hasCustom ? " " + t("demoHub.customLabel") : "");

          const nichesHtml = (group.niches[currentLang] || [])
            .map(function (niche) {
              return '<span class="demo-cat-niche">' + escapeHtml(niche) + "</span>";
            })
            .join("");

          return (
            '<button type="button" class="demo-cat-card stagger-item" data-demo-group="' +
            escapeHtml(group.id) +
            '" style="--stagger:' +
            idx +
            '" aria-label="' +
            escapeHtml(group.title[currentLang] + ", " + t("demoHub.viewGroupCta")) +
            '">' +
            '  <div class="demo-cat-preview smooth-media-frame">' +
            '    <img class="smooth-img" src="' +
            escapeHtml(group.previewImage) +
            '" alt="" width="640" height="320" loading="lazy" decoding="async">' +
            '    <span class="demo-cat-preview-scrim" aria-hidden="true"></span>' +
            '    <span class="demo-cat-index">' +
            escapeHtml(group.num) +
            "</span>" +
            '    <span class="demo-cat-count"><span class="demo-cat-dot" aria-hidden="true"></span>' +
            escapeHtml(countText) +
            "</span>" +
            "  </div>" +
            '  <div class="demo-cat-body">' +
            '    <div class="demo-cat-head">' +
            '      <span class="demo-cat-icon">' +
            getDemoGroupIcon(group.id) +
            "</span>" +
            '      <h3 class="demo-cat-title">' +
            escapeHtml(group.title[currentLang]) +
            "</h3>" +
            "    </div>" +
            '    <p class="demo-cat-desc">' +
            escapeHtml(group.desc[currentLang]) +
            "</p>" +
            '    <div class="demo-cat-niches" aria-label="' +
            escapeHtml(t("demoHub.nicheLabel")) +
            '">' +
            nichesHtml +
            "</div>" +
            '    <div class="demo-cat-foot">' +
            '      <div class="demo-cat-price-wrap">' +
            '        <strong class="demo-cat-price">' +
            escapeHtml(group.startPrice[currentLang]) +
            "</strong>" +
            '        <span class="demo-cat-price-note">' +
            escapeHtml(group.priceNote[currentLang]) +
            "</span>" +
            "      </div>" +
            '      <span class="demo-cat-cta">' +
            escapeHtml(t("demoHub.viewGroupCta")) +
            arrowSvg +
            "</span>" +
            "    </div>" +
            "  </div>" +
            "</button>"
          );
        })
        .join("");

      const flatToggleHtml = opts.allowFlatToggle
        ? '<div class="demo-hub-foot-bar">' +
          '  <button type="button" class="demo-flat-toggle" data-demo-group="all">' +
          escapeHtml(t("demoHub.viewAllFlat")) +
          arrowSvg +
          "</button>" +
          "</div>"
        : "";

      const customBannerHtml =
        '<div class="demo-niche-callout' +
        (isDark ? " is-dark-surface" : "") +
        '">' +
        "  <div>" +
        "    <strong>" +
        escapeHtml(
          currentLang === "id"
            ? "Butuh sistem khusus di luar 6 kategori di atas?"
            : "Need a custom system beyond these 6 categories?"
        ) +
        "</strong>" +
        "    <p>" +
        escapeHtml(
          currentLang === "id"
            ? "Ceritakan alur operasional usaha Anda lewat WhatsApp, mulai dari portal reseller, manajemen jadwal internal, sampai integrasi stok khusus."
            : "Tell us your operational workflow on WhatsApp, from reseller portals and internal scheduling to tailored inventory sync."
        ) +
        "</p>" +
        "  </div>" +
        '  <a class="btn btn-primary" href="' +
        escapeHtml(buildWhatsAppUrl()) +
        '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(t("projectsSection.discussCustom")) +
        "</a>" +
        "</div>";

      container.innerHTML =
        '<div class="demo-cat-grid' +
        (isDark ? " is-dark" : "") +
        '">' +
        cardsHtml +
        "</div>" +
        customBannerHtml +
        flatToggleHtml;
    } else if (isFlatAll) {
      const switcherHtml = DATA.demoGroups
        .map(function (g) {
          return (
            '<button type="button" class="demo-switch-pill" data-demo-group="' +
            escapeHtml(g.id) +
            '">' +
            '<span class="demo-switch-num">' +
            escapeHtml(g.num) +
            "</span>" +
            escapeHtml(g.title[currentLang]) +
            "</button>"
          );
        })
        .join("");

      const cardsHtml = DATA.projects
        .map(function (p, idx) {
          return renderProjectCard(p, true, idx);
        })
        .join("");

      container.innerHTML =
        '<div class="demo-drilldown is-entering' +
        (isDark ? " is-dark" : "") +
        '">' +
        '  <div class="demo-drilldown-bar">' +
        '    <button type="button" class="demo-back-btn" data-demo-group="">' +
        backArrowSvg +
        "<span>" +
        escapeHtml(t("demoHub.backToCategories")) +
        "</span></button>" +
        '    <div class="demo-switcher-pills" role="group" aria-label="Pilih kategori demo">' +
        switcherHtml +
        "    </div>" +
        "  </div>" +
        '  <div class="projects-grid demo-sub-grid">' +
        cardsHtml +
        "  </div>" +
        "</div>";
    } else {
      const activeGroup =
        DATA.demoGroups.find(function (g) {
          return g.id === activeGroupId;
        }) || DATA.demoGroups[0];
      const subProjects = getDemoGroupProjects(activeGroup);

      const switcherHtml = DATA.demoGroups
        .map(function (g) {
          const selected = g.id === activeGroup.id;
          return (
            '<button type="button" class="demo-switch-pill' +
            (selected ? " is-active" : "") +
            '" data-demo-group="' +
            escapeHtml(g.id) +
            '" aria-pressed="' +
            (selected ? "true" : "false") +
            '">' +
            '<span class="demo-switch-num">' +
            escapeHtml(g.num) +
            "</span>" +
            escapeHtml(g.title[currentLang]) +
            "</button>"
          );
        })
        .join("");

      const cardsHtml = subProjects
        .map(function (p, idx) {
          return renderProjectCard(p, false, idx);
        })
        .join("");

      const waCustomMsg =
        currentLang === "id"
          ? "Halo tim RootUp, saya tertarik dengan kategori " +
            activeGroup.title.id +
            " dan ingin tanya contoh/pembuatan untuk jenis usaha saya."
          : "Hello RootUp team, I am interested in the " +
            activeGroup.title.en +
            " category and would like to ask about a custom version for my business.";

      container.innerHTML =
        '<div class="demo-drilldown is-entering' +
        (isDark ? " is-dark" : "") +
        '">' +
        '  <div class="demo-drilldown-bar">' +
        '    <button type="button" class="demo-back-btn" data-demo-group="">' +
        backArrowSvg +
        "<span>" +
        escapeHtml(t("demoHub.backBtn")) +
        "</span></button>" +
        '    <div class="demo-switcher-pills" role="group" aria-label="Pilih kategori demo">' +
        switcherHtml +
        "    </div>" +
        "  </div>" +
        '  <div class="demo-drilldown-head">' +
        '    <div class="demo-drilldown-title-row">' +
        '      <span class="demo-drilldown-num">' +
        escapeHtml(activeGroup.num) +
        "</span>" +
        '      <h3 class="demo-drilldown-title">' +
        escapeHtml(activeGroup.title[currentLang]) +
        "</h3>" +
        '      <span class="demo-drilldown-price">' +
        escapeHtml(activeGroup.startPrice[currentLang]) +
        " &middot; " +
        escapeHtml(activeGroup.priceNote[currentLang]) +
        "</span>" +
        "    </div>" +
        '    <p class="demo-drilldown-desc">' +
        escapeHtml(activeGroup.desc[currentLang]) +
        "</p>" +
        "  </div>" +
        '  <div class="projects-grid demo-sub-grid' +
        (subProjects.length === 1 ? " is-single" : "") +
        '">' +
        cardsHtml +
        "  </div>" +
        '  <div class="demo-niche-callout">' +
        "    <div>" +
        "      <strong>" +
        escapeHtml(t("demoHub.customBannerTitle")) +
        "</strong>" +
        "      <p>" +
        escapeHtml(activeGroup.customHint[currentLang]) +
        "</p>" +
        "    </div>" +
        '    <a class="btn btn-primary" href="' +
        escapeHtml(buildWhatsAppUrl(waCustomMsg)) +
        '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(t("demoHub.customBannerBtn")) +
        "</a>" +
        "  </div>" +
        "</div>";
    }

    container.querySelectorAll("[data-demo-group]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextId = btn.getAttribute("data-demo-group") || null;
        if (typeof onSelectGroup === "function") {
          onSelectGroup(nextId);
        }
      });
    });

    normalizeTopLevelLinks();
    enhanceMotionPrimitives();
  }

  function renderHomeDemoHub() {
    const projectsEl = document.getElementById("home-projects-grid");
    if (!projectsEl) return;

    const featuredList = t("projectsSection.featuredDemos") || [];
    const tryLabel = t("projectsSection.tryDemo") || "Coba Demo";
    const allDemosLabel = t("projectsSection.cta") || "Lihat Semua Contoh (11 Demo)";
    const allDemosHref = "projects.html";

    const cardsHtml = featuredList
      .map(function (entry, idx) {
        const project = DATA.projects.find(function (p) {
          return p.slug === entry.slug;
        });
        if (!project) return "";
        const pName = getProjectName(project);
        const href = project.liveUrl || ("project-detail.html?slug=" + encodeURIComponent(project.slug));
        return (
          '<article class="home-demo-card stagger-item" style="--stagger:' +
          idx +
          '">' +
          '  <a class="home-demo-media smooth-media-frame" href="' +
          escapeHtml(href) +
          '" aria-label="' +
          escapeHtml(pName) +
          '">' +
          '    <img class="smooth-img" src="' +
          escapeHtml(project.poster) +
          '" alt="Pratinjau ' +
          escapeHtml(pName) +
          '" width="960" height="600" loading="eager" decoding="async">' +
          "  </a>" +
          '  <div class="home-demo-body">' +
          '    <span class="home-demo-cat">' +
          escapeHtml(entry.categoryLabel) +
          "</span>" +
          '    <h3 class="home-demo-title">' +
          escapeHtml(pName) +
          "</h3>" +
          '    <p class="home-demo-desc">' +
          escapeHtml(entry.shortDesc) +
          "</p>" +
          '    <div class="home-demo-actions">' +
          '      <a class="home-demo-btn" href="' +
          escapeHtml(href) +
          '">' +
          escapeHtml(tryLabel) +
          "</a>" +
          "    </div>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");

    projectsEl.innerHTML =
      '<div class="home-demos-grid">' +
      cardsHtml +
      "</div>" +
      '<div class="home-demos-more">' +
      '  <a class="btn btn-outline-light" href="' +
      escapeHtml(allDemosHref) +
      '">' +
      escapeHtml(allDemosLabel) +
      "</a>" +
      "</div>";

    normalizeTopLevelLinks();
    initSmoothImages();
  }

  function renderProjectsPage() {
    const hubEl = document.getElementById("projects-hub-mount");
    const legendEl = document.getElementById("projects-status-legend");

    const params = new URLSearchParams(window.location.search);
    const urlCat = params.get("kategori");
    const validGroupIds = (DATA.demoGroups || []).map(function (g) {
      return g.id;
    });
    if (urlCat === "all" || validGroupIds.indexOf(urlCat) !== -1) {
      currentFilter = urlCat;
    } else {
      currentFilter = null;
    }

    if (hubEl) {
      renderDemoCategoryExplorer(hubEl, {
        activeGroupId: currentFilter,
        isDark: false,
        allowFlatToggle: true,
        onSelectGroup: function (nextId) {
          currentFilter = nextId;
          try {
            const nextUrl = new URL(window.location.href);
            if (nextId) {
              nextUrl.searchParams.set("kategori", nextId);
            } else {
              nextUrl.searchParams.delete("kategori");
            }
            window.history.pushState({ spa: true }, "", nextUrl.pathname + nextUrl.search + nextUrl.hash);
          } catch (_) {}
          renderProjectsPage();
          const sec = hubEl.closest("section");
          if (sec) {
            const top = sec.getBoundingClientRect().top + window.scrollY - 76;
            window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion ? "auto" : "smooth" });
          }
        }
      });
    }

    if (legendEl) {
      const keys = ["demo", "client"];
      legendEl.innerHTML =
        "<strong>" +
        escapeHtml(t("projectsPage.legendTitle")) +
        "</strong>" +
        keys
          .map(function (k) {
            const st = DATA.statusTypes[k];
            return (
              '<span class="status-legend-item">' +
              '<span class="status-badge ' +
              escapeHtml(st.className) +
              '">' +
              escapeHtml(st.label[currentLang]) +
              "</span>" +
              "<span>" +
              escapeHtml(st.desc[currentLang]) +
              "</span>" +
              "</span>"
            );
          })
          .join("");
    }
  }

  function renderCaseStudyDetail() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug") || DATA.projects[0].slug;
    const projectIndex = DATA.projects.findIndex(function (p) {
      return p.slug === slug;
    });
    const project = projectIndex !== -1 ? DATA.projects[projectIndex] : DATA.projects[0];
    const nextProject = DATA.projects[(projectIndex !== -1 ? projectIndex + 1 : 1) % DATA.projects.length];
    const statusInfo = DATA.statusTypes[project.status] || DATA.statusTypes.demo;
    const cs = project.caseStudy;
    const secLabels = t("detailPage.sections");

    const pName = getProjectName(project);
    const nextName = getProjectName(nextProject);
    const siteUrl = (DATA.config.siteUrl || "https://www.rootup.click").replace(/\/$/, "");
    const rawDetailTitle =
      pName +
      (currentLang === "id" ? " | Rincian Demo Sistem | RootUp" : " | System Demo Details | RootUp");
    const detailTitle = rawDetailTitle.length > 62 ? pName + " | RootUp" : rawDetailTitle;
    const rawDesc =
      (project.summary && project.summary[currentLang]) ||
      (cs && cs.overview && cs.overview[currentLang]) ||
      t("meta.detailDesc");
    const detailDesc = rawDesc.length > 160 ? rawDesc.slice(0, 157).replace(/\s+\S*$/, "") + "..." : rawDesc;
    const detailCanonical = siteUrl + "/demo-detail?slug=" + encodeURIComponent(project.slug);
    const detailImage = project.poster
      ? siteUrl + "/" + project.poster.replace(/^\/+/, "").replace(/\.webp$/i, ".jpg")
      : siteUrl + "/assets/images/og-rootup.jpg";

    updateSeoMeta({
      title: detailTitle,
      description: detailDesc,
      canonical: detailCanonical,
      image: detailImage
    });

    const headMount = document.getElementById("case-header-mount");
    if (headMount) {
      headMount.innerHTML =
        '<nav class="breadcrumb" aria-label="Breadcrumb">' +
        '  <a href="projects.html">' +
        escapeHtml(t("detailPage.backToProjects")) +
        "</a>" +
        '  <span aria-hidden="true">/</span>' +
        "  <span>" +
        escapeHtml(pName) +
        "</span>" +
        "</nav>" +
        '<div class="project-meta">' +
        '  <span class="project-category">' +
        escapeHtml(getProjectCategoryLabel(project)) +
        "</span>" +
        '  <span class="status-badge ' +
        escapeHtml(statusInfo.className) +
        '">' +
        escapeHtml(statusInfo.label[currentLang]) +
        "</span>" +
        "</div>" +
        "<h1>" +
        escapeHtml(pName) +
        "</h1>" +
        '<p class="lead-text">' +
        escapeHtml(project.summary[currentLang]) +
        "</p>" +
        (project.liveUrl
          ? '<div style="margin-top:1.35rem;"><a class="btn btn-primary" href="' +
            escapeHtml(project.liveUrl) +
            '">' +
            escapeHtml(t("detailPage.liveBtn")) +
            "</a></div>"
          : "") +
        '<dl class="case-meta-strip">' +
        '  <div class="case-meta-item"><dt>' +
        escapeHtml(t("detailPage.metaCategory")) +
        "</dt><dd>" +
        escapeHtml(getProjectCategoryLabel(project)) +
        "</dd></div>" +
        '  <div class="case-meta-item"><dt>' +
        escapeHtml(t("detailPage.metaStatus")) +
        "</dt><dd>" +
        escapeHtml(statusInfo.label[currentLang]) +
        "</dd></div>" +
        '  <div class="case-meta-item"><dt>' +
        escapeHtml(t("detailPage.metaTarget")) +
        "</dt><dd>" +
        escapeHtml(project.clientType[currentLang]) +
        "</dd></div>" +
        '  <div class="case-meta-item"><dt>' +
        escapeHtml(t("detailPage.metaYear")) +
        "</dt><dd>" +
        escapeHtml(project.year) +
        "</dd></div>" +
        "</dl>" +
        '<div class="case-hero-visual">' +
        renderProjectVideoMarkup(project, false) +
        "</div>" +
        '<p class="showcase-disclaimer">' +
        escapeHtml(t("projectsSection.photoDisclaimer")) +
        "</p>";
    }

    const tocMount = document.getElementById("case-toc-list");
    if (tocMount) {
      const ids = ["overview", "background", "challenges", "solutions", "features", "result", "demo"];
      tocMount.innerHTML = ids
        .map(function (id) {
          return (
            '<li><a class="case-toc-link" href="#sec-' +
            id +
            '">' +
            escapeHtml(secLabels[id]) +
            "</a></li>"
          );
        })
        .join("");
    }

    const bodyMount = document.getElementById("case-article-mount");
    if (bodyMount) {
      const renderBullets = function (arr) {
        return (
          '<ul class="case-list">' +
          arr
            .map(function (item) {
              return "<li>" + escapeHtml(item) + "</li>";
            })
            .join("") +
          "</ul>"
        );
      };

      const techHtml = project.techStack
        .map(function (tech) {
          return '<span class="tech-tag">' + escapeHtml(tech) + "</span>";
        })
        .join("");

      const demoBlock = project.liveUrl
        ? '<p><a class="btn btn-primary" href="' +
          escapeHtml(project.liveUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(t("detailPage.liveBtn")) +
          "</a></p>"
        : '<p class="muted-text">' + escapeHtml(t("detailPage.demoUnavailable")) + "</p>";

      const metricsCardHtml =
        project.metrics && project.liveUrl
          ? '<div class="case-metrics-card">' +
            '  <div class="case-metrics-head">' +
            '    <h3 class="case-metrics-title">' + escapeHtml(t("detailPage.metricsTitle")) + "</h3>" +
            '    <span class="case-metrics-source">' + escapeHtml(t("detailPage.metricsSource")) + "</span>" +
            "  </div>" +
            '  <div class="case-metrics-grid">' +
            '    <div class="case-metric-cell"><span class="case-metric-value">' + escapeHtml(String(project.metrics.performance)) + '<span class="case-metric-unit">/100</span></span><span class="case-metric-label">' + escapeHtml(t("detailPage.metricsPerf")) + "</span></div>" +
            '    <div class="case-metric-cell"><span class="case-metric-value">' + escapeHtml(String(project.metrics.accessibility)) + '<span class="case-metric-unit">/100</span></span><span class="case-metric-label">' + escapeHtml(t("detailPage.metricsA11y")) + "</span></div>" +
            '    <div class="case-metric-cell"><span class="case-metric-value">' + escapeHtml(String(project.metrics.bestPractices)) + '<span class="case-metric-unit">/100</span></span><span class="case-metric-label">' + escapeHtml(t("detailPage.metricsBp")) + "</span></div>" +
            '    <div class="case-metric-cell"><span class="case-metric-value">' + escapeHtml(String(project.metrics.seo)) + '<span class="case-metric-unit">/100</span></span><span class="case-metric-label">' + escapeHtml(t("detailPage.metricsSeo")) + "</span></div>" +
            "  </div>" +
            '  <div class="case-metrics-foot">' +
            '    <span>' + escapeHtml(currentLang === "id" ? "Cepat dibuka di HP · Mudah dicari di Google" : "Fast on mobile · Easy to find on Google") + "</span>" +
            '    <a class="case-metrics-verify" href="https://pagespeed.web.dev/analysis?url=' + encodeURIComponent(siteUrl + "/" + project.liveUrl.replace(/^\/+/, "")) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t("detailPage.metricsVerify")) + " &nearr;</a>" +
            "  </div>" +
            "</div>"
          : "";

      bodyMount.innerHTML =
        '<section class="case-block" id="sec-overview">' +
        "  <h2>" + escapeHtml(secLabels.overview) + "</h2>" +
        "  <p>" + escapeHtml(cs.overview[currentLang]) + "</p>" +
        '  <div class="case-callout"><strong>' +
        escapeHtml(t("detailPage.contributionLabel")) +
        "</strong>" +
        escapeHtml(project.contributionNote[currentLang]) +
        "</div>" +
        "</section>" +
        '<section class="case-block" id="sec-background">' +
        "  <h2>" + escapeHtml(secLabels.background) + "</h2>" +
        "  <p>" + escapeHtml(cs.background[currentLang]) + "</p>" +
        "</section>" +
        '<section class="case-block" id="sec-challenges">' +
        "  <h2>" + escapeHtml(secLabels.challenges) + "</h2>" +
        renderBullets(cs.challenges[currentLang]) +
        "</section>" +
        '<section class="case-block" id="sec-solutions">' +
        "  <h2>" + escapeHtml(secLabels.solutions) + "</h2>" +
        "  <p>" + escapeHtml(cs.solutions[currentLang]) + "</p>" +
        "</section>" +
        '<section class="case-block" id="sec-features">' +
        "  <h2>" + escapeHtml(secLabels.features) + "</h2>" +
        renderBullets(cs.features[currentLang]) +
        "</section>" +
        '<section class="case-block" id="sec-result">' +
        "  <h2>" + escapeHtml(secLabels.result) + "</h2>" +
        "  <p>" + escapeHtml(cs.result[currentLang]) + "</p>" +
        "</section>" +
        '<section class="case-block" id="sec-demo">' +
        "  <h2>" + escapeHtml(secLabels.demo) + "</h2>" +
        metricsCardHtml +
        '  <p class="hero-fact-label" style="margin-bottom:0.6rem;">' +
        escapeHtml(t("detailPage.techLabel")) +
        "</p>" +
        '  <div class="project-tech" style="margin-bottom:1.25rem;">' +
        techHtml +
        "</div>" +
        demoBlock +
        '  <div class="form-submit-row" style="margin-top:2rem;padding-top:1.5rem;border-top:1px solid var(--border);">' +
        '    <a class="text-link" href="project-detail.html?slug=' +
        encodeURIComponent(nextProject.slug) +
        '">' +
        escapeHtml(t("detailPage.nextProject")) +
        ": " +
        escapeHtml(nextName) +
        "</a>" +
        '    <a class="btn btn-primary" href="contact.html?service=' +
        encodeURIComponent(project.category) +
        '">' +
        escapeHtml(t("detailPage.discussProject")) +
        "</a>" +
        "  </div>" +
        "</section>";
    }
  }

  /* ========================================================================
     Contact Page Select Options & Validated Form Handler
     ======================================================================== */
  function renderContactOptions() {
    const serviceSelect = document.getElementById("field-service");
    const budgetSelect = document.getElementById("field-budget");
    const emailDisplay = document.getElementById("contact-email-display");
    const locationDisplay = document.getElementById("contact-location-display");

    if (emailDisplay) {
      emailDisplay.textContent = DATA.config.email;
      emailDisplay.setAttribute("href", "mailto:" + DATA.config.email);
    }
    if (locationDisplay) {
      locationDisplay.textContent =
        DATA.config.location + " · " + DATA.config.serviceArea[currentLang];
    }

    if (serviceSelect) {
      const prevVal =
        serviceSelect.value || new URLSearchParams(window.location.search).get("service") || "";
      const opts = [
        '<option value="">' + escapeHtml(t("contactPage.placeholders.serviceDefault")) + "</option>"
      ];
      DATA.services.forEach(function (srv) {
        opts.push(
          '<option value="' +
            escapeHtml(srv.id) +
            '">' +
            escapeHtml(srv.title[currentLang]) +
            "</option>"
        );
      });
      opts.push(
        '<option value="consultation">' +
          escapeHtml(t("contactPage.serviceConsult")) +
          "</option>"
      );
      serviceSelect.innerHTML = opts.join("");
      if (prevVal) serviceSelect.value = prevVal;
    }

    if (budgetSelect) {
      const prevBudget = budgetSelect.value;
      const bOpts = [
        '<option value="">' + escapeHtml(t("contactPage.placeholders.budgetDefault")) + "</option>"
      ];
      (t("contactPage.budgetOptions") || []).forEach(function (label) {
        bOpts.push('<option value="' + escapeHtml(label) + '">' + escapeHtml(label) + "</option>");
      });
      budgetSelect.innerHTML = bOpts.join("");
      if (prevBudget) budgetSelect.value = prevBudget;
    }
  }

  function initContactForm() {
    const form = document.getElementById("rootup-contact-form");
    if (!form || form.hasAttribute("data-form-bound")) return;
    form.setAttribute("data-form-bound", "true");

    const fields = {
      fullName: document.getElementById("field-fullname"),
      businessName: document.getElementById("field-business"),
      email: document.getElementById("field-email"),
      service: document.getElementById("field-service"),
      budget: document.getElementById("field-budget"),
      description: document.getElementById("field-description")
    };

    const submitBtn = document.getElementById("contact-submit-btn");
    const successBox = document.getElementById("form-success");
    const errorBox = document.getElementById("form-error");
    const successWaLink = document.getElementById("form-success-wa");

    function setFieldError(inputEl, msg) {
      const wrap = inputEl.closest(".field");
      const errEl = wrap ? wrap.querySelector(".field-error") : null;
      if (wrap) wrap.classList.toggle("has-error", Boolean(msg));
      inputEl.setAttribute("aria-invalid", msg ? "true" : "false");
      if (errEl) errEl.textContent = msg || "";
    }

    function validateAll() {
      let valid = true;
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!fields.fullName.value.trim()) {
        setFieldError(fields.fullName, t("contactPage.errors.fullName"));
        valid = false;
      } else {
        setFieldError(fields.fullName, "");
      }

      if (!fields.businessName.value.trim()) {
        setFieldError(fields.businessName, t("contactPage.errors.businessName"));
        valid = false;
      } else {
        setFieldError(fields.businessName, "");
      }

      const emailVal = fields.email.value.trim();
      if (!emailVal) {
        setFieldError(fields.email, t("contactPage.errors.emailRequired"));
        valid = false;
      } else if (!emailRe.test(emailVal)) {
        setFieldError(fields.email, t("contactPage.errors.emailInvalid"));
        valid = false;
      } else {
        setFieldError(fields.email, "");
      }

      if (!fields.service.value) {
        setFieldError(fields.service, t("contactPage.errors.service"));
        valid = false;
      } else {
        setFieldError(fields.service, "");
      }

      if (fields.description.value.trim().length < 15) {
        setFieldError(fields.description, t("contactPage.errors.description"));
        valid = false;
      } else {
        setFieldError(fields.description, "");
      }

      return valid;
    }

    Object.keys(fields).forEach(function (k) {
      if (!fields[k]) return;
      fields[k].addEventListener("input", function () {
        if (fields[k].closest(".field").classList.contains("has-error")) {
          validateAll();
        }
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (successBox) successBox.hidden = true;
      if (errorBox) errorBox.hidden = true;

      if (!validateAll()) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const selectedServiceText =
        fields.service.options[fields.service.selectedIndex]?.text || fields.service.value;

      const payload = {
        fullName: fields.fullName.value.trim(),
        businessName: fields.businessName.value.trim(),
        email: fields.email.value.trim(),
        service: selectedServiceText,
        budget: fields.budget.value || "-",
        description: fields.description.value.trim(),
        language: currentLang
      };

      const summaryText =
        "Halo tim RootUp,\n" +
        "Nama: " + payload.fullName + "\n" +
        "Usaha / Toko: " + payload.businessName + "\n" +
        "Email: " + payload.email + "\n" +
        "Kebutuhan Utama: " + payload.service + "\n" +
        "Skala Proyek: " + payload.budget + "\n" +
        "Cerita Kebutuhan: " + payload.description;

      submitBtn.disabled = true;
      submitBtn.removeAttribute("data-roll-done");
      submitBtn.textContent = t("contactPage.labels.submitting");

      const completeSuccess = function () {
        submitBtn.disabled = false;
        submitBtn.removeAttribute("data-roll-done");
        submitBtn.textContent = t("contactPage.labels.submit");
        enhanceKineticButtons();
        if (successWaLink) {
          successWaLink.setAttribute("href", buildWhatsAppUrl(summaryText));
        }
        if (successBox) {
          successBox.hidden = false;
          successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
        form.reset();
        renderContactOptions();
      };

      if (DATA.config.formEndpoint) {
        fetch(DATA.config.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        })
          .then(function (res) {
            if (!res.ok) throw new Error("Form endpoint error");
            completeSuccess();
          })
          .catch(function () {
            submitBtn.disabled = false;
            submitBtn.removeAttribute("data-roll-done");
            submitBtn.textContent = t("contactPage.labels.submit");
            enhanceKineticButtons();
            if (errorBox) errorBox.hidden = false;
          });
      } else {
        window.setTimeout(completeSuccess, 280);
      }
    });
  }

  /* ========================================================================
     Choreographed Scroll Reveal Observer
     ======================================================================== */
  function initRevealObserver() {
    const nodes = document.querySelectorAll(".reveal:not(.is-visible), .stagger-item:not(.is-visible)");
    if (!nodes.length) return;
    const isMobileLite = window.matchMedia && window.matchMedia("(max-width: 767px)").matches;
    if (prefersReducedMotion || isMobileLite || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) {
        n.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );

    nodes.forEach(function (n) {
      observer.observe(n);
    });
  }

  /* ========================================================================
     Minimalist Espresso Preloader (~0.9s) + Synchronized Hero Reveal
     ======================================================================== */
  function runPreloaderAndHeroReveal() {
    const hero = document.querySelector(".hero-editorial, .hero-cinema, .hero-dark");
    const preloader = document.getElementById("site-preloader");
    const revealHero = function () {
      if (hero) hero.classList.add("hero-ready");
    };

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem("rootup_preloader_seen") === "1";
    } catch (_) {
      alreadySeen = false;
    }

    const isMobileViewport =
      window.matchMedia && window.matchMedia("(max-width: 900px)").matches;

    if (!preloader || prefersReducedMotion || alreadySeen || isMobileViewport) {
      if (preloader) preloader.classList.add("is-done");
      window.requestAnimationFrame(revealHero);
      return;
    }

    const barFill = document.getElementById("preloader-bar-fill");
    const countEl = document.getElementById("preloader-count");
    const duration = 420; // ~0.42s count + ~0.44s curtain wipe for faster LCP
    const start = performance.now();
    let finished = false;

    const finishPreloader = function () {
      if (finished) return;
      finished = true;
      try {
        window.sessionStorage.setItem("rootup_preloader_seen", "1");
      } catch (_) {}
      if (barFill) barFill.style.transform = "scaleX(1)";
      if (countEl) countEl.textContent = "100";
      preloader.classList.add("is-exiting");
      // Trigger staggered Hero text reveal just as the curtain clears the viewport
      window.setTimeout(revealHero, 160);
      window.setTimeout(function () {
        preloader.classList.add("is-done");
      }, 480);
    };

    const tick = function (now) {
      if (finished) return;
      const elapsed = now - start;
      const raw = Math.min(1, elapsed / duration);
      // Expo ease-out curve for crisp studio feel
      const eased = raw === 1 ? 1 : 1 - Math.pow(2, -10 * raw);
      if (barFill) barFill.style.transform = "scaleX(" + eased.toFixed(4) + ")";
      if (countEl) {
        const val = Math.round(eased * 100);
        countEl.textContent = val < 10 ? "0" + val : String(val);
      }
      if (raw < 1) {
        window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(finishPreloader, 45);
      }
    };

    window.requestAnimationFrame(tick);
    // Hard failsafe so preloader can never block page in backgrounded tabs
    window.setTimeout(finishPreloader, 850);
  }

  const CLEAN_DEMO_MAP = {
    "demos/selaras-booking": "/demo/soraia-villa/",
    "demos/kovara-pilates": "/demo/kovara-pilates/",
    "demos/ruang-lensa": "/demo/ruang-lensa/",
    "demos/kopi-sanna-pos": "/demo/kedai-morva/",
    "demos/ruang-karya-interior": "/demo/teras-vora/",
    "demos/naya-clinic": "/demo/naya-clinic/",
    "demos/loka-wedding": "/demo/loka-wedding/",
    "demos/karsa-goods": "/demo/nuvra-goods/",
    "demos/garasi-raka-tracking": "/demo/kora-fix/",
    "demos/tapak-lab": "/demo/tapak-lab/",
    "demos/dapur-nusa-catering": "/demo/dapur-nusa/"
  };

  function isHostedCleanMode() {
    return (
      window.location.protocol !== "file:" &&
      window.location.hostname !== "127.0.0.1" &&
      window.location.hostname !== "localhost"
    );
  }

  function mapCleanDemoHref(raw) {
    if (!raw || !isHostedCleanMode()) return raw;
    const m = raw.match(/^\/?(demos\/[^/?#]+)(?:\/index\.html|\/)?([?#].*)?$/i);
    if (!m) return raw;
    const mapped = CLEAN_DEMO_MAP[m[1].toLowerCase()];
    return (mapped || "/" + m[1] + "/") + (m[2] || "");
  }

  function normalizeTopLevelLinks() {
    if (!isHostedCleanMode()) return;
    const map = {
      "index.html": "/",
      "projects.html": "/demo",
      "projects": "/demo",
      "services.html": "/pricelist",
      "services": "/pricelist",
      "about.html": "/tim",
      "about": "/tim",
      "contact.html": "/kontak",
      "contact": "/kontak",
      "project-detail.html": "/demo-detail",
      "project-detail": "/demo-detail"
    };
    document.querySelectorAll("a[href]").forEach(function (a) {
      const raw = a.getAttribute("href");
      if (!raw || raw.indexOf("http") === 0 || raw.indexOf("#") === 0 || raw.indexOf("mailto:") === 0 || raw.indexOf("tel:") === 0) return;

      if (/^\/?demos\//i.test(raw)) {
        a.setAttribute("href", mapCleanDemoHref(raw));
        return;
      }

      const match = raw.match(/^\/?(index\.html|services\.html|services|projects\.html|projects|about\.html|about|contact\.html|contact|project-detail\.html|project-detail)([?#].*)?$/i);
      if (match) {
        const cleanBase = map[match[1].toLowerCase()];
        if (cleanBase) a.setAttribute("href", cleanBase + (match[2] || ""));
      }
    });
  }

  function initSpaRouter(initialRawMainHtml) {
    if (window.location.protocol === "file:" || !window.fetch || !window.history || !window.history.pushState) {
      return;
    }

    const pageCache = new Map();
    const inflight = new Map();
    let navSeq = 0;

    const canonicalPath = function (pathname) {
      const clean = String(pathname || "/").toLowerCase().replace(/\/+$/, "") || "/";
      if (clean === "/" || clean === "/index.html") return "/";
      if (clean === "/demo" || clean === "/projects" || clean === "/projects.html") return "/demo";
      if (clean === "/pricelist" || clean === "/services" || clean === "/services.html") return "/pricelist";
      if (clean === "/tim" || clean === "/about" || clean === "/about.html") return "/tim";
      if (clean === "/kontak" || clean === "/contact" || clean === "/contact.html") return "/kontak";
      if (clean === "/demo-detail" || clean === "/project-detail" || clean === "/project-detail.html") return "/demo-detail";
      if (clean.endsWith(".html")) return clean.slice(0, -5);
      return clean;
    };

    const getRouteKey = function (pathname) {
      const p = canonicalPath(pathname);
      if (p === "/") return "home";
      if (p === "/demo") return "projects";
      if (p === "/demo-detail") return "detail";
      if (p === "/pricelist") return "services";
      if (p === "/tim") return "about";
      if (p === "/kontak") return "contact";
      return "";
    };

    const getRouteIndex = function (routeKey) {
      if (routeKey === "home") return 0;
      if (routeKey === "projects" || routeKey === "detail") return 1;
      if (routeKey === "services") return 2;
      if (routeKey === "about") return 3;
      if (routeKey === "contact") return 4;
      return -1;
    };

    const parseDocumentHtml = function (htmlText, fallbackPath) {
      const doc = new DOMParser().parseFromString(htmlText, "text/html");
      const nextMain = doc.getElementById("main-content");
      if (!nextMain) return null;
      const pageKey = (doc.body && doc.body.getAttribute("data-page")) || getRouteKey(fallbackPath) || "home";
      const canonicalEl = doc.querySelector('link[rel="canonical"]');
      const descEl = doc.querySelector('meta[name="description"]');
      return {
        pageKey: pageKey,
        title: doc.title || document.title,
        description: descEl ? descEl.getAttribute("content") : "",
        canonical: canonicalEl ? canonicalEl.getAttribute("href") : "",
        mainHtml: nextMain.innerHTML
      };
    };

    const fetchPageData = function (urlObj) {
      const cacheKey = canonicalPath(urlObj.pathname);
      if (pageCache.has(cacheKey)) {
        return Promise.resolve(pageCache.get(cacheKey));
      }
      if (inflight.has(cacheKey)) {
        return inflight.get(cacheKey);
      }
      const p = fetch(urlObj.pathname, { credentials: "same-origin" })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.text();
        })
        .then(function (html) {
          const parsed = parseDocumentHtml(html, urlObj.pathname);
          if (!parsed) throw new Error("Missing #main-content");
          pageCache.set(cacheKey, parsed);
          return parsed;
        })
        .finally(function () {
          inflight.delete(cacheKey);
        });
      inflight.set(cacheKey, p);
      return p;
    };

    const syncActiveNav = function (pageKey) {
      const targetKey = pageKey === "detail" ? "projects" : pageKey;
      const matchLink = function (el) {
        const href = el.getAttribute("href") || "";
        try {
          const u = new URL(href, window.location.href);
          const k = getRouteKey(u.pathname);
          if (k === targetKey) el.setAttribute("aria-current", "page");
          else el.removeAttribute("aria-current");
        } catch (_) {}
      };
      document.querySelectorAll(".nav-link, .mobile-nav-link").forEach(matchLink);
    };

    // Cache pristine raw initial page HTML in memory immediately
    if (initialRawMainHtml) {
      const initKey = canonicalPath(window.location.pathname);
      const initCanonical = document.querySelector('link[rel="canonical"]');
      const initDesc = document.querySelector('meta[name="description"]');
      pageCache.set(initKey, {
        pageKey: document.body.getAttribute("data-page") || getRouteKey(initKey) || "home",
        title: document.title,
        description: initDesc ? initDesc.getAttribute("content") : "",
        canonical: initCanonical ? initCanonical.getAttribute("href") : "",
        mainHtml: initialRawMainHtml
      });
    }

    const useCleanUrls = isHostedCleanMode();

    if (useCleanUrls) {
      const cleaned = canonicalPath(window.location.pathname);
      if (cleaned && cleaned !== window.location.pathname && getRouteKey(cleaned)) {
        window.history.replaceState({ spa: true }, "", cleaned + window.location.search + window.location.hash);
      }
    }

    const warmSiblingPages = function () {
      const siblings = useCleanUrls
        ? ["/", "/demo", "/pricelist", "/tim", "/kontak"]
        : ["index.html", "projects.html", "services.html", "about.html", "contact.html"];
      let idx = 0;
      const next = function () {
        if (idx >= siblings.length) return;
        const target = new URL(siblings[idx++], window.location.href);
        if (pageCache.has(canonicalPath(target.pathname))) {
          next();
          return;
        }
        fetchPageData(target).catch(function () {}).finally(function () {
          window.setTimeout(next, 120);
        });
      };
      next();
    };

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(function () {
        window.setTimeout(warmSiblingPages, 350);
      }, { timeout: 1400 });
    } else {
      window.setTimeout(warmSiblingPages, 700);
    }

    const navigateTo = function (targetUrl, options) {
      const opts = options || {};
      const mySeq = ++navSeq;
      const fromKey = document.body.getAttribute("data-page") || getRouteKey(window.location.pathname);
      const toKey = getRouteKey(targetUrl.pathname);
      const fromIdx = getRouteIndex(fromKey);
      const toIdx = getRouteIndex(toKey);
      let dir = "fade";
      if (fromIdx !== -1 && toIdx !== -1 && fromIdx !== toIdx) {
        dir = toIdx > fromIdx ? "forward" : "back";
      }

      if (toKey) syncActiveNav(toKey);

      fetchPageData(targetUrl)
        .then(function (data) {
          if (mySeq !== navSeq) return;
          const mainEl = document.getElementById("main-content");
          if (!mainEl) {
            window.location.href = targetUrl.href;
            return;
          }

          if (heroAutoTimer) {
            window.clearInterval(heroAutoTimer);
            heroAutoTimer = null;
          }

          if (!opts.isPopState) {
            const nextPath = useCleanUrls ? canonicalPath(targetUrl.pathname) : targetUrl.pathname;
            window.history.pushState({ spa: true }, "", nextPath + targetUrl.search + targetUrl.hash);
          }

          document.body.setAttribute("data-page", data.pageKey);
          syncActiveNav(data.pageKey);

          mainEl.classList.remove("spa-enter");
          mainEl.innerHTML = data.mainHtml;

          const header = document.getElementById("site-header");
          if (header) header.classList.remove("is-hidden", "is-scrolled");
          const progressBar = document.getElementById("scroll-progress-bar");
          if (progressBar) progressBar.style.transform = "scaleX(0)";

          if (targetUrl.hash) {
            const hashTarget = document.querySelector(targetUrl.hash);
            if (hashTarget) {
              hashTarget.scrollIntoView({ behavior: "auto" });
            } else {
              window.scrollTo(0, 0);
            }
          } else {
            window.scrollTo(0, 0);
          }

          updateSeoMeta({
            title: data.title,
            description: data.description,
            canonical: data.canonical
          });

          applyTranslations();
          renderDynamicPageSections();
          normalizeTopLevelLinks();
          updateWhatsAppLinks();
          initContactForm();
          enhanceMotionPrimitives();

          const hero = document.querySelector(".hero-editorial, .hero-cinema, .hero-dark");
          if (hero) hero.classList.add("hero-ready");

          if (!prefersReducedMotion) {
            window.requestAnimationFrame(function () {
              mainEl.classList.add("spa-enter");
            });
          }
        })
        .catch(function () {
          if (mySeq === navSeq) {
            window.location.href = targetUrl.href;
          }
        });
    };

    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = e.target.closest("a[href]");
      if (!anchor) return;
      if (anchor.hasAttribute("download") || anchor.getAttribute("target") === "_blank") return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.indexOf("#") === 0 || rawHref.indexOf("mailto:") === 0 || rawHref.indexOf("tel:") === 0 || rawHref.indexOf("javascript:") === 0) return;

      let targetUrl;
      try {
        targetUrl = new URL(rawHref, window.location.href);
      } catch (_) {
        return;
      }

      if (targetUrl.origin !== window.location.origin) return;
      const routeKey = getRouteKey(targetUrl.pathname);
      if (!routeKey) return;

      if (canonicalPath(targetUrl.pathname) === canonicalPath(window.location.pathname) && targetUrl.search === window.location.search) {
        if (!targetUrl.hash) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        }
        return;
      }

      e.preventDefault();
      navigateTo(targetUrl, { isPopState: false });
    });

    window.addEventListener("popstate", function () {
      const targetUrl = new URL(window.location.href);
      if (getRouteKey(targetUrl.pathname)) {
        navigateTo(targetUrl, { isPopState: true });
      }
    });
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    const rawMainEl = document.getElementById("main-content");
    const initialRawMainHtml = rawMainEl ? rawMainEl.innerHTML : "";
    document.documentElement.lang = currentLang;
    renderChrome();
    applyTranslations();
    renderDynamicPageSections();
    normalizeTopLevelLinks();
    updateLangButtons();
    updateWhatsAppLinks();
    initContactForm();
    enhanceMotionPrimitives();
    runPreloaderAndHeroReveal();
    initSpaRouter(initialRawMainHtml);
  });
})();
