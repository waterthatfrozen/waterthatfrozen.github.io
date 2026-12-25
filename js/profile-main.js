function createMainItemCard(title, subtitle, duration, description, link) {
  return `<div class="px-3 pt-2">
        <h5 class="fw-semibold">${title ? title : ""}</h5>
        <h6>${subtitle ? subtitle : ""}</h6>
        <span class="fs-6">
            ${duration ? duration : ""}
            ${description ? "</br>" + description : ""}
        </span>
        ${link ? `<br/><span class="fs-6 mt-2">${link}</span>` : ""}
    </div>`;
}

function createCourseList(courses, educationIndex) {
  if (!courses || courses.length === 0) {
    return "";
  }

  const visibleCourseCount = 5;
  const courseListId = `education-courses-${educationIndex}`;
  const hasMoreCourses = courses.length > visibleCourseCount;
  const visibleCourses = courses.slice(0, visibleCourseCount);
  const additionalCourses = courses.slice(visibleCourseCount);

  return `<div class="px-3 pt-2">
        <h6 class="fw-semibold mb-2">Relevant Courses</h6>
        <ul class="list-dashed ${hasMoreCourses ? "mb-0" : "mb-2"}">
            ${visibleCourses.map((course) => `<li>${course}</li>`).join("")}
        </ul>
        ${
          hasMoreCourses
            ? `<div id="${courseListId}" class="course-list-extra" aria-hidden="true">
                <div>
                  <ul class="list-dashed mb-2">
                    ${additionalCourses.map((course) => `<li>${course}</li>`).join("")}
                  </ul>
                </div>
              </div>
              <button type="button" class="course-toggle btn btn-link btn-sm p-0 text-color-primary" aria-expanded="false" aria-controls="${courseListId}" data-course-count="${courses.length}">
                <i class="bi bi-chevron-down" aria-hidden="true"></i>
                <span>Show all ${courses.length} courses</span>
              </button>`
            : ""
        }
    </div>`;
}

function createPublicationCard(
  title,
  type,
  journal,
  publisher,
  publishedDate,
  doi,
  link,
) {
  return `<div class="px-3 pt-2">
        <h5 class="fw-semibold">${title}</h5>
        <h6>
            <span>${type}</span><br/>
            <span>${journal}</span><br/>
            <span>Publisher: ${publisher}</span>
        </h6>
        <span class="fs-6">
            <span>Published on ${publishedDate}</span><br/>
            <span>DOI: <a href="https://doi.org/${doi}" target="_blank">${doi}</a></span><br/>
        </span>
        <span class="fs-6 mt-2">
            <a href="${link}" target="_blank" class="text-decoration-none"><i class="bi bi-link-45deg"></i>Read full paper on publisher's website</a>
        </span>
    </div>`;
}

function createListItemCard(title, list) {
  return `
    <div class="px-3 pt-1">
        <h5 class="fw-semibold">${title}</h5>
        <ul class="list-dashed">
            ${list.map((item) => `<li>${item}</li>`).join("")}
        </ul>
    </div>`;
}

function createGridItemCard(title, list) {
  return `
    <div class="px-3 pt-1 pb-3">
        <h5 class="fw-semibold">${title}</h5>
        <div class="row row-cols-2 row-cols-md-4 g-2">
            ${list.map((item) => `<div class="col"><div class="p-2 pe-0 border rounded-2">${item}</div></div>`).join("")}
        </div>
    </div>`;
}

function contentLoad() {
  const educationContainer = document.getElementById("education-background");
  const workContainer = document.getElementById("work-experience");
  const researchContainer = document.getElementById("research-experience");
  const publicationContainer = document.getElementById("publication");
  const volunteerExperienceContainer = document.getElementById(
    "volunteer-experience",
  );
  const awardContainer = document.getElementById("award");
  const skillContainer = document.getElementById("skill");
  education.map((item, index) => {
    educationContainer.innerHTML += createMainItemCard(
      item.degree,
      item.school,
      item.year,
      item.detail,
      item.link,
    );
    educationContainer.innerHTML += createCourseList(item.courses, index);
    if (index < education.length - 1) {
      educationContainer.innerHTML += `<hr/>`;
    }
  });
  research.map((item, index) => {
    researchContainer.innerHTML += createMainItemCard(
      item.position,
      item.company,
      item.year,
      item.detail,
      item.link,
    );
    if (index < research.length - 1) {
      researchContainer.innerHTML += `<hr/>`;
    }
  });
  work.map((item, index) => {
    workContainer.innerHTML += createMainItemCard(
      item.position,
      item.company,
      item.year,
      item.detail,
      item.link,
    );
    if (index < work.length - 1) {
      workContainer.innerHTML += `<hr/>`;
    }
  });
  publication.map((item, index) => {
    publicationContainer.innerHTML += createPublicationCard(
      item.title,
      item.type,
      item.journal,
      item.publisher,
      item.publishedDate,
      item.doi,
      item.link,
    );
    if (index < publication.length - 1) {
      publicationContainer.innerHTML += `<hr/>`;
    }
  });
  volunteerExperience.map((item) => {
    volunteerExperienceContainer.innerHTML += createListItemCard(
      item.year,
      item.titles,
    );
  });
  award.map((item) => {
    awardContainer.innerHTML += createListItemCard(item.year, item.titles);
  });
  skill.map((item) => {
    skillContainer.innerHTML += createGridItemCard(item.category, item.items);
  });

  document.querySelectorAll(".course-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const additionalCourses = document.getElementById(
        button.getAttribute("aria-controls"),
      );
      const isExpanded = button.getAttribute("aria-expanded") === "true";
      const willExpand = !isExpanded;
      const courseCount = button.dataset.courseCount;

      additionalCourses.classList.toggle("is-expanded", willExpand);
      additionalCourses.setAttribute("aria-hidden", String(!willExpand));
      button.setAttribute("aria-expanded", String(willExpand));
      button.querySelector("span").textContent = willExpand
        ? "Show top 5 courses"
        : `Show all ${courseCount} courses`;
    });
  });
}

