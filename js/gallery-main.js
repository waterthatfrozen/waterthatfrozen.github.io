const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function albumItem(item) {
  const count = item.count === null
    ? ""
    : `<span class="gallery-album__count">${item.count} items</span>`;
  const timelineAriaLabel = item.pinned
    ? "Pinned albums"
    : item.year
      ? `Year ${item.year}`
      : "Year not specified";
  const timelineLabel = item.showTimelineLabel
    ? `<span class="gallery-album__year" aria-label="${timelineAriaLabel}">${item.timelineLabel}</span>`
    : "";
  const icon = item.icon || "bi-image";

  return `
    <article id="gallery-album-${item.id}" class="gallery-album">
      ${timelineLabel}
      <a class="gallery-album__link" href="${item.href}">
        <span class="gallery-album__icon" aria-hidden="true"><i class="bi ${icon}"></i></span>
        <span class="gallery-album__name">${item.name}</span>
        ${count}
      </a>
    </article>`;
}

function albumDateDetails(date) {
  if (!date) return { year: null, sortValue: Number.NEGATIVE_INFINITY };

  const years = date.match(/\b(?:19|20)\d{2}\b/g);
  if (!years) return { year: null, sortValue: Number.NEGATIVE_INFINITY };

  const year = Number(years.at(-1));
  const monthNames = [
    "january", "february", "march", "april", "may", "june",
    "july", "august", "september", "october", "november", "december",
  ];
  const monthName = date.match(/[A-Za-z]+/)?.[0].toLowerCase();
  const month = monthNames.indexOf(monthName);
  const dateWithoutYears = date.replace(/\b(?:19|20)\d{2}\b/g, "");
  const days = dateWithoutYears.match(/\b\d{1,2}\b/g);
  const day = days ? Number(days.at(-1)) : 1;

  return {
    year: String(year),
    sortValue: Date.UTC(year, Math.max(month, 0), day),
  };
}

function galleryItems() {
  const items = [
    ...galleryLandingItems,
    ...albums.map((album) => ({
      id: album.id,
      name: album.name,
      href: `gallery-view.html?album=${album.id}`,
      count: album.last - album.first + 1 - album.excluded.length,
      date: album.date,
      icon: album.icon,
      pinned: album.pinned,
    })),
  ]
    .map((item, sourceOrder) => ({
      ...item,
      ...albumDateDetails(item.date),
      sourceOrder,
    }))
    .sort((first, second) => {
      if (Boolean(first.pinned) !== Boolean(second.pinned)) return first.pinned ? -1 : 1;
      if (first.pinned && second.pinned) return first.sourceOrder - second.sourceOrder;
      return second.sortValue - first.sortValue || first.sourceOrder - second.sourceOrder;
    });

  return items.map((item, index) => {
    const timelineGroup = item.pinned ? "pinned" : item.year || "undated";
    const previousGroup = index === 0
      ? null
      : items[index - 1].pinned
        ? "pinned"
        : items[index - 1].year || "undated";

    return {
      ...item,
      timelineLabel: item.pinned ? "Pinned" : item.year || "—",
      showTimelineLabel: timelineGroup !== previousGroup,
    };
  });
}

function renderGallery() {
  const items = galleryItems();
  const galleryList = document.querySelector("[data-gallery-list]");

  galleryList.innerHTML = items.map(albumItem).join("");
}

function initializeGalleryScrolling() {
  const scroller = document.querySelector(".gallery-content");
  const exploreLink = document.getElementById("gallery-explore");

  function hashTarget(hash = window.location.hash) {
    if (!hash || hash === "#") return null;
    try {
      return document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch {
      return null;
    }
  }

  function headerOffset() {
    const header = document.querySelector(".content-header");
    return Math.ceil((header?.getBoundingClientRect().height || 64) + 28);
  }

  function scrollToTarget(target, updateHistory = true) {
    const scrollerTop = scroller.getBoundingClientRect().top;
    const targetTop = target.getBoundingClientRect().top - scrollerTop + scroller.scrollTop - headerOffset();
    const destination = target.id === "gallery-top" ? 0 : Math.max(0, Math.round(targetTop));

    if (updateHistory) {
      const hash = `#${target.id}`;
      if (window.location.hash !== hash) history.pushState(null, "", hash);
      else history.replaceState(null, "", hash);
    }

    scroller.scrollTo({ top: destination, behavior: reducedMotion.matches ? "auto" : "smooth" });
  }

  exploreLink.addEventListener("click", (event) => {
    event.preventDefault();
    scrollToTarget(document.querySelector(".gallery-album"));
  });

  window.addEventListener("hashchange", () => {
    const target = hashTarget();
    if (target) scrollToTarget(target, false);
  });
  window.addEventListener("popstate", () => {
    scrollToTarget(hashTarget() || document.getElementById("gallery-top"), false);
  });

  const initialTarget = hashTarget();
  if (initialTarget) requestAnimationFrame(() => scrollToTarget(initialTarget, false));
}

function initializeClock() {
  const time = document.getElementById("time");
  const copyright = document.getElementById("copyright");

  function updateTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const hour = String(now.getHours()).padStart(2, "0");
    const minute = String(now.getMinutes()).padStart(2, "0");
    time.textContent = `${year}-${month}-${day} / ${hour}:${minute}`;
  }

  copyright.innerHTML = `&copy; ${new Date().getFullYear()} Paphana Yiwsiw`;
  updateTime();
  window.setInterval(updateTime, 30000);
}

renderGallery();
initializeGalleryScrolling();
initializeClock();

requestAnimationFrame(() => {
  document.body.classList.add("site-ready");
});
