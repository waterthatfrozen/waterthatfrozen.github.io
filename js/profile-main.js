const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function timelineItem({ eyebrow, title, subtitle, duration, description, extra = "", className = "" }) {
  return `
    <article class="profile-timeline__item ${className}">
      ${eyebrow ? `<p class="profile-timeline__eyebrow">${eyebrow}</p>` : ""}
      <h3>${title || ""}</h3>
      ${subtitle ? `<div class="profile-timeline__subtitle">${subtitle}</div>` : ""}
      ${duration ? `<p class="profile-timeline__date">${duration}</p>` : ""}
      ${description ? `<div class="profile-timeline__description">${description}</div>` : ""}
      ${extra}
    </article>`;
}

function courseList(courses, educationIndex) {
  if (!courses?.length) return "";

  const visibleCount = 5;
  const listId = `education-courses-${educationIndex}`;
  const initialCourses = courses.slice(0, visibleCount);
  const additionalCourses = courses.slice(visibleCount);

  return `
    <div class="profile-courses">
      <h4>Relevant courses</h4>
      <ul>${initialCourses.map((course) => `<li>${course}</li>`).join("")}</ul>
      ${additionalCourses.length ? `
        <div id="${listId}" class="course-list-extra" aria-hidden="true">
          <div><ul>${additionalCourses.map((course) => `<li>${course}</li>`).join("")}</ul></div>
        </div>
        <button type="button" class="course-toggle" aria-expanded="false" aria-controls="${listId}"
          data-course-count="${courses.length}">
          <i class="bi bi-chevron-down" aria-hidden="true"></i>
          <span>Show all ${courses.length} courses</span>
        </button>` : ""}
    </div>`;
}

function renderProfileContent() {
  const containers = Object.fromEntries(
    [...document.querySelectorAll("[data-profile-content]")].map((element) => [element.dataset.profileContent, element]),
  );

  containers.education.innerHTML = education.map((item, index) => timelineItem({
    eyebrow: item.year,
    title: item.degree,
    subtitle: item.school,
    description: item.detail,
    extra: courseList(item.courses, index),
  })).join("");

  containers.research.innerHTML = research.map((item) => timelineItem({
    eyebrow: item.year,
    title: item.position,
    subtitle: item.company,
    description: item.detail,
  })).join("");

  containers.work.innerHTML = work.map((item) => timelineItem({
    eyebrow: item.year,
    title: item.position,
    subtitle: item.company,
    description: item.detail,
  })).join("");

  containers.publication.innerHTML = publication.map((item) => timelineItem({
    eyebrow: item.publishedDate,
    title: item.title,
    subtitle: `${item.type}<br>${item.journal}`,
    description: `Publisher: ${item.publisher}<br>DOI: <a href="https://doi.org/${item.doi}" target="_blank" rel="noopener noreferrer">${item.doi}</a>`,
    extra: `<a class="profile-publication-link" href="${item.link}" target="_blank" rel="noopener noreferrer"><i class="bi bi-link-45deg" aria-hidden="true"></i> Read on publisher's website</a>`,
  })).join("");

  containers.award.innerHTML = award.map((item) => timelineItem({
    title: `<span class="visually-hidden">Achievements in </span>${item.year}`,
    extra: `<ul class="profile-entry-list">${item.titles.map((title) => `<li>${title}</li>`).join("")}</ul>`,
    className: "profile-timeline__item--list",
  })).join("");

  containers.volunteer.innerHTML = volunteerExperience.map((item) => timelineItem({
    title: `<span class="visually-hidden">Activities in </span>${item.year}`,
    extra: `<ul class="profile-entry-list">${item.titles.map((title) => `<li>${title}</li>`).join("")}</ul>`,
    className: "profile-timeline__item--list",
  })).join("");

  containers.skills.innerHTML = skill.map((item) => `
    <section class="profile-skill-group">
      <h3>${item.category}</h3>
      <ul>${item.items.map((skillItem) => `<li>${skillItem}</li>`).join("")}</ul>
    </section>`).join("");

  document.querySelectorAll(".course-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.getElementById(button.getAttribute("aria-controls"));
      const expanded = button.getAttribute("aria-expanded") === "true";
      const nextExpanded = !expanded;

      target.classList.toggle("is-expanded", nextExpanded);
      target.setAttribute("aria-hidden", String(!nextExpanded));
      button.setAttribute("aria-expanded", String(nextExpanded));
      button.querySelector("span").textContent = nextExpanded
        ? "Show top 5 courses"
        : `Show all ${button.dataset.courseCount} courses`;
    });
  });
}

