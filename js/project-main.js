const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function projectId(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function projectItem(item) {
  const id = projectId(item.title);
  return `
    <article id="${id}" class="profile-timeline__item project-timeline__item">
      ${item.year ? `<p class="profile-timeline__eyebrow">${item.year}</p>` : ""}
      <h3>${item.title || ""}</h3>
      ${item.subtitle ? `<div class="profile-timeline__subtitle">${item.subtitle}</div>` : ""}
      ${item.description ? `<div class="profile-timeline__description">${item.description}</div>` : ""}
      ${item.link ? `<div class="project-timeline__links">${item.link}</div>` : ""}
    </article>`;
}

function renderProjects() {
  const projectList = document.querySelector("[data-project-list]");
  const guideLinks = document.getElementById("project-guide-links");

  projectList.innerHTML = project.map(projectItem).join("");
  guideLinks.innerHTML = project.map((item) => {
    const id = projectId(item.title);
    return `<li><a href="#${id}" title="${item.title}">${item.title}</a></li>`;
  }).join("");
}

function initializeProjectNavigation() {
  const scroller = document.querySelector(".project-content");
  const guide = document.getElementById("profile-guide");
  const toggle = document.getElementById("profile-guide-toggle");
  const topLink = document.getElementById("profile-guide-top");
  const exploreLink = document.getElementById("project-explore");
  const links = [...guide.querySelectorAll("#profile-guide-content a[href^='#']")];
  const items = links
    .map((link) => ({ link, section: document.querySelector(link.hash) }))
    .filter((item) => item.section);
  const compactLayout = window.matchMedia("(max-width: 899.98px)");
  let sectionPositions = [];
  let updateFrame = 0;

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

  function measureSections() {
    const scrollerTop = scroller.getBoundingClientRect().top;
    sectionPositions = items.map(({ section }) => ({
      id: section.id,
      top: section.getBoundingClientRect().top - scrollerTop + scroller.scrollTop,
    }));
  }

  function setActive(id) {
    items.forEach(({ link, section }) => {
      const active = section.id === id;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function updateActiveProject() {
    measureSections();

    const scrollTop = scroller.scrollTop;
    const viewportBottom = scrollTop + scroller.clientHeight;
    const documentHeight = scroller.scrollHeight;
    const activationLine = scrollTop + headerOffset() + 2;
    let activeId = sectionPositions[0]?.id;

    for (const position of sectionPositions) {
      if (position.top <= activationLine) activeId = position.id;
      else break;
    }

    if (documentHeight - viewportBottom <= 2) {
      activeId = sectionPositions.at(-1)?.id;
    }

    setActive(activeId);
  }

  function scheduleUpdate() {
    if (updateFrame) cancelAnimationFrame(updateFrame);
    updateFrame = requestAnimationFrame(() => {
      updateFrame = 0;
      updateActiveProject();
    });
  }

  function scrollToTarget(target, updateHistory = true) {
    const scrollerTop = scroller.getBoundingClientRect().top;
    const targetTop = target.getBoundingClientRect().top - scrollerTop + scroller.scrollTop - headerOffset();
    const destination = target.id === "project-top" ? 0 : Math.max(0, Math.round(targetTop));

    if (updateHistory) {
      const hash = `#${target.id}`;
      if (window.location.hash !== hash) history.pushState(null, "", hash);
      else history.replaceState(null, "", hash);
    }

    scroller.scrollTo({ top: destination, behavior: reducedMotion.matches ? "auto" : "smooth" });
    if (target.id !== "project-top") setActive(target.id);
  }

  function setGuideVisibility(hidden) {
    guide.classList.toggle("is-hidden", hidden);
    toggle.setAttribute("aria-expanded", String(!hidden));
    toggle.setAttribute("aria-label", hidden ? "Show project navigation" : "Hide project navigation");
  }

  function applyLayoutDefault() {
    setGuideVisibility(compactLayout.matches);
  }

  toggle.addEventListener("click", () => setGuideVisibility(!guide.classList.contains("is-hidden")));

  guide.addEventListener("click", (event) => {
    const link = event.target.closest("#profile-guide-content a[href^='#']");
    if (!link) return;
    const target = document.querySelector(link.hash);
    if (!target) return;
    event.preventDefault();
    scrollToTarget(target);
  });

  topLink.addEventListener("click", (event) => {
    event.preventDefault();
    scrollToTarget(document.getElementById("project-top"));
  });

  exploreLink.addEventListener("click", (event) => {
    event.preventDefault();
    scrollToTarget(items[0].section);
  });

  scroller.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
  window.addEventListener("hashchange", () => {
    const target = hashTarget();
    if (target) scrollToTarget(target, false);
  });
  window.addEventListener("popstate", () => {
    const target = hashTarget() || document.getElementById("project-top");
    scrollToTarget(target, false);
  });
  compactLayout.addEventListener("change", applyLayoutDefault);

  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    items.forEach(({ section }) => resizeObserver.observe(section));
  }

  applyLayoutDefault();
  guide.classList.add("is-ready");
  measureSections();
  updateActiveProject();

  const initialTarget = hashTarget();
  if (initialTarget) requestAnimationFrame(() => scrollToTarget(initialTarget, false));
  document.fonts?.ready.then(scheduleUpdate);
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

renderProjects();
initializeProjectNavigation();
initializeClock();

requestAnimationFrame(() => {
  document.body.classList.add("site-ready");
});
