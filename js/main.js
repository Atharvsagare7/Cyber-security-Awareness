/* ==========================================================
   CyberSafe India – Application Bootstrap & Core Interactions
   ========================================================== */

(function () {
  "use strict";

  const esc = (str) => window.CyberUtils.escapeHtml(str);

  /* ---------- 1. Render Threat Library with Search & Filter ---------- */
  function initThreats() {
    const grid = document.getElementById("threats-grid");
    const searchInput = document.getElementById("threat-search");
    const filtersWrap = document.getElementById("threat-filters");
    const countEl = document.getElementById("threat-results-count");
    if (!grid) return;

    let activeCategory = "all";
    const threats = (window.CYBERSAFE_DATA && window.CYBERSAFE_DATA.threats) || [];

    function render() {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const filtered = threats.filter((item) => {
        const matchesCat = activeCategory === "all" || item.category === activeCategory;
        if (!matchesCat) return false;
        if (!q) return true;
        const haystack = [item.title, item.summary, item.defense, item.categoryLabel, ...item.signs]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });

      if (countEl) {
        countEl.textContent = `Showing ${filtered.length} of ${threats.length} cyber threats`;
      }

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="empty-state">
            <p>No cyber threats matched "<strong>${esc(q)}</strong>". Try clearing your search or selecting "All Threats".</p>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered
        .map(
          (t) => `
        <article class="threat-card">
          <div class="threat-card-top">
            <div class="threat-icon" aria-hidden="true">${t.icon}</div>
            <span class="severity-badge severity-${esc(t.severity)}">${esc(t.severity)} risk</span>
          </div>
          <h3>${esc(t.title)}</h3>
          <p>${esc(t.summary)}</p>
          <ul class="threat-list">
            ${t.signs.map((s) => `<li>${esc(s)}</li>`).join("")}
          </ul>
          <div class="threat-defense"><strong>How to stay safe:</strong> ${esc(t.defense)}</div>
        </article>
      `
        )
        .join("");
    }

    if (searchInput) {
      searchInput.addEventListener("input", render);
    }

    if (filtersWrap) {
      filtersWrap.querySelectorAll(".chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          filtersWrap.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
          chip.classList.add("active");
          activeCategory = chip.dataset.category || "all";
          render();
        });
      });
    }

    render();
  }

  /* ---------- 2. Render Safety Tips ---------- */
  function initSafetyTips() {
    const grid = document.getElementById("tips-grid");
    if (!grid) return;
    const tips = (window.CYBERSAFE_DATA && window.CYBERSAFE_DATA.safetyTips) || [];

    grid.innerHTML = tips
      .map(
        (group) => `
      <article class="tip-card reveal">
        <div class="tip-icon" aria-hidden="true">${group.icon}</div>
        <h3>${esc(group.title)}</h3>
        <ul class="checklist">
          ${group.tips.map((t) => `<li>${esc(t)}</li>`).join("")}
        </ul>
      </article>
    `
      )
      .join("");
  }

  /* ---------- 3. Render Fraud Awareness Scenarios & Tabs ---------- */
  function initFraudAwareness() {
    const panel = document.getElementById("fraud-panel");
    const tabs = document.querySelectorAll("[data-fraud-tab]");
    if (!panel) return;
    const scenarios = (window.CYBERSAFE_DATA && window.CYBERSAFE_DATA.fraudScenarios) || [];

    function render(filter) {
      const list = filter === "all" ? scenarios : scenarios.filter((s) => s.category === filter);
      panel.innerHTML = list
        .map(
          (s) => `
        <article class="fraud-card">
          <span class="fraud-tag">${esc(s.tag)}</span>
          <h3>${esc(s.title)}</h3>
          <p class="fraud-scenario">${esc(s.scenario)}</p>
          <div class="fraud-box red-flags"><strong>Warning Signs:</strong> ${esc(s.redFlags)}</div>
          <div class="fraud-box safe-action"><strong>Safe Action:</strong> ${esc(s.action)}</div>
        </article>
      `
        )
        .join("");
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        render(btn.dataset.fraudTab || "all");
      });
    });

    render("all");
  }

  /* ---------- 4. Mobile Navigation & Sticky Header ---------- */
  function initNavigation() {
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("nav-menu");
    const header = document.getElementById("site-header");
    const navLinks = document.querySelectorAll(".nav-menu .nav-link");

    if (toggle && menu) {
      toggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", () => {
          menu.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });

      document.addEventListener("click", (e) => {
        if (!menu.contains(e.target) && !toggle.contains(e.target) && menu.classList.contains("open")) {
          menu.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    window.addEventListener(
      "scroll",
      () => {
        if (header) header.classList.toggle("scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    // Scroll spy for active nav link highlighting
    const sections = Array.from(document.querySelectorAll("main > section[id]"));
    if ("IntersectionObserver" in window && sections.length > 0) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0.01 }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  /* ---------- 5. Reveal-on-Scroll Animations ---------- */
  function initRevealAnimations() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => observer.observe(el));
  }

  /* ---------- Boot Application ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initThreats();
    initSafetyTips();
    initFraudAwareness();

    if (window.CyberQuiz) window.CyberQuiz.init();
    if (window.CyberGuardian) window.CyberGuardian.init();
    if (window.LinkShield) window.LinkShield.init();
    if (window.CyberCertificate) window.CyberCertificate.init();

    initRevealAnimations();
  });
})();
