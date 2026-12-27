function createVideoList(video) {
  let tags = "";
  video.tag.sort((a, b) => tagPriority.indexOf(a) - tagPriority.indexOf(b));
  video.tag.forEach((tag, index) => {
    tags += `<span class="badge rounded-pill text-bg-${tagColor[tagPriority.indexOf(tag)]} fw-normal ${index !== 0 ? "d-none d-md-inline" : "d-inline"}">${tag}</span>&MediumSpace;`;
  });
  return `<li class="archive-item">
        <a href="${video.path}" target="_blank" rel="noopener noreferrer" class="archive-item__link ${video.path === "#" ? "disabled text-strikethrough" : ""}">
            <span class="archive-item__icon" aria-hidden="true"><i class="bi bi-play-circle"></i></span>
            <span class="archive-item__copy">
                <span class="archive-item__code">${video.code}</span>
                <span class="archive-item__title">${video.videoName}</span>
            </span>
            <i class="bi bi-arrow-up-right archive-item__arrow" aria-hidden="true"></i>
        </a>
        <span class="archive-item__tags">${tags}</span>
    </li>`;
}

function createMainCard(videoList, index) {
  videoList.list.sort((a, b) => {
    if (a.code < b.code) return -1;
    else if (a.code > b.code) return 1;
    else {
      if (tagPriority.indexOf(a.tag[0]) < tagPriority.indexOf(b.tag[0]))
        return -1;
      else if (a.tag[0] > b.tag[0]) return 1;
      else return 0;
    }
  });
  const videoCount = videoList.list.length;
  return `<section class="archive-period" style="--archive-delay: ${230 + index * 65}ms">
        <header class="archive-period__header">
            <div>
                <p class="archive-period__eyebrow">Year / term</p>
                <a href="#${videoList.id}" target="_self"><h3 id="${videoList.id}">${videoList.title}</h3></a>
            </div>
            <span class="archive-period__count">${videoCount} ${videoCount === 1 ? "video" : "videos"}</span>
        </header>
        <nav class="archive-playlists" aria-label="${videoList.title} playlists">
            <a href="${videoList.midterm}" target="_blank" rel="noopener noreferrer"><i class="bi bi-collection-play"></i><span>Midterm playlist</span></a>
            ${videoList.final ? `<a href="${videoList.final}" target="_blank" rel="noopener noreferrer"><i class="bi bi-collection-play"></i><span>Final playlist</span></a>` : ""}
        </nav>
        <ul class="archive-items">
            ${videoList.list.map(createVideoList).join("")}
        </ul>
    </section>`;
}
function contentLoad() {
  const videoList = document.getElementById("video-list");
  videoList.innerHTML = videoLists.map(createMainCard).join("");
}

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

window.onload = contentLoad;
