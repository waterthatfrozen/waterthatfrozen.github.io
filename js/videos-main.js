"use strict";

let activeFilters = new Set();
let allVideos = [];
let filterLogic = "and";

function createVideoList(video) {
  video.tag.sort((a, b) => tagPriority.indexOf(a) - tagPriority.indexOf(b));
  const tags = video.tag
    .map(
      (tag) =>
        `<span class="badge text-bg-${tagColor[tagPriority.indexOf(tag)]} fw-normal d-inline">${tag}</span>`,
    )
    .join("");

  return `<li class="archive-item video-item" data-tags='${JSON.stringify(video.tag)}'>
        <a href="${video.path}" target="_blank" rel="noopener noreferrer" class="archive-item__link ${video.path === "#" ? "disabled text-strikethrough" : ""}">
            <span class="archive-item__icon" aria-hidden="true"><i class="bi bi-play-circle"></i></span>
            <span class="archive-item__copy">
                <span class="archive-item__code"><strong>${video.code}</strong></span>
                <span class="archive-item__title">${video.videoName}</span>
            </span>
        </a>
        <span class="archive-item__tags">${tags}</span>
    </li>`;
}

function createMainCard(videoList, index) {
  videoList.list.sort((a, b) => {
    if (a.code < b.code) return -1;
    if (a.code > b.code) return 1;
    return tagPriority.indexOf(a.tag[0]) - tagPriority.indexOf(b.tag[0]);
  });

  const playlistLinks = [
    videoList.midterm
      ? `<a href="${videoList.midterm}" target="_blank" rel="noopener noreferrer"><i class="bi bi-collection-play" aria-hidden="true"></i><span>Midterm playlist</span></a>`
      : "",
    videoList.final
      ? `<a href="${videoList.final}" target="_blank" rel="noopener noreferrer"><i class="bi bi-collection-play" aria-hidden="true"></i><span>Final playlist</span></a>`
      : "",
  ]
    .filter(Boolean)
    .join("");

  const videoCount = videoList.list.length;
  return `<section class="archive-period semester-section" data-semester="${videoList.id}" style="--archive-delay: ${230 + index * 65}ms">
        <header class="archive-period__header">
            <div>
                <a href="#${videoList.id}" target="_self"><h3 id="${videoList.id}">${videoList.title}</h3></a>
            </div>
            <div class="archive-period__meta">
                <span>${videoCount} ${videoCount === 1 ? "video" : "videos"}</span>
            </div>
        </header>
        ${playlistLinks ? `<nav class="archive-playlists" aria-label="${videoList.title} playlists">${playlistLinks}</nav>` : ""}
        <ul class="archive-items">
            ${videoList.list.map(createVideoList).join("")}
        </ul>
    </section>`;
}

function getAllTags() {
  const tagCounts = {};
  allVideos.forEach((video) => {
    video.tag.forEach((tag) => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });
  return tagCounts;
}

function createFilterButtons() {
  const tagFiltersContainer = document.getElementById("tagFilters");
  const sortedTags = Object.entries(getAllTags()).sort((a, b) => b[1] - a[1]);

  tagFiltersContainer.innerHTML = sortedTags
    .map(
      ([tag, count]) => `
        <button class="filter-tag" data-tag="${tag}" type="button">
            <i class="bi bi-tags" aria-hidden="true"></i>
            ${tag}
            <span class="count">${count}</span>
        </button>`,
    )
    .join("");

  tagFiltersContainer.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-tag");
    if (!button) return;
    toggleFilter(button.dataset.tag, button);
  });
}

function toggleFilter(tag, button) {
  const icon = button.querySelector("i");
  const isActive = activeFilters.has(tag);

  if (isActive) {
    activeFilters.delete(tag);
  } else {
    activeFilters.add(tag);
  }

  button.classList.toggle("active", !isActive);
  icon.className = isActive ? "bi bi-tags" : "bi bi-check-circle-fill";
  applyFilters();
  updateFilterCounter();
}

function applyFilters() {
  const videoItems = document.querySelectorAll(".video-item");
  const semesterSections = document.querySelectorAll(".semester-section");

  if (activeFilters.size === 0) {
    videoItems.forEach((item) => item.classList.remove("filtered-out"));
    semesterSections.forEach((section) => section.classList.remove("filtered-out"));
    hideEmptyState();
    return;
  }

  let visibleVideosCount = 0;
  videoItems.forEach((item) => {
    const videoTags = JSON.parse(item.dataset.tags);
    const shouldShow =
      filterLogic === "and"
        ? Array.from(activeFilters).every((tag) => videoTags.includes(tag))
        : Array.from(activeFilters).some((tag) => videoTags.includes(tag));

    item.classList.toggle("filtered-out", !shouldShow);
    if (shouldShow) visibleVideosCount += 1;
  });

  semesterSections.forEach((section) => {
    const hasVisibleVideos = section.querySelector(
      ".video-item:not(.filtered-out)",
    );
    section.classList.toggle("filtered-out", !hasVisibleVideos);
  });

  if (visibleVideosCount === 0) {
    showEmptyState();
  } else {
    hideEmptyState();
  }
}

