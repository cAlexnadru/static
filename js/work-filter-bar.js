/* ==========================================================================
   Alexandru-Tudor Chiujdea — Portfolio
   Inline Faceted Work Filter Bar (Synchronized with SearchIndex & Palette)
   ========================================================================== */

(function (global) {
  "use strict";

  const data = global.PortfolioSearchData;
  if (!data) return;

  const { WORK_FILTER_TAGS, SEARCH_INDEX } = data;

  // Map projectId -> SearchItem for O(1) lookup against DOM project cards
  const projectItems = SEARCH_INDEX.filter((item) => Boolean(item.projectId));
  const projectById = new Map(projectItems.map((item) => [item.projectId, item]));

  let activeFilter = "All";

  function computeTagCounts() {
    /** @type {Record<string, number>} */
    const counts = {};
    WORK_FILTER_TAGS.forEach((tag) => {
      if (tag === "All") {
        counts[tag] = projectItems.length;
      } else {
        counts[tag] = projectItems.filter(
          (item) => Array.isArray(item.filterTags) && item.filterTags.includes(tag)
        ).length;
      }
    });
    return counts;
  }

  const tagCounts = computeTagCounts();

  function renderFilterBar() {
    const mount = document.getElementById("work-filter-bar-mount");
    if (!mount) return;

    mount.innerHTML = "";

    const nav = document.createElement("div");
    nav.className = "work-filter-bar";
    nav.setAttribute("role", "toolbar");
    nav.setAttribute("aria-label", "Filter projects by focus area");

    WORK_FILTER_TAGS.forEach((tag) => {
      const count = tagCounts[tag] || 0;
      // Hide any pill with 0 matching items
      if (count === 0) return;

      const isSelected = tag === activeFilter;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "work-filter-chip" + (isSelected ? " is-active" : "");
      btn.setAttribute("data-filter-tag", tag);
      btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
      btn.innerHTML = `
        <svg class="chip-check" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"></polyline></svg>
        <span class="wfp-label">${escapeHtml(tag)}</span>
        <span class="wfp-count" aria-label="${count} projects">${count}</span>
      `;
      btn.addEventListener("click", () => {
        setFilter(tag, { announce: true });
      });

      nav.appendChild(btn);
    });

    const status = document.createElement("div");
    status.id = "work-filter-status";
    status.className = "sr-only";
    status.setAttribute("aria-live", "polite");
    status.setAttribute("aria-atomic", "true");

    mount.appendChild(nav);
    mount.appendChild(status);
  }

  function applyFilterToDom(options = {}) {
    const { announce = false } = options;
    const projectsSection = document.getElementById("projects");
    if (!projectsSection) return;

    // Ensure outer Projects section is expanded when user actively filters
    const outerHeader = projectsSection.querySelector(".section-header[aria-expanded]");
    if (outerHeader && outerHeader.getAttribute("aria-expanded") === "false" && activeFilter !== "All") {
      if (typeof global.toggleSection === "function") {
        global.toggleSection(outerHeader);
      }
    }

    // Update chip states
    const chips = document.querySelectorAll(".work-filter-chip");
    chips.forEach((chip) => {
      const tag = chip.getAttribute("data-filter-tag");
      const isSelected = tag === activeFilter;
      chip.classList.toggle("is-active", isSelected);
      chip.setAttribute("aria-pressed", isSelected ? "true" : "false");
    });

    let totalVisible = 0;

    // Filter cards across Concepts, System Design, and Use Cases simultaneously
    const subsectionGroups = projectsSection.querySelectorAll(".subsection-group");
    subsectionGroups.forEach((group) => {
      const links = group.querySelectorAll(".project-link[data-id]");
      let groupVisible = 0;

      links.forEach((link) => {
        const pid = link.getAttribute("data-id");
        const indexedItem = projectById.get(pid);
        let matches = true;

        if (activeFilter !== "All") {
          matches = Boolean(
            indexedItem &&
              Array.isArray(indexedItem.filterTags) &&
              indexedItem.filterTags.includes(activeFilter)
          );
        }

        link.hidden = !matches;
        if (matches) {
          groupVisible += 1;
          totalVisible += 1;
        }
      });

      // Hide subsection group cleanly if 0 cards match so no orphaned subheadings remain
      group.hidden = groupVisible === 0;

      // If visible and filtered, ensure subsection accordion is expanded so results show
      if (groupVisible > 0 && activeFilter !== "All") {
        const subBtn = group.querySelector(".subsection-header[aria-expanded]");
        if (subBtn && subBtn.getAttribute("aria-expanded") === "false") {
          if (typeof global.toggleSection === "function") {
            global.toggleSection(subBtn);
          }
        }
      }
    });

    if (announce) {
      const statusEl = document.getElementById("work-filter-status");
      if (statusEl) {
        statusEl.textContent =
          activeFilter === "All"
            ? `Showing all ${totalVisible} projects.`
            : `Showing ${totalVisible} project${totalVisible === 1 ? "" : "s"} in ${activeFilter}.`;
      }
    }
  }

  function setFilter(tag, options = {}) {
    if (!WORK_FILTER_TAGS.includes(tag)) {
      tag = "All";
    }
    activeFilter = tag;
    applyFilterToDom(options);

    if (options.scrollToGrid) {
      if (global.PortfolioRouter && typeof global.PortfolioRouter.ensureHomeView === "function") {
        global.PortfolioRouter.ensureHomeView();
      }
      const mount = document.getElementById("work-filter-bar-mount") || document.getElementById("projects");
      if (mount) {
        const reduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
        mount.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      }
      if (options.focusActivePill) {
        const activeChip = document.querySelector(`.work-filter-chip[data-filter-tag="${CSS.escape(activeFilter)}"]`);
        if (activeChip) {
          activeChip.focus({ preventScroll: true });
        }
      }
    }
  }

  function getFilter() {
    return activeFilter;
  }

  function getTagCounts() {
    return { ...tagCounts };
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function init() {
    renderFilterBar();
    applyFilterToDom({ announce: false });
  }

  global.WorkFilterBar = {
    init,
    setFilter,
    getFilter,
    getTagCounts,
  };
})(window);
