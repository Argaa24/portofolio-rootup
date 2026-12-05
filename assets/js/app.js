/**
 * CLEOPATRA Digital Studio - Interactive Controller (PRD v1.0)
 * Handles: Bilingual ID/EN switching, Sticky Nav + Accessible Mobile Drawer,
 * Dynamic Section Rendering, Project Filtering, Case Study Detail,
 * WhatsApp Pre-filled Links, and Validated Inquiry Form.
 */

(function () {
  "use strict";

  const DATA = window.CLEOPATRA_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "cleopatra_lang";
  let currentLang = getInitialLang();
  let currentFilter = "all";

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

  function applyTranslations() {
    const pageKey = document.body.getAttribute("data-page") || "home";
    const metaTitle = t("meta." + pageKey + "Title");
    const metaDesc = t("meta." + pageKey + "Desc");
    if (metaTitle) document.title = metaTitle;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl && metaDesc) descEl.setAttribute("content", metaDesc);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (typeof val === "string" && val.length > 0) {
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
  }

  /* ========================================================================
     Shared Header & Footer Injection (guarantees zero broken nav links)
     ======================================================================== */
  function renderChrome() {
    const pageKey = document.body.getAttribute("data-page") || "home";
    const headerMount = document.getElementById("site-header-mount");
    const footerMount = document.getElementById("site-footer-mount");

    const navItems = [
      { key: "home", href: "index.html" },
      { key: "about", href: "about.html" },
      { key: "services", href: "services.html" },
      { key: "projects", href: "projects.html" },
      { key: "contact", href: "contact.html" }
    ];

    const monogramSvg =
      '<svg class="brand-monogram" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
      '<rect width="64" height="64" rx="10" fill="#142C4C"/>' +
      '<path d="M44 21.5L36.5 14H24L16 22V42L24 50H36.5L44 42.5" stroke="#F7F5EF" stroke-width="4.5" stroke-linecap="square" stroke-linejoin="miter"/>' +
      '<path d="M46 32H34" stroke="#D4B477" stroke-width="3.5" stroke-linecap="square"/>' +
      '<rect x="46" y="30" width="4" height="4" fill="#D4B477"/>' +
      "</svg>";

    if (headerMount) {
      const desktopLinks = navItems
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

      const mobileLinks = navItems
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
            '"></span><span aria-hidden="true">0' +
            (navItems.indexOf(item) + 1) +
            "</span></a></li>"
          );
        })
        .join("");

      headerMount.innerHTML =
        '<a class="skip-link" href="#main-content" data-i18n="nav.skip"></a>' +
        '<header class="site-header" id="site-header">' +
        '  <div class="wrap nav-inner">' +
        '    <a class="brand-mark" href="index.html" aria-label="CLEOPATRA Digital Studio Home">' +
        monogramSvg +
        '      <span class="brand-text">' +
        '        <span class="brand-name">' +
        escapeHtml(DATA.config.brandName) +
        "</span>" +
        '        <span class="brand-sub">' +
        escapeHtml(DATA.config.descriptor) +
        "</span>" +
        "      </span>" +
        "    </a>" +
        '    <nav aria-label="Primary">' +
        '      <ul class="nav-links">' +
        desktopLinks +
        "      </ul>" +
        "    </nav>" +
        '    <div class="nav-actions">' +
        '      <div class="lang-switch" role="group" aria-label="Language Switcher">' +
        '        <button type="button" class="lang-btn" data-lang-btn="id" aria-pressed="true">ID</button>' +
        '        <button type="button" class="lang-btn" data-lang-btn="en" aria-pressed="false">EN</button>' +
        "      </div>" +
        '      <a class="btn btn-primary nav-cta" href="contact.html" data-i18n="nav.cta"></a>' +
        '      <button type="button" class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="mobile-drawer" data-i18n-aria="nav.menuOpen">' +
        '        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
        '          <path d="M3 5H17M3 10H17M3 15H17" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"/>' +
        "        </svg>" +
        "      </button>" +
        "    </div>" +
        "  </div>" +
        "</header>" +
        '<div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">' +
        '  <nav aria-label="Mobile Navigation">' +
        '    <ul class="mobile-nav-list">' +
        mobileLinks +
        "    </ul>" +
        "  </nav>" +
        '  <div class="mobile-drawer-footer">' +
        '    <a class="btn btn-primary" href="contact.html" data-i18n="nav.cta"></a>' +
        '    <a class="btn btn-secondary" href="#" target="_blank" rel="noopener noreferrer" data-wa-link data-i18n="ctaBand.whatsappBtn"></a>' +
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
          return (
            '<li><a href="' +
            escapeHtml(s.href) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(s.label) +
            "</a></li>"
          );
        })
        .join("");

      footerMount.innerHTML =
        '<footer class="site-footer">' +
        '  <div class="wrap">' +
        '    <div class="footer-grid">' +
        "      <div>" +
        '        <div class="footer-brand-name">' +
        escapeHtml(DATA.config.brandName) +
        " " +
        escapeHtml(DATA.config.descriptor) +
        "</div>" +
        '        <p class="footer-tagline">' +
        escapeHtml(DATA.config.tagline) +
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
        '          <li><a href="mailto:' +
        escapeHtml(DATA.config.email) +
        '">' +
        escapeHtml(DATA.config.email) +
        "</a></li>" +
        '          <li><a href="#" target="_blank" rel="noopener noreferrer" data-wa-link data-i18n="ctaBand.whatsappBtn"></a></li>' +
        socialLinks +
        "        </ul>" +
        "      </div>" +
        "    </div>" +
        '    <div class="footer-bottom">' +
        "      <span>&copy; " +
        new Date().getFullYear() +
        " " +
        escapeHtml(DATA.config.brandName) +
        " " +
        escapeHtml(DATA.config.descriptor) +
        '. <span data-i18n="footer.rights"></span></span>' +
        '      <span data-i18n="footer.builtNote"></span>' +
        "    </div>" +
        "  </div>" +
        "</footer>";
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
    if (header) {
      const onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const toggleBtn = document.getElementById("nav-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (toggleBtn && drawer) {
      const setDrawer = function (open) {
        drawer.classList.toggle("is-open", open);
        drawer.setAttribute("aria-hidden", open ? "false" : "true");
        toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
        toggleBtn.setAttribute("aria-label", open ? t("nav.menuClose") : t("nav.menuOpen"));
        document.body.style.overflow = open ? "hidden" : "";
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
     Card & Section Builders
     ======================================================================== */
  function getCategoryLabel(catId) {
    const found = DATA.categories.find(function (c) {
      return c.id === catId;
    });
    return found ? found.label[currentLang] : catId;
  }

  function renderProjectCard(project, allowFeatured) {
    const statusInfo = DATA.statusTypes[project.status] || DATA.statusTypes.concept;
    const isFeatured = allowFeatured && project.featured;
    const techHtml = project.techStack
      .slice(0, 4)
      .map(function (tech) {
        return '<span class="tech-tag">' + escapeHtml(tech) + "</span>";
      })
      .join("");

    return (
      '<article class="project-card' +
      (isFeatured ? " is-featured" : "") +
      '">' +
      '  <a class="project-media" href="project-detail.html?slug=' +
      encodeURIComponent(project.slug) +
      '">' +
      '    <img src="' +
      escapeHtml(project.image) +
      '" alt="' +
      escapeHtml(project.imageAlt[currentLang]) +
      '" loading="lazy" width="960" height="600">' +
      "  </a>" +
      '  <div class="project-body">' +
      "    <div>" +
      '      <div class="project-meta">' +
      '        <span class="project-category">' +
      escapeHtml(getCategoryLabel(project.category)) +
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
      escapeHtml(project.name) +
      "</a></h3>" +
      '      <p class="project-summary">' +
      escapeHtml(project.summary[currentLang]) +
      "</p>" +
      '      <div class="project-tech">' +
      techHtml +
      "</div>" +
      "    </div>" +
      '    <div class="project-footer">' +
      '      <span class="project-role">' +
      escapeHtml(project.clientType[currentLang]) +
      "</span>" +
      '      <a class="text-link" href="project-detail.html?slug=' +
      encodeURIComponent(project.slug) +
      '">' +
      escapeHtml(t("projectsSection.readCase")) +
      "</a>" +
      "    </div>" +
      "  </div>" +
      "</article>"
    );
  }

  function renderTeamCards(container) {
    if (!container) return;
    container.innerHTML = DATA.team
      .map(function (member) {
        const skillsHtml = member.skills
          .map(function (s) {
            return '<span class="tech-tag">' + escapeHtml(s) + "</span>";
          })
          .join("");
        return (
          '<article class="team-card">' +
          '  <div class="team-head">' +
          '    <div class="team-avatar" aria-hidden="true">' +
          escapeHtml(member.initials) +
          "</div>" +
          "    <div>" +
          '      <h3 class="team-name">' +
          escapeHtml(member.name) +
          "</h3>" +
          '      <p class="team-role">' +
          escapeHtml(member.role[currentLang]) +
          "</p>" +
          "    </div>" +
          "  </div>" +
          '  <p class="team-bio">' +
          escapeHtml(member.bio[currentLang]) +
          "</p>" +
          '  <div class="team-skills">' +
          skillsHtml +
          "</div>" +
          "</article>"
        );
      })
      .join("");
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

    initRevealObserver();
  }

  function renderHomeSections() {
    // About Pillars
    const pillarsEl = document.getElementById("home-about-pillars");
    if (pillarsEl) {
      const pillars = t("aboutPreview.pillars") || [];
      pillarsEl.innerHTML = pillars
        .map(function (p) {
          return (
            '<div class="pillar-item">' +
            '  <span class="pillar-num">' +
            escapeHtml(p.num) +
            "</span>" +
            "  <div>" +
            "    <h3>" +
            escapeHtml(p.title) +
            "</h3>" +
            "    <p>" +
            escapeHtml(p.desc) +
            "</p>" +
            "  </div>" +
            "</div>"
          );
        })
        .join("");
    }

    // Services Rows
    const servicesEl = document.getElementById("home-services-list");
    if (servicesEl) {
      const benefitLabel = t("servicesSection.benefitLabel");
      servicesEl.innerHTML = DATA.services
        .map(function (srv) {
          return (
            '<article class="service-row">' +
            '  <div class="service-index">' +
            escapeHtml(srv.num) +
            "</div>" +
            "  <div>" +
            "    <h3>" +
            escapeHtml(srv.title[currentLang]) +
            "</h3>" +
            '    <p class="service-tag">' +
            escapeHtml(srv.tag[currentLang]) +
            "</p>" +
            "  </div>" +
            '  <p class="service-desc">' +
            escapeHtml(srv.desc[currentLang]) +
            "</p>" +
            '  <div class="service-benefit"><strong>' +
            escapeHtml(benefitLabel) +
            "</strong>" +
            escapeHtml(srv.benefit[currentLang]) +
            "</div>" +
            "</article>"
          );
        })
        .join("");
    }

    // Selected Projects
    const projectsEl = document.getElementById("home-projects-grid");
    if (projectsEl) {
      projectsEl.innerHTML = DATA.projects
        .map(function (p) {
          return renderProjectCard(p, true);
        })
        .join("");
    }

    // Why Choose Us
    const whyEl = document.getElementById("home-why-grid");
    if (whyEl) {
      const items = t("whySection.items") || [];
      whyEl.innerHTML = items
        .map(function (item) {
          return (
            '<article class="why-card">' +
            '  <div class="why-num">' +
            escapeHtml(item.num) +
            "</div>" +
            "  <h3>" +
            escapeHtml(item.title) +
            "</h3>" +
            "  <p>" +
            escapeHtml(item.desc) +
            "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    // Workflow Steps
    const wfEl = document.getElementById("home-workflow-track");
    if (wfEl) {
      const steps = t("workflowSection.steps") || [];
      wfEl.innerHTML = steps
        .map(function (st) {
          return (
            '<article class="workflow-step">' +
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
  }

  function renderAboutPage() {
    const valuesEl = document.getElementById("about-values-grid");
    if (valuesEl) {
      const values = t("aboutPage.values") || [];
      valuesEl.innerHTML = values
        .map(function (v) {
          return (
            '<article class="pillar-item">' +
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

  function renderServicesPage() {
    const grid = document.getElementById("services-detail-grid");
    if (!grid) return;

    const delivLabel = t("servicesPage.deliverablesLabel");
    const targetLabel = t("servicesPage.targetLabel");
    const consultLabel = t("servicesPage.consultCta");

    grid.innerHTML = DATA.services
      .map(function (srv) {
        const listHtml = srv.deliverables[currentLang]
          .map(function (d) {
            return "<li>" + escapeHtml(d) + "</li>";
          })
          .join("");
        return (
          '<article class="service-detail-card" id="' +
          escapeHtml(srv.id) +
          '">' +
          '  <span class="meta-label">' +
          escapeHtml(srv.num) +
          " / " +
          escapeHtml(srv.tag[currentLang]) +
          "</span>" +
          "  <h2>" +
          escapeHtml(srv.title[currentLang]) +
          "</h2>" +
          '  <p class="muted-text">' +
          escapeHtml(srv.desc[currentLang]) +
          "</p>" +
          '  <div class="service-benefit"><strong>' +
          escapeHtml(t("servicesSection.benefitLabel")) +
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

  function renderProjectsPage() {
    const filterEl = document.getElementById("projects-filter-tabs");
    const legendEl = document.getElementById("projects-status-legend");
    const gridEl = document.getElementById("projects-listing-grid");

    if (filterEl) {
      const buttons = [
        '<button type="button" class="filter-btn" data-filter="all" aria-pressed="' +
          (currentFilter === "all" ? "true" : "false") +
          '">' +
          escapeHtml(t("projectsPage.filterAll")) +
          "</button>"
      ];
      DATA.categories.forEach(function (cat) {
        buttons.push(
          '<button type="button" class="filter-btn" data-filter="' +
            escapeHtml(cat.id) +
            '" aria-pressed="' +
            (currentFilter === cat.id ? "true" : "false") +
            '">' +
            escapeHtml(cat.label[currentLang]) +
            "</button>"
        );
      });
      filterEl.innerHTML = buttons.join("");

      filterEl.querySelectorAll("[data-filter]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          currentFilter = btn.getAttribute("data-filter");
          renderProjectsPage();
        });
      });
    }

    if (legendEl) {
      const keys = ["client", "concept", "self", "student"];
      legendEl.innerHTML =
        '<strong>' +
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
              "</span>"
            );
          })
          .join("");
    }

    if (gridEl) {
      const filtered =
        currentFilter === "all"
          ? DATA.projects
          : DATA.projects.filter(function (p) {
              return p.category === currentFilter || p.filterKeys.indexOf(currentFilter) !== -1;
            });

      if (filtered.length === 0) {
        gridEl.innerHTML =
          '<div class="empty-state" style="grid-column:1/-1;">' +
          "  <h3>" +
          escapeHtml(t("projectsPage.emptyTitle")) +
          "</h3>" +
          '  <p class="muted-text" style="margin-top:0.5rem;">' +
          escapeHtml(t("projectsPage.emptyDesc")) +
          "</p>" +
          "</div>";
      } else {
        gridEl.innerHTML = filtered
          .map(function (p) {
            return renderProjectCard(p, currentFilter === "all");
          })
          .join("");
      }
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
    const statusInfo = DATA.statusTypes[project.status] || DATA.statusTypes.concept;
    const cs = project.caseStudy;
    const secLabels = t("detailPage.sections");

    document.title = project.name + " | " + DATA.config.brandName + " " + DATA.config.descriptor;

    const headMount = document.getElementById("case-header-mount");
    if (headMount) {
      headMount.innerHTML =
        '<nav class="breadcrumb" aria-label="Breadcrumb">' +
        '  <a href="projects.html">' +
        escapeHtml(t("detailPage.backToProjects")) +
        "</a>" +
        '  <span aria-hidden="true">/</span>' +
        "  <span>" +
        escapeHtml(project.name) +
        "</span>" +
        "</nav>" +
        '<div class="project-meta">' +
        '  <span class="project-category">' +
        escapeHtml(getCategoryLabel(project.category)) +
        "</span>" +
        '  <span class="status-badge ' +
        escapeHtml(statusInfo.className) +
        '">' +
        escapeHtml(statusInfo.label[currentLang]) +
        "</span>" +
        "</div>" +
        "<h1>" +
        escapeHtml(project.name) +
        "</h1>" +
        '<p class="lead-text">' +
        escapeHtml(project.summary[currentLang]) +
        "</p>" +
        '<dl class="case-meta-strip">' +
        '  <div class="case-meta-item"><dt>' +
        escapeHtml(t("detailPage.metaCategory")) +
        "</dt><dd>" +
        escapeHtml(getCategoryLabel(project.category)) +
        "</dd></div>" +
        '  <div class="case-meta-item"><dt>' +
        escapeHtml(t("detailPage.metaStatus")) +
        "</dt><dd>" +
        escapeHtml(statusInfo.label[currentLang]) +
        "</dd></div>" +
        '  <div class="case-meta-item"><dt>' +
        escapeHtml(t("detailPage.metaRole")) +
        "</dt><dd>" +
        escapeHtml(project.teamRole[currentLang]) +
        "</dd></div>" +
        '  <div class="case-meta-item"><dt>' +
        escapeHtml(t("detailPage.metaYear")) +
        "</dt><dd>" +
        escapeHtml(project.year) +
        "</dd></div>" +
        "</dl>" +
        '<div class="case-hero-visual">' +
        '  <img src="' +
        escapeHtml(project.image) +
        '" alt="' +
        escapeHtml(project.imageAlt[currentLang]) +
        '" width="1200" height="675">' +
        "</div>";
    }

    const tocMount = document.getElementById("case-toc-list");
    if (tocMount) {
      const ids = [
        "overview",
        "background",
        "challenges",
        "objectives",
        "solutions",
        "design",
        "development",
        "features",
        "result",
        "demo"
      ];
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
        '<section class="case-block" id="sec-objectives">' +
        "  <h2>" + escapeHtml(secLabels.objectives) + "</h2>" +
        renderBullets(cs.objectives[currentLang]) +
        "</section>" +
        '<section class="case-block" id="sec-solutions">' +
        "  <h2>" + escapeHtml(secLabels.solutions) + "</h2>" +
        "  <p>" + escapeHtml(cs.solutions[currentLang]) + "</p>" +
        "</section>" +
        '<section class="case-block" id="sec-design">' +
        "  <h2>" + escapeHtml(secLabels.design) + "</h2>" +
        "  <p>" + escapeHtml(cs.designProcess[currentLang]) + "</p>" +
        "</section>" +
        '<section class="case-block" id="sec-development">' +
        "  <h2>" + escapeHtml(secLabels.development) + "</h2>" +
        "  <p>" + escapeHtml(cs.developmentProcess[currentLang]) + "</p>" +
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
        escapeHtml(nextProject.name) +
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
     Contact Page Select Options & Validated Form Handler (PRD 5.3)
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
      locationDisplay.textContent = DATA.config.location;
    }

    if (serviceSelect) {
      const prevVal = serviceSelect.value || new URLSearchParams(window.location.search).get("service") || "";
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
    const form = document.getElementById("cleopatra-contact-form");
    if (!form) return;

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

      if (fields.description.value.trim().length < 20) {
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
        "Halo CLEOPATRA Digital Studio,\n" +
        "Nama: " + payload.fullName + "\n" +
        "Bisnis: " + payload.businessName + "\n" +
        "Email: " + payload.email + "\n" +
        "Layanan: " + payload.service + "\n" +
        "Estimasi Anggaran: " + payload.budget + "\n" +
        "Deskripsi: " + payload.description;

      submitBtn.disabled = true;
      submitBtn.textContent = t("contactPage.labels.submitting");

      const completeSuccess = function () {
        submitBtn.disabled = false;
        submitBtn.textContent = t("contactPage.labels.submit");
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
            submitBtn.textContent = t("contactPage.labels.submit");
            if (errorBox) errorBox.hidden = false;
          });
      } else {
        // Static MVP mode: brief confirmation state + structured WhatsApp handoff
        window.setTimeout(completeSuccess, 350);
      }
    });
  }

  /* ========================================================================
     Subtle Scroll Reveal (FR-10, respects reduced-motion)
     ======================================================================== */
  function initRevealObserver() {
    const nodes = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!nodes.length) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      nodes.forEach(function (n) {
        n.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    nodes.forEach(function (n) {
      observer.observe(n);
    });
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.lang = currentLang;
    renderChrome();
    applyTranslations();
    renderDynamicPageSections();
    updateLangButtons();
    updateWhatsAppLinks();
    initContactForm();
  });
})();