// Go to top button
const topButton = document.getElementById("top-button");
const profileGuide = document.getElementById("profile-guide");
const profileGuideToggle = document.getElementById("profile-guide-toggle");
let windowHeight = window.innerHeight;
let guideUpdateFrame = 0;

function updateGuideActiveLink() {
  const links = [
    ...profileGuide.querySelectorAll("#profile-guide-content a[href^='#']"),
  ];
  if (!links.length) return;

  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const viewportBottom = scrollTop + window.innerHeight;
  const documentHeight = Math.max(
    document.body.scrollHeight,
    document.documentElement.scrollHeight,
  );
  const threshold = Math.min(180, window.innerHeight * 0.28);
  let activeLink = links[0];

  links.forEach((link) => {
    const target = document.querySelector(link.hash);
    if (target && target.getBoundingClientRect().top <= threshold) {
      activeLink = link;
    }
    link.classList.remove("active");
    link.removeAttribute("aria-current");
  });

  if (documentHeight - viewportBottom <= 4) activeLink = links[links.length - 1];
  activeLink.classList.add("active");
  activeLink.setAttribute("aria-current", "location");
}

function scheduleGuideUpdate() {
  if (guideUpdateFrame) return;
  guideUpdateFrame = requestAnimationFrame(() => {
    guideUpdateFrame = 0;
    updateGuideActiveLink();
  });
}

requestAnimationFrame(() => {
  profileGuide.classList.add("is-ready");
  if (window.matchMedia("(max-width: 1024px)").matches) {
    profileGuide.classList.add("is-hidden");
    profileGuideToggle.setAttribute("aria-expanded", "false");
    profileGuideToggle.setAttribute("aria-label", "Show navigation guide");
  }
  updateGuideActiveLink();
});

profileGuideToggle.addEventListener("click", () => {
  const isHidden = profileGuide.classList.toggle("is-hidden");
  profileGuideToggle.setAttribute("aria-expanded", String(!isHidden));
  profileGuideToggle.setAttribute(
    "aria-label",
    isHidden ? "Show navigation guide" : "Hide navigation guide",
  );
});

profileGuide.addEventListener("click", (event) => {
  const link = event.target.closest("#profile-guide-content a[href^='#']");
  if (!link) return;

  const target = document.querySelector(link.hash);
  if (!target) return;

  event.preventDefault();
  history.pushState(null, "", link.hash);
  target.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
  scheduleGuideUpdate();
});

window.addEventListener("scroll", () => {
  scheduleGuideUpdate();
  if (
    document.body.scrollTop > windowHeight / 4 ||
    document.documentElement.scrollTop > windowHeight / 4
  ) {
    // slowly fade in the button
    topButton.style.opacity = 1;
  } else {
    // fade out
    topButton.style.opacity = 0;
  }
}, { passive: true });

window.addEventListener("resize", () => {
  windowHeight = window.innerHeight;
  scheduleGuideUpdate();
});

window.addEventListener("hashchange", scheduleGuideUpdate);

const timeSpan = document.getElementById("time");
const copyrightSpan = document.getElementById("copyright");
copyrightSpan.innerHTML = `&copy; ${new Date().getFullYear()} Paphana Yiwsiw`;

const getCurrentTimeString = () => {
  let currentTime = new Date();
  let hour = currentTime.getHours().toString().padStart(2, "0");
  let minute = currentTime.getMinutes().toString().padStart(2, "0");
  let day = currentTime.getDate().toString().padStart(2, "0");
  let month = (currentTime.getMonth() + 1).toString().padStart(2, "0");
  let year = currentTime.getFullYear();
  timeSpan.innerHTML = `${year}-${month}-${day} / ${hour}:${minute}`;
};

getCurrentTimeString();
setInterval(() => {
  const currentTime = new Date();
  if (currentTime.getSeconds() === 0) {
    getCurrentTimeString();
  }
}, 1000);

window.addEventListener("load", () => {
  contentLoad();
  requestAnimationFrame(scheduleGuideUpdate);
});
