/* ==========================================================================
   Alexandru-Tudor Chiujdea — Portfolio
   Application Logic
   ========================================================================== */

(function () {
  "use strict";

  /* ---- Theme ---- */
  const themeToggle = document.getElementById("theme-toggle");
  themeToggle.addEventListener("click", () => {
    const root = document.documentElement;
    const currentTheme = root.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  });

  /* ---- Section Collapse ---- */
  window.toggleSection = function (buttonElement) {
    const isExpanded = buttonElement.getAttribute("aria-expanded") === "true";
    buttonElement.setAttribute("aria-expanded", !isExpanded);
    const contentId = buttonElement.getAttribute("aria-controls");
    const contentElement = document.getElementById(contentId);
    if (!isExpanded) {
      contentElement.classList.remove("collapsed-content");
    } else {
      contentElement.classList.add("collapsed-content");
    }
  };

  /* ---- Scroll-reveal ---- */
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".fade-in-section").forEach((section) => {
    observer.observe(section);
  });

  /* ---- Responsive back-button label ---- */
  const backText = document.getElementById("desktop-back-text");
  function updateBackText() {
    if (backText) {
      backText.style.display = window.innerWidth > 550 ? "inline" : "none";
    }
  }
  updateBackText();
  window.addEventListener("resize", updateBackText);

  /* ---- Site SEO Defaults ---- */
  const SITE_ORIGIN = "https://alexandruchiujdea.eu";
  const HOME_META = {
    title: "Alexandru-Tudor Chiujdea — UX/UI & Visual Designer",
    description:
      "Portfolio of Alexandru-Tudor Chiujdea — UX/UI & Visual Designer building scalable enterprise systems and interfaces. Specializing in OOUX, Lean UX, and accessible design.",
    ogDescription:
      "UX/UI & Visual Designer building scalable enterprise systems and interfaces.",
    url: `${SITE_ORIGIN}/`,
  };

  function slugify(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/^p-/, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  /* ---- Build flat project list from config ---- */
  const conceptsList = projectsConfig.concepts || [];
  const useCasesList = projectsConfig.useCases || [];
  const showcasesList = projectsConfig.showcases || [];

  const allProjects = [
    ...conceptsList.map((p) => ({ ...p, sectionLabel: "Concepts" })),
    ...showcasesList.map((p) => ({ ...p, sectionLabel: "System Design" })),
    ...useCasesList.map((p) => ({ ...p, sectionLabel: "Use Cases" })),
  ].map((project) => ({
    ...project,
    slug: project.slug || slugify(project.id || project.title),
  }));

  function getProjectPath(slug) {
    return `/projects/${slug}`;
  }

  function extractSlugFromPath(pathname) {
    const cleanPath = (pathname || "/").replace(/\/+$/, "");
    const match = cleanPath.match(/^\/projects\/([^/]+)$/);
    return match ? decodeURIComponent(match[1]).toLowerCase() : null;
  }

  function canUseHistoryApi() {
    return window.location.protocol !== "file:" && Boolean(window.history && window.history.pushState);
  }

  function updateDocumentMeta(project) {
    const title = project
      ? `${project.title} — Alexandru-Tudor Chiujdea`
      : HOME_META.title;
    const description = project ? project.description : HOME_META.description;
    const ogDescription = project ? project.description : HOME_META.ogDescription;
    const canonicalUrl = project
      ? `${SITE_ORIGIN}${getProjectPath(project.slug)}`
      : HOME_META.url;

    document.title = title;

    const setMeta = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", ogDescription);
    setMeta('meta[property="og:url"]', "content", canonicalUrl);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", ogDescription);
    setMeta('link[rel="canonical"]', "href", canonicalUrl);
  }

  function isModifiedClick(event) {
    return (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    );
  }

  /* ---- Dynamically render project list items ---- */
  function renderProjectList() {
    const conceptsContainer = document.getElementById("concepts-list");
    const showcasesContainer = document.getElementById("showcases-list");
    const useCasesContainer = document.getElementById("usecases-list");

    const conceptCount = conceptsList.length;
    const showcaseCount = showcasesList.length;

    if (conceptsContainer) {
      allProjects.slice(0, conceptCount).forEach((p, idx) => {
        conceptsContainer.appendChild(createProjectLink(p, idx));
      });
    }

    if (showcasesContainer) {
      allProjects.slice(conceptCount, conceptCount + showcaseCount).forEach((p, idx) => {
        showcasesContainer.appendChild(createProjectLink(p, conceptCount + idx));
      });
    }

    if (useCasesContainer) {
      allProjects.slice(conceptCount + showcaseCount).forEach((p, idx) => {
        useCasesContainer.appendChild(createProjectLink(p, conceptCount + showcaseCount + idx));
      });
    }
  }

  function createProjectLink(project, index) {
    const link = document.createElement("a");
    link.className = "list-item project-link";
    link.href = getProjectPath(project.slug);
    link.setAttribute("data-id", project.id);
    link.setAttribute("data-slug", project.slug);
    link.setAttribute("aria-label", `View ${project.title} project`);
    link.innerHTML = `
      <div class="item-left">
        <span class="item-title">${project.title}</span>
        <span class="item-desc">${project.description}</span>
      </div>
      <span class="item-meta">${project.meta}</span>
    `;
    link.addEventListener("click", (event) => {
      if (isModifiedClick(event)) return;
      event.preventDefault();
      openProject(index, { pushHistory: true });
    });
    return link;
  }

  renderProjectList();
  if (window.WorkFilterBar && typeof window.WorkFilterBar.init === "function") {
    window.WorkFilterBar.init();
  }

  /* ---- Project Detail View & History Routing ---- */
  let currentProjectIndex = -1;
  let lastOpenedProjectId = null;
  const homeView = document.getElementById("home-view");
  const projectView = document.getElementById("project-view");
  const breadcrumbTitle = document.getElementById("breadcrumb-title");
  const backToHomeBtn = document.getElementById("back-to-home");
  const prevBtn = document.getElementById("nav-prev");
  const nextBtn = document.getElementById("nav-next");

  function openProject(index, options = {}) {
    const { pushHistory = true, replaceHistory = false, focusTitle = true } = options;
    if (index < 0 || index >= allProjects.length) return;

    currentProjectIndex = index;
    const project = allProjects[currentProjectIndex];
    lastOpenedProjectId = project.id;

    renderProject();
    document.documentElement.classList.add("is-project-route");
    homeView.style.display = "none";
    projectView.style.display = "block";
    updateDocumentMeta(project);

    const targetPath = getProjectPath(project.slug);
    if (canUseHistoryApi()) {
      const currentClean = window.location.pathname.replace(/\/+$/, "");
      if (replaceHistory) {
        window.history.replaceState({ projectSlug: project.slug }, "", targetPath);
      } else if (pushHistory && currentClean !== targetPath) {
        window.history.pushState({ projectSlug: project.slug }, "", targetPath);
      }
    }

    window.scrollTo(0, 0);
    if (focusTitle) breadcrumbTitle.focus();
  }

  function showHome(options = {}) {
    const {
      pushHistory = true,
      replaceHistory = false,
      restoreFocus = true,
      revealAll = true,
    } = options;

    if (modal && modal.classList.contains("is-open")) {
      closeImageModal();
    }

    currentProjectIndex = -1;
    document.documentElement.classList.remove("is-project-route");
    projectView.style.display = "none";
    homeView.style.display = "block";
    updateDocumentMeta(null);

    if (canUseHistoryApi()) {
      if (replaceHistory) {
        window.history.replaceState({ view: "home" }, "", "/");
      } else if (pushHistory && window.location.pathname !== "/") {
        window.history.pushState({ view: "home" }, "", "/");
      }
    }

    if (revealAll) {
      document.querySelectorAll(".fade-in-section").forEach((section) => {
        section.classList.add("visible");
      });
    }

    if (!options.preserveScroll) {
      window.scrollTo(0, 0);
    }
    if (restoreFocus && lastOpenedProjectId) {
      const previousProjectLink = document.querySelector(
        `.project-link[data-id="${lastOpenedProjectId}"]`
      );
      if (previousProjectLink) previousProjectLink.focus();
    }
  }

  window.closeProject = function () {
    showHome({ pushHistory: true, restoreFocus: true });
  };

  window.navigateProject = function (direction) {
    const newIndex = currentProjectIndex + direction;
    if (newIndex >= 0 && newIndex < allProjects.length) {
      openProject(newIndex, { pushHistory: true, focusTitle: true });
    }
  };

  if (backToHomeBtn) {
    backToHomeBtn.addEventListener("click", (event) => {
      if (isModifiedClick(event)) return;
      event.preventDefault();
      showHome({ pushHistory: true, restoreFocus: true });
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", (event) => {
      if (isModifiedClick(event)) return;
      event.preventDefault();
      window.navigateProject(-1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", (event) => {
      if (isModifiedClick(event)) return;
      event.preventDefault();
      window.navigateProject(1);
    });
  }

  function renderProject() {
    const project = allProjects[currentProjectIndex];
    if (backText) {
      backText.textContent = `${project.sectionLabel || "Projects"} /`;
    }
    breadcrumbTitle.textContent = project.title;
    document.getElementById("project-body-content").innerHTML = project.html;

    if (currentProjectIndex > 0) {
      const prevProject = allProjects[currentProjectIndex - 1];
      prevBtn.style.visibility = "visible";
      prevBtn.href = getProjectPath(prevProject.slug);
      document.getElementById("nav-prev-title").textContent = prevProject.title;
      prevBtn.setAttribute("aria-label", `Previous Project: ${prevProject.title}`);
    } else {
      prevBtn.style.visibility = "hidden";
      prevBtn.removeAttribute("href");
    }

    if (currentProjectIndex < allProjects.length - 1) {
      const nextProject = allProjects[currentProjectIndex + 1];
      nextBtn.style.visibility = "visible";
      nextBtn.href = getProjectPath(nextProject.slug);
      document.getElementById("nav-next-title").textContent = nextProject.title;
      nextBtn.setAttribute("aria-label", `Next Project: ${nextProject.title}`);
    } else {
      nextBtn.style.visibility = "hidden";
      nextBtn.removeAttribute("href");
    }

    attachImageModalTriggers();
    attachPrototypeSwitchers();
  }

  function attachPrototypeSwitchers() {
    const switchers = document.querySelectorAll(".prototype-switcher");
    switchers.forEach((switcher) => {
      const wrapper = switcher.closest(".device-frame-wrapper");
      if (!wrapper) return;
      const iframe = wrapper.querySelector("iframe");
      const urlBar = wrapper.querySelector(".device-url-bar");
      const openBtn = wrapper.querySelector(".device-open-btn");
      const tabs = switcher.querySelectorAll(".prototype-tab");

      tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          const src = tab.getAttribute("data-src");
          const label = tab.getAttribute("data-label");
          const title = tab.getAttribute("data-title");
          if (!src || !iframe) return;

          tabs.forEach((t) => {
            t.classList.remove("is-active");
            t.setAttribute("aria-selected", "false");
          });
          tab.classList.add("is-active");
          tab.setAttribute("aria-selected", "true");

          iframe.setAttribute("src", src);
          if (title) iframe.setAttribute("title", title);
          if (urlBar && label) urlBar.textContent = label;
          if (openBtn) openBtn.setAttribute("href", src);
        });
      });
    });
  }

  function syncRouteFromLocation(options = {}) {
    const { isInitial = false } = options;
    const slug = extractSlugFromPath(window.location.pathname);

    if (slug) {
      const matchIndex = allProjects.findIndex((p) => p.slug === slug);
      if (matchIndex !== -1) {
        openProject(matchIndex, {
          pushHistory: false,
          replaceHistory: isInitial,
          focusTitle: !isInitial,
        });
        return;
      }
      // Unknown slug: gracefully route back to home
      showHome({ pushHistory: false, replaceHistory: true, restoreFocus: false, revealAll: !isInitial });
      return;
    }

    showHome({
      pushHistory: false,
      replaceHistory: false,
      restoreFocus: !isInitial,
      revealAll: !isInitial,
      preserveScroll: isInitial,
    });
  }

  window.addEventListener("popstate", () => {
    syncRouteFromLocation({ isInitial: false });
  });

  /* ---- Image Modal Lightbox Logic ---- */
  const modal = document.getElementById("image-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-image");
  const modalCaption = document.getElementById("modal-caption");
  const modalStage = document.getElementById("modal-stage");
  const zoomInBtn = document.getElementById("modal-zoom-in");
  const zoomOutBtn = document.getElementById("modal-zoom-out");
  const zoomResetBtn = document.getElementById("modal-zoom-reset");
  const zoomLevelLabel = document.getElementById("modal-zoom-level");

  let zoomScale = 1;
  let translateX = 0;
  let translateY = 0;
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let lastTapTime = 0;
  let initialPinchDistance = null;
  let initialScaleOnPinch = 1;

  function updateTransform() {
    modalImg.style.transform = `translate(${translateX}px, ${translateY}px) scale(${zoomScale})`;
    zoomLevelLabel.textContent = `${Math.round(zoomScale * 100)}%`;
  }

  function resetZoom() {
    zoomScale = 1;
    translateX = 0;
    translateY = 0;
    updateTransform();
  }

  function setZoom(newScale) {
    zoomScale = Math.min(Math.max(newScale, 0.75), 4);
    if (zoomScale <= 1) {
      translateX = 0;
      translateY = 0;
    }
    updateTransform();
  }

  function openImageModal(src, alt, captionText) {
    modalImg.src = src;
    modalImg.alt = alt || "Case study image preview";
    modalCaption.textContent = captionText || alt || "";
    resetZoom();
    modal.hidden = false;
    // Trigger transition next frame
    requestAnimationFrame(() => {
      modal.classList.add("is-open");
      document.body.classList.add("modal-open");
      modalClose.focus();
    });
  }

  function closeImageModal() {
    modal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    setTimeout(() => {
      modal.hidden = true;
      modalImg.src = "";
      resetZoom();
    }, 250);
  }

  function attachImageModalTriggers() {
    const projectImages = document.querySelectorAll(".project-body img");
    projectImages.forEach((img) => {
      img.setAttribute("role", "button");
      img.setAttribute("tabindex", "0");
      img.setAttribute("aria-label", "Click to enlarge image");

      img.onclick = () => {
        const figure = img.closest("figure");
        const caption = figure ? figure.querySelector("figcaption") : null;
        openImageModal(img.src, img.alt, caption ? caption.textContent : "");
      };

      img.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          img.click();
        }
      };
    });
  }

  /* Modal Event Listeners */
  modalClose.addEventListener("click", closeImageModal);
  modalBackdrop.addEventListener("click", closeImageModal);

  zoomInBtn.addEventListener("click", () => setZoom(zoomScale + 0.35));
  zoomOutBtn.addEventListener("click", () => setZoom(zoomScale - 0.35));
  zoomResetBtn.addEventListener("click", resetZoom);

  // Wheel zoom
  modalStage.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.2 : -0.2;
      setZoom(zoomScale + delta);
    },
    { passive: false }
  );

  // Drag pan
  modalStage.addEventListener("mousedown", (e) => {
    if (zoomScale <= 1 && e.target !== modalImg) return;
    isDragging = true;
    startX = e.clientX - translateX;
    startY = e.clientY - translateY;
    modalStage.classList.add("is-dragging");
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    translateX = e.clientX - startX;
    translateY = e.clientY - startY;
    updateTransform();
  });

  window.addEventListener("mouseup", () => {
    isDragging = false;
    modalStage.classList.remove("is-dragging");
  });

  // Double click / tap to toggle zoom
  modalImg.addEventListener("click", (e) => {
    e.stopPropagation();
    if (zoomScale > 1) {
      resetZoom();
    } else {
      setZoom(2);
    }
  });

  // Touch support for pinch zoom and drag
  modalStage.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        initialPinchDistance = Math.hypot(dx, dy);
        initialScaleOnPinch = zoomScale;
      } else if (e.touches.length === 1) {
        const currentTime = new Date().getTime();
        const tapLength = currentTime - lastTapTime;
        if (tapLength < 300 && tapLength > 0) {
          // Double tap
          e.preventDefault();
          if (zoomScale > 1) {
            resetZoom();
          } else {
            setZoom(2);
          }
        } else {
          isDragging = true;
          startX = e.touches[0].clientX - translateX;
          startY = e.touches[0].clientY - translateY;
        }
        lastTapTime = currentTime;
      }
    },
    { passive: false }
  );

  modalStage.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length === 2 && initialPinchDistance) {
        e.preventDefault();
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const distance = Math.hypot(dx, dy);
        const factor = distance / initialPinchDistance;
        setZoom(initialScaleOnPinch * factor);
      } else if (e.touches.length === 1 && isDragging && zoomScale > 1) {
        e.preventDefault();
        translateX = e.touches[0].clientX - startX;
        translateY = e.touches[0].clientY - startY;
        updateTransform();
      }
    },
    { passive: false }
  );

  modalStage.addEventListener("touchend", () => {
    isDragging = false;
    initialPinchDistance = null;
  });

  // Keyboard controls
  window.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      closeImageModal();
    } else if (e.key === "+" || e.key === "=") {
      setZoom(zoomScale + 0.35);
    } else if (e.key === "-" || e.key === "_") {
      setZoom(zoomScale - 0.35);
    } else if (e.key === "0") {
      resetZoom();
    }
  });

  /* ---- Expose Clean Router API for Command Palette & Faceted Filter Bar ---- */
  window.PortfolioRouter = {
    openProjectBySlug(slug, options) {
      const normalized = String(slug || "").toLowerCase();
      const idx = allProjects.findIndex((p) => p.slug === normalized);
      if (idx !== -1) {
        openProject(idx, options || { pushHistory: true, focusTitle: true });
        return true;
      }
      return false;
    },
    openProjectById(projectId, options) {
      const idx = allProjects.findIndex((p) => p.id === projectId);
      if (idx !== -1) {
        openProject(idx, options || { pushHistory: true, focusTitle: true });
        return true;
      }
      return false;
    },
    ensureHomeView() {
      const isOnProject =
        document.documentElement.classList.contains("is-project-route") ||
        currentProjectIndex !== -1;
      if (isOnProject) {
        showHome({ pushHistory: true, restoreFocus: false, preserveScroll: true });
      }
    },
    goToHomeSection(sectionId) {
      this.ensureHomeView();
      const section = document.getElementById(sectionId);
      if (!section) return;
      const headerBtn = section.querySelector(".section-header[aria-expanded]");
      if (headerBtn && headerBtn.getAttribute("aria-expanded") === "false") {
        window.toggleSection(headerBtn);
      }
      section.classList.add("visible");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      section.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      if (headerBtn) {
        headerBtn.focus({ preventScroll: true });
      }
    },
    isImageModalOpen() {
      return Boolean(modal && modal.classList.contains("is-open"));
    },
  };

  /* ---- Initial Route Sync ---- */
  syncRouteFromLocation({ isInitial: true });
})();

