/* ==========================================================================
   Alexandru-Tudor Chiujdea — Portfolio
   Client-Side Command Palette Search Modal (Fuse.js + WCAG 2.2 Combobox)
   ========================================================================== */

(function (global) {
  "use strict";

  const data = global.PortfolioSearchData;
  if (!data || typeof global.Fuse !== "function") return;

  const { WORK_FILTER_TAGS, FUSE_OPTIONS, SEARCH_INDEX } = data;
  const EMAIL_ADDRESS = "alextudorchiujdea@gmail.com";
  const DEBOUNCE_MS = 120;

  const GROUP_ORDER = [
    { type: "case-study", label: "Case Studies" },
    { type: "sandbox", label: "Sandboxes & Visuals" },
    { type: "experience", label: "Experience" },
    { type: "action", label: "Quick Actions" },
  ];

  const TYPE_BADGE_LABELS = {
    "case-study": "Case Study",
    sandbox: "Sandbox",
    experience: "Experience",
    action: "Action",
  };

  const fuse = new global.Fuse(SEARCH_INDEX, FUSE_OPTIONS);
  const relaxedFuse = new global.Fuse(SEARCH_INDEX, {
    ...FUSE_OPTIONS,
    threshold: 0.42,
  });

  // DOM References
  const overlay = document.getElementById("search-palette");
  const backdrop = document.getElementById("search-palette-backdrop");
  const dialog = document.getElementById("search-palette-dialog");
  const input = document.getElementById("sp-input");
  const clearBtn = document.getElementById("sp-clear-btn");
  const closeBtn = document.getElementById("sp-close-btn");
  const listbox = document.getElementById("sp-listbox");
  const liveStatus = document.getElementById("sp-live-status");

  if (!overlay || !dialog || !input || !listbox) return;

  let isOpen = false;
  let lastTriggerEl = null;
  let debounceTimer = null;
  let activeOptionIndex = -1;
  /** @type {Array<{ domId: string, item: any }>} */
  let currentOptions = [];
  let copiedFeedbackTimer = null;
  let copiedActive = false;

  /* ---- HTML & Highlight Helpers ---- */
  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function mergeRanges(indices) {
    if (!Array.isArray(indices) || indices.length === 0) return [];
    const sorted = indices
      .filter((pair) => Array.isArray(pair) && pair[1] >= pair[0])
      .map((pair) => [pair[0], pair[1]])
      .sort((a, b) => a[0] - b[0]);

    if (sorted.length === 0) return [];
    const merged = [sorted[0]];
    for (let i = 1; i < sorted.length; i++) {
      const prev = merged[merged.length - 1];
      const curr = sorted[i];
      if (curr[0] <= prev[1] + 1) {
        prev[1] = Math.max(prev[1], curr[1]);
      } else {
        merged.push(curr);
      }
    }
    return merged;
  }

  function highlightTitle(title, matches) {
    const rawQuery = input ? String(input.value || "").trim() : "";
    const lowerTitle = title.toLowerCase();
    const tokens = rawQuery
      .toLowerCase()
      .split(/\s+/)
      .filter((tok) => tok.length >= 2);

    // Prefer exact case-insensitive token ranges to avoid stray Bitap sub-matches
    const directIndices = [];
    tokens.forEach((tok) => {
      let from = 0;
      while (from < lowerTitle.length) {
        const idx = lowerTitle.indexOf(tok, from);
        if (idx === -1) break;
        directIndices.push([idx, idx + tok.length - 1]);
        from = idx + tok.length;
      }
    });

    let ranges = mergeRanges(directIndices);

    // Fallback to Fuse fuzzy indices for typo-tolerant matches when no exact token hit exists
    if (ranges.length === 0 && matches && matches.length > 0) {
      const titleMatch = matches.find((m) => m.key === "title");
      if (titleMatch && Array.isArray(titleMatch.indices)) {
        const minLen = tokens.length > 0 ? Math.min(3, tokens[0].length) : 2;
        const meaningful = titleMatch.indices.filter(([s, e]) => e - s + 1 >= minLen);
        ranges = mergeRanges(meaningful);
      }
    }

    if (ranges.length === 0) return escapeHtml(title);

    let result = "";
    let cursor = 0;
    for (const [start, end] of ranges) {
      if (start > cursor) {
        result += escapeHtml(title.slice(cursor, start));
      }
      result += `<mark class="sp-mark">${escapeHtml(title.slice(start, end + 1))}</mark>`;
      cursor = end + 1;
    }
    if (cursor < title.length) {
      result += escapeHtml(title.slice(cursor));
    }
    return result;
  }

  function getFallbackIconSvg(item) {
    if (item.type === "experience") {
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`;
    }
    if (item.url === "action:copy-email") {
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
    }
    if (item.id === "action-resume") {
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`;
    }
    if (item.url && item.url.startsWith("mailto:")) {
      return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
    }
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`;
  }

  /* ---- Render Quick Filter Chips ---- */
  function createFilterChipsSection(headingText) {
    const counts =
      global.WorkFilterBar && typeof global.WorkFilterBar.getTagCounts === "function"
        ? global.WorkFilterBar.getTagCounts()
        : {};
    const currentGridFilter =
      global.WorkFilterBar && typeof global.WorkFilterBar.getFilter === "function"
        ? global.WorkFilterBar.getFilter()
        : "All";

    const section = document.createElement("div");
    section.className = "sp-section sp-chips-section";

    const heading = document.createElement("div");
    heading.className = "sp-group-heading";
    heading.textContent = headingText;
    section.appendChild(heading);

    const row = document.createElement("div");
    row.className = "sp-chips-row";

    WORK_FILTER_TAGS.filter((tag) => tag !== "All").forEach((tag) => {
      const count = counts[tag];
      if (count === 0) return;

      const isSelected = currentGridFilter === tag;
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "sp-filter-chip" + (isSelected ? " is-active" : "");
      chip.setAttribute("aria-pressed", isSelected ? "true" : "false");
      chip.innerHTML = `
        <svg class="chip-check" aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5 8.5 6.5 11.5 12.5 4.5"></polyline></svg>
        <span>${escapeHtml(tag)}</span>
        ${typeof count === "number" ? `<span class="sp-chip-count">${count}</span>` : ""}
      `;
      chip.addEventListener("click", () => {
        closePalette({ restoreFocus: false });
        if (global.WorkFilterBar && typeof global.WorkFilterBar.setFilter === "function") {
          global.WorkFilterBar.setFilter(tag, {
            announce: true,
            scrollToGrid: true,
            focusActivePill: true,
          });
        }
      });
      row.appendChild(chip);
    });

    section.appendChild(row);
    return section;
  }

  /* ---- Render Result Row (`role="option"`) ---- */
  function createOptionElement(item, matches, optionIdx, scopePrefix) {
    const domId = `sp-opt-${scopePrefix}-${item.id}`;
    currentOptions.push({ domId, item });

    const row = document.createElement("div");
    row.id = domId;
    row.className = "sp-option";
    row.setAttribute("role", "option");
    row.setAttribute("aria-selected", "false");
    row.setAttribute("data-option-index", String(optionIdx));

    // Up to 2 domain / method tags
    const combinedTags = [...(item.domain || []), ...(item.methods || [])].slice(0, 2);
    const badgeLabel = TYPE_BADGE_LABELS[item.type] || "Item";
    const isCopyRow = item.url === "action:copy-email";
    const showCopied = isCopyRow && copiedActive;

    const mediaHtml = item.thumbnail
      ? `<img class="sp-thumb" src="${escapeHtml(item.thumbnail)}" alt="" width="48" height="48" loading="lazy">`
      : `<div class="sp-icon-tile" aria-hidden="true">${getFallbackIconSvg(item)}</div>`;

    const tagsHtml = combinedTags
      .map((t) => `<span class="sp-tag">${escapeHtml(t)}</span>`)
      .join("");

    const periodHtml = item.period
      ? `<span class="sp-period">${escapeHtml(item.period)}</span>`
      : "";

    const statusPillHtml = showCopied
      ? `<span class="sp-copied-badge" role="status">✓ Copied</span>`
      : `<span class="sp-type-badge sp-type-${escapeHtml(item.type)}">${escapeHtml(badgeLabel)}</span>`;

    row.innerHTML = `
      <div class="sp-option-media">${mediaHtml}</div>
      <div class="sp-option-content">
        <div class="sp-option-top">
          <span class="sp-option-title">${highlightTitle(item.title, matches)}</span>
          <div class="sp-option-badges">
            ${periodHtml}
            ${statusPillHtml}
          </div>
        </div>
        ${tagsHtml ? `<div class="sp-option-tags">${tagsHtml}</div>` : ""}
        <p class="sp-option-summary">${escapeHtml(item.summary)}</p>
      </div>
    `;

    row.addEventListener("mouseenter", () => {
      setActiveOption(optionIdx, { scrollIntoView: false });
    });

    row.addEventListener("click", (e) => {
      e.preventDefault();
      setActiveOption(optionIdx, { scrollIntoView: false });
      activateItem(item);
    });

    return row;
  }

  function appendOptionGroup(container, headingText, entries, scopePrefix) {
    if (!entries || entries.length === 0) return;

    const group = document.createElement("div");
    group.className = "sp-section";
    const headingId = `sp-group-${scopePrefix}-${headingText.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

    const heading = document.createElement("div");
    heading.id = headingId;
    heading.className = "sp-group-heading";
    heading.textContent = headingText;
    group.appendChild(heading);

    const list = document.createElement("div");
    list.className = "sp-group-list";
    list.setAttribute("role", "group");
    list.setAttribute("aria-labelledby", headingId);

    entries.forEach((entry) => {
      const idx = currentOptions.length;
      const el = createOptionElement(entry.item, entry.matches, idx, scopePrefix);
      list.appendChild(el);
    });

    group.appendChild(list);
    container.appendChild(group);
  }

  /* ---- Relaxed Multi-Word Partial Fallback ---- */
  function getRelaxedMultiWordMatches(rawQuery) {
    const tokens = rawQuery
      .trim()
      .split(/\s+/)
      .filter((tok) => tok.length >= 2);
    if (tokens.length < 2) return [];

    /** @type {Map<string, { item: any, score: number, matches: any[] }>} */
    const seen = new Map();

    tokens.forEach((token) => {
      const hits = relaxedFuse.search(token);
      hits.forEach((hit) => {
        const prev = seen.get(hit.item.id);
        const hitScore = typeof hit.score === "number" ? hit.score : 0.5;
        if (!prev) {
          seen.set(hit.item.id, {
            item: hit.item,
            score: hitScore,
            matches: hit.matches ? [...hit.matches] : [],
          });
        } else {
          prev.score = Math.min(prev.score, hitScore);
          if (hit.matches) {
            prev.matches.push(...hit.matches);
          }
        }
      });
    });

    return Array.from(seen.values())
      .sort((a, b) => a.score - b.score)
      .slice(0, 5);
  }

  /* ---- Master Render Function ---- */
  function renderResults(rawQuery, options = {}) {
    const { announce = true, preserveActiveId = null } = options;
    const query = String(rawQuery || "").trim();

    clearBtn.hidden = query.length === 0;
    listbox.innerHTML = "";
    currentOptions = [];
    activeOptionIndex = -1;

    const featuredProjects = SEARCH_INDEX.filter(
      (item) =>
        item.featured && (item.type === "case-study" || item.type === "sandbox")
    ).map((item) => ({ item, matches: null }));

    const featuredActions = SEARCH_INDEX.filter(
      (item) => item.featured && item.type === "action"
    ).map((item) => ({ item, matches: null }));

    // 1. EMPTY QUERY STATE
    if (query.length === 0) {
      listbox.appendChild(createFilterChipsSection("Filter Work by Focus"));
      appendOptionGroup(listbox, "Featured Projects", featuredProjects, "empty-feat");
      appendOptionGroup(listbox, "Quick Actions", featuredActions, "empty-act");

      restoreOrInitActiveOption(preserveActiveId);
      if (announce) {
        announceStatus(
          `Showing ${featuredProjects.length} featured projects and ${featuredActions.length} quick actions.`
        );
      }
      return;
    }

    // 2. ACTIVE QUERY STATE
    const results = query.length >= 2 ? fuse.search(query) : runSingleCharMatch(query);

    if (results.length > 0) {
      GROUP_ORDER.forEach(({ type, label }) => {
        const groupEntries = results
          .filter((r) => r.item.type === type)
          .map((r) => ({ item: r.item, matches: r.matches || null }));
        appendOptionGroup(listbox, label, groupEntries, `hit-${type}`);
      });

      restoreOrInitActiveOption(preserveActiveId);
      if (announce) {
        announceStatus(
          `${results.length} result${results.length === 1 ? "" : "s"} for "${query}".`
        );
      }
      return;
    }

    // 3. ZERO-RESULTS RECOVERY STATE
    const emptyBox = document.createElement("div");
    emptyBox.className = "sp-zero-banner";
    emptyBox.innerHTML = `
      <p class="sp-zero-title">No exact matches for &ldquo;${escapeHtml(query)}&rdquo;</p>
      <p class="sp-zero-sub">Try a domain filter below or jump directly to a featured case study.</p>
    `;
    listbox.appendChild(emptyBox);

    const partialMatches = getRelaxedMultiWordMatches(query);
    if (partialMatches.length > 0) {
      appendOptionGroup(listbox, "Partial matches", partialMatches, "partial");
    }

    listbox.appendChild(createFilterChipsSection("Explore by Focus"));
    appendOptionGroup(listbox, "Featured Projects", featuredProjects, "zero-feat");

    restoreOrInitActiveOption(preserveActiveId);
    if (announce) {
      if (partialMatches.length > 0) {
        announceStatus(
          `No exact matches for "${query}". Showing ${partialMatches.length} partial match${
            partialMatches.length === 1 ? "" : "es"
          } and featured projects.`
        );
      } else {
        announceStatus(
          `No exact matches for "${query}". Showing domain filters and featured projects.`
        );
      }
    }
  }

  function runSingleCharMatch(charQuery) {
    const q = charQuery.toLowerCase();
    return SEARCH_INDEX.filter((item) => item.title.toLowerCase().includes(q)).map(
      (item) => {
        const idx = item.title.toLowerCase().indexOf(q);
        return {
          item,
          matches:
            idx !== -1 ? [{ key: "title", indices: [[idx, idx + q.length - 1]] }] : [],
        };
      }
    );
  }

  function restoreOrInitActiveOption(preserveActiveId) {
    if (currentOptions.length === 0) {
      input.setAttribute("aria-activedescendant", "");
      return;
    }
    let targetIdx = 0;
    if (preserveActiveId) {
      const found = currentOptions.findIndex((o) => o.item.id === preserveActiveId);
      if (found !== -1) targetIdx = found;
    }
    setActiveOption(targetIdx, { scrollIntoView: false });
  }

  function setActiveOption(index, options = {}) {
    const { scrollIntoView = true } = options;
    if (currentOptions.length === 0) {
      activeOptionIndex = -1;
      input.setAttribute("aria-activedescendant", "");
      return;
    }

    const wrapped =
      ((index % currentOptions.length) + currentOptions.length) % currentOptions.length;
    activeOptionIndex = wrapped;

    const allDomOptions = listbox.querySelectorAll('[role="option"]');
    allDomOptions.forEach((el, idx) => {
      const selected = idx === activeOptionIndex;
      el.classList.toggle("is-active", selected);
      el.setAttribute("aria-selected", selected ? "true" : "false");
      if (selected && scrollIntoView) {
        el.scrollIntoView({ block: "nearest" });
      }
    });

    const activeEntry = currentOptions[activeOptionIndex];
    input.setAttribute("aria-activedescendant", activeEntry ? activeEntry.domId : "");
  }

  let lastAnnounced = "";
  function announceStatus(message) {
    if (!liveStatus) return;
    const next = message === lastAnnounced ? `${message}\u00A0` : message;
    lastAnnounced = next;
    liveStatus.textContent = next;
  }

  /* ---- Item Activation & Repo Wiring ---- */
  function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {
      // ignore
    }
    document.body.removeChild(ta);
  }

  function activateItem(item) {
    if (!item) return;

    // 1. Copy Email Action
    if (item.url === "action:copy-email") {
      if (debounceTimer) {
        clearTimeout(debounceTimer);
        debounceTimer = null;
      }
      copyTextToClipboard(EMAIL_ADDRESS).then(() => {
        copiedActive = true;
        if (copiedFeedbackTimer) clearTimeout(copiedFeedbackTimer);
        renderResults(input.value, {
          announce: false,
          preserveActiveId: item.id,
        });
        announceStatus("Email copied to clipboard");
        copiedFeedbackTimer = setTimeout(() => {
          copiedActive = false;
          if (isOpen) {
            renderResults(input.value, {
              announce: false,
              preserveActiveId: item.id,
            });
          }
        }, 2200);
      });
      return;
    }

    // 2. Case Study or Sandbox -> SPA History Router
    if (item.type === "case-study" || item.type === "sandbox") {
      closePalette({ restoreFocus: false });
      if (global.PortfolioRouter) {
        if (item.slug && global.PortfolioRouter.openProjectBySlug(item.slug)) {
          return;
        }
        if (item.projectId && global.PortfolioRouter.openProjectById(item.projectId)) {
          return;
        }
      }
      if (item.url) {
        global.location.href = item.url;
      }
      return;
    }

    // 3. Experience / In-Page Anchor -> Ensure Home View + Smooth Scroll
    if (item.url && item.url.startsWith("#")) {
      const sectionId = item.url.slice(1);
      closePalette({ restoreFocus: false });
      if (global.PortfolioRouter && typeof global.PortfolioRouter.goToHomeSection === "function") {
        global.PortfolioRouter.goToHomeSection(sectionId);
      } else {
        global.location.hash = item.url;
      }
      return;
    }

    // 4. Mailto Link
    if (item.url && item.url.startsWith("mailto:")) {
      closePalette({ restoreFocus: true });
      global.location.href = item.url;
      return;
    }

    // 5. External Link / Resume PDF
    if (item.external && item.url) {
      closePalette({ restoreFocus: true });
      global.open(item.url, "_blank", "noopener,noreferrer");
      return;
    }

    if (item.url) {
      closePalette({ restoreFocus: false });
      global.location.href = item.url;
    }
  }

  /* ---- Open / Close Lifecycle & Focus Trap ---- */
  function getVisibleTriggerFallback() {
    const isProjectRoute = document.documentElement.classList.contains("is-project-route");
    const projectTrigger = document.getElementById("search-trigger-project");
    const homeTrigger = document.getElementById("search-trigger-home");
    if (isProjectRoute && projectTrigger) return projectTrigger;
    return homeTrigger || projectTrigger;
  }

  function openPalette(triggerElement) {
    if (isOpen) {
      input.focus();
      input.select();
      return;
    }

    lastTriggerEl =
      triggerElement instanceof HTMLElement
        ? triggerElement
        : document.activeElement instanceof HTMLElement
        ? document.activeElement
        : getVisibleTriggerFallback();

    isOpen = true;
    overlay.hidden = false;
    document.body.classList.add("sp-modal-open");

    document.querySelectorAll("[data-search-trigger]").forEach((btn) => {
      btn.setAttribute("aria-expanded", "true");
    });

    input.value = "";
    renderResults("", { announce: true });

    requestAnimationFrame(() => {
      overlay.classList.add("is-open");
      input.focus();
    });
  }

  function closePalette(options = {}) {
    const { restoreFocus = true } = options;
    if (!isOpen) return;

    isOpen = false;
    if (debounceTimer) {
      clearTimeout(debounceTimer);
      debounceTimer = null;
    }

    overlay.classList.remove("is-open");
    overlay.hidden = true;
    document.body.classList.remove("sp-modal-open");

    document.querySelectorAll("[data-search-trigger]").forEach((btn) => {
      btn.setAttribute("aria-expanded", "false");
    });

    if (restoreFocus) {
      const target =
        lastTriggerEl && document.contains(lastTriggerEl) && lastTriggerEl.offsetParent !== null
          ? lastTriggerEl
          : getVisibleTriggerFallback();
      if (target && typeof target.focus === "function") {
        target.focus();
      }
    }
  }

  function handleFocusTrap(event) {
    if (event.key !== "Tab") return;
    const focusables = Array.from(
      dialog.querySelectorAll(
        'input:not([disabled]), button:not([disabled]):not([hidden]), a[href]:not([hidden]), [tabindex]:not([tabindex="-1"]):not([hidden])'
      )
    ).filter((el) => !el.hidden && el.offsetParent !== null);

    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey) {
      if (document.activeElement === first || !dialog.contains(document.activeElement)) {
        event.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last || !dialog.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function isEditableElement(target) {
    if (!(target instanceof HTMLElement)) return false;
    const tag = target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
    if (target.isContentEditable) return true;
    return Boolean(target.closest('[contenteditable="true"], [contenteditable=""]'));
  }

  /* ---- Event Wiring ---- */
  document.querySelectorAll("[data-search-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openPalette(btn);
    });
  });

  backdrop.addEventListener("click", () => {
    closePalette({ restoreFocus: true });
  });

  closeBtn.addEventListener("click", () => {
    closePalette({ restoreFocus: true });
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    renderResults("", { announce: true });
    input.focus();
  });

  input.addEventListener("input", () => {
    clearBtn.hidden = input.value.trim().length === 0;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      renderResults(input.value, { announce: true });
    }, DEBOUNCE_MS);
  });

  dialog.addEventListener("keydown", (event) => {
    if (!isOpen) return;

    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closePalette({ restoreFocus: true });
      return;
    }

    if (event.key === "Tab") {
      handleFocusTrap(event);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (document.activeElement !== input) {
        input.focus();
      }
      setActiveOption(activeOptionIndex + 1, { scrollIntoView: true });
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (document.activeElement !== input) {
        input.focus();
      }
      setActiveOption(activeOptionIndex - 1, { scrollIntoView: true });
      return;
    }

    if (event.key === "Enter" && document.activeElement === input) {
      if (activeOptionIndex >= 0 && activeOptionIndex < currentOptions.length) {
        event.preventDefault();
        activateItem(currentOptions[activeOptionIndex].item);
      }
    }
  });

  global.addEventListener("keydown", (event) => {
    // Do not hijack keys while image lightbox is open
    if (
      global.PortfolioRouter &&
      typeof global.PortfolioRouter.isImageModalOpen === "function" &&
      global.PortfolioRouter.isImageModalOpen()
    ) {
      return;
    }

    const isCmdOrCtrlK =
      (event.metaKey || event.ctrlKey) &&
      !event.altKey &&
      event.key.toLowerCase() === "k";

    if (isCmdOrCtrlK) {
      event.preventDefault();
      if (isOpen) {
        closePalette({ restoreFocus: true });
      } else {
        openPalette(getVisibleTriggerFallback());
      }
      return;
    }

    if (
      !isOpen &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.altKey &&
      event.key === "/" &&
      !isEditableElement(event.target)
    ) {
      event.preventDefault();
      openPalette(getVisibleTriggerFallback());
    }
  });

  global.SearchPalette = {
    open: openPalette,
    close: closePalette,
    isOpen: () => isOpen,
  };
})(window);