function initializeSectionNavigation() {
  const scroller = document.querySelector(".profile-content");
  const guide = document.getElementById("profile-guide");
  const toggle = document.getElementById("profile-guide-toggle");
  const topLink = document.getElementById("profile-guide-top");
  const exploreLink = document.getElementById("profile-explore");
  const links = [...guide.querySelectorAll("#profile-guide-content a[href^='#']")];
  const items = links.map((link) => ({ link, section: document.querySelector(link.hash) })).filter((item) => item.section);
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

  function updateActiveSection() {
    // Seven live measurements are inexpensive and avoid stale offsets after
    // font swaps, disclosure expansion, responsive reflow, or restored scroll.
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

  function scheduleUpdate({ remeasure = false } = {}) {
    if (updateFrame) cancelAnimationFrame(updateFrame);
    updateFrame = requestAnimationFrame(() => {
      updateFrame = 0;
      if (remeasure) measureSections();
      updateActiveSection();
    });
  }

  function scrollToTarget(target, updateHistory = true) {
    const scrollerTop = scroller.getBoundingClientRect().top;
    const targetTop = target.getBoundingClientRect().top - scrollerTop + scroller.scrollTop - headerOffset();
    const destination = target.id === "profile-top" ? 0 : Math.max(0, Math.round(targetTop));

    if (updateHistory) {
      const hash = `#${target.id}`;
      if (window.location.hash !== hash) history.pushState(null, "", hash);
      else history.replaceState(null, "", hash);
    }

    scroller.scrollTo({ top: destination, behavior: reducedMotion.matches ? "auto" : "smooth" });
    if (target.id !== "profile-top") setActive(target.id);
  }

  function setGuideVisibility(hidden) {
    guide.classList.toggle("is-hidden", hidden);
    toggle.setAttribute("aria-expanded", String(!hidden));
    toggle.setAttribute("aria-label", hidden ? "Show section navigation" : "Hide section navigation");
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
    scrollToTarget(document.getElementById("profile-top"));
  });

  exploreLink?.addEventListener("click", (event) => {
    event.preventDefault();
    scrollToTarget(document.getElementById("education-background"));
  });

  scroller.addEventListener("scroll", () => scheduleUpdate(), { passive: true });
  window.addEventListener("resize", () => scheduleUpdate({ remeasure: true }), { passive: true });
  window.addEventListener("hashchange", () => {
    const target = hashTarget();
    if (target) scrollToTarget(target, false);
  });
  window.addEventListener("popstate", () => {
    const target = hashTarget() || document.getElementById("profile-top");
    if (target) scrollToTarget(target, false);
  });
  compactLayout.addEventListener("change", applyLayoutDefault);

  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(() => scheduleUpdate({ remeasure: true }));
    items.forEach(({ section }) => resizeObserver.observe(section));
  }

  applyLayoutDefault();
  guide.classList.add("is-ready");
  measureSections();
  updateActiveSection();

  const initialTarget = hashTarget();
  if (initialTarget) requestAnimationFrame(() => scrollToTarget(initialTarget, false));
  document.fonts?.ready.then(() => scheduleUpdate({ remeasure: true }));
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

renderProfileContent();
initializeSectionNavigation();
initializeClock();

requestAnimationFrame(() => {
  document.body.classList.add("site-ready");
});
