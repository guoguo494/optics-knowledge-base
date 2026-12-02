(function () {
  "use strict";

  const routeData = Array.isArray(window.processRoutes) ? window.processRoutes : undefined;
  const stageData = window.processStages;
  const referenceData = window.processReference;
  const toolbar = document.querySelector(".toolbar");
  const searchForm = document.querySelector(".search");
  const query = document.querySelector("#search-query");
  const category = document.querySelector("#search-category");
  const categoryChips = [...document.querySelectorAll(".filter-chip")];
  const clearSearch = document.querySelector(".search-clear");
  const resetSearch = document.querySelector(".reset-search");
  const resultsBar = document.querySelector(".results-bar");
  const resultsStatus = document.querySelector("#results-status");
  const noResults = document.querySelector("#no-results");
  const intro = document.querySelector(".intro");
  const main = document.querySelector("#main");
  const rail = document.querySelector(".rail");
  const menuToggle = document.querySelector(".menu-toggle");
  const menuLinks = [...rail.querySelectorAll("a")];
  const mobileLayout = window.matchMedia("(max-width: 47.99rem)");
  const overview = document.querySelector("[data-overview]");

  if (!routeData || !stageData || !referenceData) {
    const error = document.querySelector("#data-error");
    error.textContent = "部分资料未加载。请检查网页项目文件是否完整，然后重新打开。";
    error.hidden = false;
  }

  function normalize(text) {
    return text.normalize("NFKC").toLowerCase()
      .replace(/[⌀∅φϕø]/g, "⌀")
      .replace(/[−–—]/g, "-")
      .replace(/\s+/g, " ")
      .trim();
  }

  function renderEntry(entry, container) {
    const details = document.createElement("details");
    details.id = entry.id;
    details.className = "entry";

    const summary = document.createElement("summary");
    const summaryText = document.createElement("span");
    const title = document.createElement("span");
    title.className = "entry-title";
    title.textContent = entry.title;
    summaryText.append(title);

    if (entry.subtitle) {
      const subtitle = document.createElement("span");
      subtitle.className = "entry-subtitle";
      subtitle.textContent = entry.subtitle;
      summaryText.append(subtitle);
    }

    summary.append(summaryText);
    const body = document.createElement("div");
    body.className = "entry-body prose";
    body.innerHTML = entry.body;
    details.append(summary, body);
    container.append(details);
    const imageDescriptions = [...body.querySelectorAll("img[alt]")].map((image) => image.alt).join(" ");

    return {
      element: details,
      text: normalize([entry.title, entry.subtitle, entry.keywords, body.textContent, imageDescriptions].join(" "))
    };
  }

  overview.innerHTML = stageData?.overview || "";
  const groupedEntries = { ...referenceData, routes: routeData, stages: stageData?.stages };
  const sections = [...main.querySelectorAll(":scope > section")].map((element) => {
    const id = element.id;
    const container = element.querySelector("[data-entries]");
    let entries;

    if (id === "overview") {
      entries = stageData?.overview ? [{ element: overview, text: normalize(overview.textContent) }] : [];
    } else {
      entries = (groupedEntries[id] || []).map((entry) => renderEntry(entry, container));
    }

    return { element, id, entries, count: element.querySelector("[data-count]") };
  });

  for (const table of main.querySelectorAll(".table-wrap")) {
    table.tabIndex = 0;
  }

  const viewer = document.querySelector(".figure-viewer");
  if (typeof viewer.showModal === "function") {
    const viewport = viewer.querySelector(".viewer-image");
    const enlarged = document.createElement("img");
    const title = viewer.querySelector("h2");
    let openedFrom;
    viewport.append(enlarged);

    for (const image of main.querySelectorAll(".technical-figure > img, .product-figure > img")) {
      const figure = image.parentElement;
      const isDiagram = figure.classList.contains("technical-figure");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "figure-zoom";
      button.setAttribute("aria-label", image.alt ? `放大查看：${image.alt}` : "放大查看图片");

      const label = document.createElement("span");
      label.className = "figure-zoom-label";
      label.setAttribute("aria-hidden", "true");
      label.textContent = "放大";
      image.before(button);
      button.append(image, label);

      button.addEventListener("click", () => {
        openedFrom = button;
        title.textContent = isDiagram ? "原理图预览" : "设备图片预览";
        viewer.classList.toggle("shows-diagram", isDiagram);
        enlarged.alt = image.alt;
        enlarged.src = image.currentSrc || image.src;
        viewer.showModal();
        viewport.scrollTo({ left: 0, top: 0 });
      });
    }

    viewer.addEventListener("click", (event) => {
      if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener("close", () => openedFrom?.focus({ preventScroll: true }));
  }

  let isFiltering = false;
  let activeLink;
  let pendingNavUpdate = false;

  function updateNavigation() {
    pendingNavUpdate = false;
    const visible = sections.filter(({ element }) => !element.hidden);
    const cutoff = toolbar.getBoundingClientRect().bottom + 32;
    let selected = visible[0];

    for (const section of visible) {
      if (section.element.getBoundingClientRect().top > cutoff) break;
      selected = section;
    }

    const next = menuLinks.find((link) => link.hash === `#${selected?.id}`);
    if (activeLink === next) return;
    activeLink?.removeAttribute("aria-current");
    next?.setAttribute("aria-current", "location");
    activeLink = next;
  }

  function scheduleNavigationUpdate() {
    if (pendingNavUpdate) return;
    pendingNavUpdate = true;
    window.requestAnimationFrame(updateNavigation);
  }

  function syncCategoryChips() {
    for (const chip of categoryChips) {
      chip.setAttribute("aria-pressed", String(chip.dataset.category === category.value));
    }
  }

  function filterResults() {
    const keyword = normalize(query.value);
    const terms = keyword ? keyword.split(" ") : [];
    const selectedCategory = category.value;
    syncCategoryChips();
    const wasFiltering = isFiltering;
    isFiltering = terms.length > 0 || selectedCategory !== "all";
    let total = 0;

    for (const section of sections) {
      const title = normalize(section.element.querySelector("h2").textContent);
      const inCategory = selectedCategory === "all" || selectedCategory === section.id;
      let visible = 0;

      for (const entry of section.entries) {
        const match = inCategory && terms.every((term) => entry.text.includes(term) || title.includes(term));
        entry.element.hidden = !match;
        if (match) visible++;
      }

      section.element.hidden = visible === 0;
      if (section.count) section.count.textContent = `${visible} 项`;
      total += visible;
    }

    clearSearch.hidden = query.value.length === 0;
    intro.hidden = isFiltering;
    resultsBar.hidden = !isFiltering;
    noResults.hidden = !isFiltering || total !== 0;
    resultsStatus.textContent = isFiltering ? `找到 ${total} 项资料` : "";
    scheduleNavigationUpdate();

    if (isFiltering && !wasFiltering) window.scrollTo({ top: 0 });
  }

  function clearFilters() {
    query.value = "";
    category.value = "all";
    filterResults();
  }

  function setMenu(open) {
    rail.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  function targetForHash(hash) {
    try {
      return document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch {
      return null;
    }
  }

  function revealTarget(target) {
    if (target.closest("[hidden]")) clearFilters();
    const entry = target.closest("details.entry");
    if (entry) entry.open = true;
  }

  function followFragment(moveFocus) {
    const target = targetForHash(window.location.hash);
    if (!target) return;
    revealTarget(target);

    if (moveFocus) {
      const focusTarget = target.matches("details.entry") ? target.querySelector("summary") : target;
      if (!focusTarget.matches("summary, a, [tabindex]")) focusTarget.tabIndex = -1;
      focusTarget.focus({ preventScroll: true });
    }

    target.scrollIntoView({ block: "start" });
    scheduleNavigationUpdate();
  }

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    filterResults();
  });

  query.addEventListener("input", (event) => {
    if (!event.isComposing) filterResults();
  });
  query.addEventListener("compositionend", filterResults);
  category.addEventListener("change", filterResults);

  for (const chip of categoryChips) {
    chip.addEventListener("click", () => {
      category.value = chip.dataset.category;
      filterResults();
    });
  }

  clearSearch.addEventListener("click", () => {
    query.value = "";
    filterResults();
    query.focus();
  });

  resetSearch.addEventListener("click", () => {
    clearFilters();
    query.focus();
  });

  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "false";
    setMenu(open);
    if (open) (activeLink || menuLinks[0]).focus();
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (!target.closest(".rail, .menu-toggle")) setMenu(false);
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = target.closest('a[href^="#"]');
    if (!link) return;
    const destination = targetForHash(link.hash);
    if (!destination) return;
    setMenu(false);
    if (link.classList.contains("brand") && isFiltering) clearFilters();
    revealTarget(destination);
    if (link.hash === window.location.hash) followFragment(true);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuToggle.focus();
    }
  });

  rail.addEventListener("focusout", (event) => {
    const next = event.relatedTarget;
    if (mobileLayout.matches && next && next !== menuToggle && !rail.contains(next)) setMenu(false);
  });

  window.addEventListener("hashchange", () => followFragment(true));
  window.addEventListener("scroll", scheduleNavigationUpdate, { passive: true });
  mobileLayout.addEventListener("change", () => setMenu(false));

  function updateToolbarHeight() {
    document.documentElement.style.setProperty("--toolbar-height", `${toolbar.offsetHeight}px`);
    scheduleNavigationUpdate();
  }

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(updateToolbarHeight);
    observer.observe(toolbar);
  } else {
    window.addEventListener("resize", updateToolbarHeight);
  }

  updateToolbarHeight();
  filterResults();
  window.requestAnimationFrame(() => followFragment(false));

  if (window.isSecureContext && /^https?:$/.test(window.location.protocol) && "serviceWorker" in navigator) {
    const serviceWorker = navigator.serviceWorker;
    const updateBar = document.querySelector(".update-bar");
    const updateButton = updateBar.querySelector("button");
    let waitingWorker;
    let updateRequested = false;

    const showOfflineStatus = () => {
      document.querySelector(".offline-ready").hidden = !serviceWorker.controller;
    };

    function offerUpdate(worker) {
      if (!worker || !serviceWorker.controller) return;
      waitingWorker = worker;
      updateBar.hidden = false;
    }

    updateButton.addEventListener("click", () => {
      if (!waitingWorker) return;
      updateRequested = true;
      updateButton.disabled = true;
      updateButton.textContent = "更新中…";
      if (waitingWorker.state === "installed") {
        waitingWorker.postMessage({ type: "SKIP_WAITING" });
      } else {
        window.location.reload();
      }
    });

    serviceWorker.addEventListener("controllerchange", () => {
      if (updateRequested) window.location.reload();
      showOfflineStatus();
    });
    serviceWorker.register("./sw.js")
      .then((registration) => {
        offerUpdate(registration.waiting);
        const watchInstalling = () => {
          const worker = registration.installing;
          if (!worker) return;
          worker.addEventListener("statechange", () => {
            if (worker.state === "installed") offerUpdate(worker);
          });
        };
        registration.addEventListener("updatefound", watchInstalling);
        watchInstalling();
        return serviceWorker.ready;
      })
      .then(showOfflineStatus)
      .catch(() => {
        // The page remains readable if this browser does not permit offline caching.
      });
  }
}());