function updateFilterCounter() {
  const counter = document.getElementById("filterCounter");
  if (activeFilters.size === 0) {
    counter.textContent = "(All videos shown)";
    return;
  }

  const visibleVideos = document.querySelectorAll(
    ".video-item:not(.filtered-out)",
  ).length;
  const tagList = Array.from(activeFilters).join(
    filterLogic === "and" ? " + " : " | ",
  );
  const logicText = filterLogic === "and" ? "ALL" : "ANY";
  counter.textContent = `(${visibleVideos} videos with ${logicText}: ${tagList})`;
}

function clearAllTags() {
  activeFilters.clear();
  document.querySelectorAll(".filter-tag").forEach((button) => {
    button.classList.remove("active");
    button.querySelector("i").className = "bi bi-tags";
  });
  applyFilters();
  updateFilterCounter();
}

function toggleFilterSection() {
  const filterContent = document.getElementById("filterContent");
  const collapseIcon = document.getElementById("collapseIcon");
  const filterHeader = document.getElementById("filterHeader");
  const shouldExpand = filterContent.classList.contains("collapsed");

  filterContent.classList.toggle("collapsed", !shouldExpand);
  filterHeader.classList.toggle("collapsed", !shouldExpand);
  collapseIcon.classList.toggle("collapsed", !shouldExpand);
}

function toggleFilterLogic(logic) {
  filterLogic = logic;
  document.querySelectorAll(".logic-option").forEach((option) => {
    option.classList.toggle("active", option.dataset.logic === logic);
  });
  applyFilters();
  updateFilterCounter();
}

function showEmptyState() {
  let emptyState = document.getElementById("filterEmptyState");
  if (!emptyState) {
    emptyState = document.createElement("div");
    emptyState.id = "filterEmptyState";
    emptyState.className = "filter-empty-state";
    emptyState.setAttribute("role", "status");
    emptyState.setAttribute("aria-live", "polite");
    document.getElementById("video-list").appendChild(emptyState);
  }

  const logicText = filterLogic === "and" ? "ALL" : "ANY";
  const explanation =
    filterLogic === "and"
      ? "Try selecting fewer tags or switching to OR logic."
      : "Try selecting different tags or switching to AND logic.";

  emptyState.innerHTML = `
    <span class="filter-empty-state__icon" aria-hidden="true"><i class="bi bi-search"></i></span>
    <div class="filter-empty-state__copy">
        <p class="filter-empty-state__eyebrow">No matching videos</p>
        <h3>No videos match the ${logicText} condition</h3>
        <p>${explanation}</p>
    </div>
    <button class="filter-empty-state__reset" type="button">Show all videos</button>`;
  emptyState
    .querySelector(".filter-empty-state__reset")
    .addEventListener("click", clearAllTags);
  emptyState.style.display = "grid";
}

function hideEmptyState() {
  const emptyState = document.getElementById("filterEmptyState");
  if (emptyState) emptyState.style.display = "none";
}

function contentLoad() {
  allVideos = videoLists.flatMap((semester) => semester.list);
  document.getElementById("video-list").innerHTML = videoLists
    .map(createMainCard)
    .join("");

  createFilterButtons();
  document.getElementById("clearAllTags").addEventListener("click", clearAllTags);
  document
    .getElementById("filterHeader")
    .addEventListener("click", toggleFilterSection);
  document.getElementById("logicToggle").addEventListener("click", (event) => {
    const option = event.target.closest(".logic-option");
    if (option) toggleFilterLogic(option.dataset.logic);
  });
  updateFilterCounter();
}

const timeSpan = document.getElementById("time");
const copyrightSpan = document.getElementById("copyright");
copyrightSpan.innerHTML = `&copy; ${new Date().getFullYear()} Paphana Yiwsiw`;

const getCurrentTimeString = () => {
  const currentTime = new Date();
  const hour = currentTime.getHours().toString().padStart(2, "0");
  const minute = currentTime.getMinutes().toString().padStart(2, "0");
  const day = currentTime.getDate().toString().padStart(2, "0");
  const month = (currentTime.getMonth() + 1).toString().padStart(2, "0");
  const year = currentTime.getFullYear();
  timeSpan.innerHTML = `${year}-${month}-${day} / ${hour}:${minute}`;
};

getCurrentTimeString();
setInterval(() => {
  if (new Date().getSeconds() === 0) getCurrentTimeString();
}, 1000);

window.addEventListener("load", contentLoad, { once: true });
